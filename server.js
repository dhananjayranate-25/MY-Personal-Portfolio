require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const https = require('https');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB Atlas');
        migrateData();
    })
    .catch(err => console.error('MongoDB connection error. Please check your .env file.', err));

// Define Schema and Model
const PortfolioSchema = new mongoose.Schema({
    docId: { type: String, default: 'main' },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
    adminPassword: { type: String, default: '1234' }
});
const Portfolio = mongoose.model('Portfolio', PortfolioSchema);

// Helper to get main document
async function getMainDoc() {
    let doc = await Portfolio.findOne({ docId: 'main' });
    if (!doc) {
        doc = await Portfolio.create({ docId: 'main', data: {}, adminPassword: '1234' });
    }
    return doc;
}

// Data Migration logic
async function migrateData() {
    try {
        const DATA_FILE = path.join(__dirname, 'data.json');
        if (fs.existsSync(DATA_FILE)) {
            const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
            const doc = await getMainDoc();
            if (Object.keys(doc.data || {}).length === 0) {
                console.log('Migrating data from data.json to MongoDB...');
                const password = data.adminPassword;
                delete data.adminPassword;
                doc.data = data;
                if (password) doc.adminPassword = password;
                doc.markModified('data');
                await doc.save();
                console.log('Migration successful!');
                fs.renameSync(DATA_FILE, DATA_FILE + '.bak'); // Rename instead of delete for safety
            }
        }
        
        const CONFIG_FILE = path.join(__dirname, 'config.json');
        if (fs.existsSync(CONFIG_FILE)) {
            const conf = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
            if(conf.adminPassword) {
                const doc = await getMainDoc();
                doc.adminPassword = conf.adminPassword;
                await doc.save();
            }
            fs.unlinkSync(CONFIG_FILE);
        }
    } catch(err) {
        console.error('Migration error:', err);
    }
}

app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use(express.static(__dirname)); 

// API endpoint to GET data
app.get('/api/data', async (req, res) => {
    try {
        const doc = await getMainDoc();
        res.json(doc.data || {});
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to read data' });
    }
});

// API endpoint to serve resume PDF cleanly (supports base64, local uploads, and external URLs)
app.get('/api/resume', async (req, res) => {
    try {
        const doc = await getMainDoc();
        const resumeLink = (doc.data && doc.data.resumeLink) || 'uploads/Dhananjay_Ranate_Resume.pdf';
        const isDownload = req.query.download === '1';

        if (resumeLink.startsWith('data:application/pdf;base64,')) {
            const base64Data = resumeLink.replace(/^data:application\/pdf;base64,/, '');
            const buffer = Buffer.from(base64Data, 'base64');
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `${isDownload ? 'attachment' : 'inline'}; filename="Dhananjay_Ranate_Resume.pdf"`);
            res.setHeader('Cache-Control', 'no-store');
            return res.send(buffer);
        }

        if (/^https?:\/\//i.test(resumeLink)) {
            return res.redirect(resumeLink);
        }

        const safePath = path.resolve(__dirname, resumeLink.replace(/^\/+/, ''));
        if (!safePath.startsWith(__dirname) || !fs.existsSync(safePath)) {
            const fallbackPath = path.join(__dirname, 'uploads', 'Dhananjay_Ranate_Resume.pdf');
            if (fs.existsSync(fallbackPath)) {
                return isDownload
                    ? res.download(fallbackPath, 'Dhananjay_Ranate_Resume.pdf')
                    : res.sendFile(fallbackPath);
            }
            return res.status(404).send('Resume not found');
        }

        res.setHeader('Cache-Control', 'no-store');
        return isDownload
            ? res.download(safePath, 'Dhananjay_Ranate_Resume.pdf')
            : res.sendFile(safePath);
    } catch (err) {
        console.error(err);
        res.status(500).send('Failed to load resume');
    }
});

// API endpoint to POST (save) data
app.post('/api/data', async (req, res) => {
    try {
        const newData = req.body;
        const doc = await getMainDoc();
        
        if (newData.adminPassword !== undefined) {
            doc.adminPassword = newData.adminPassword;
            delete newData.adminPassword; 
        }
        
        if (newData.programs === undefined && doc.data && doc.data.programs !== undefined) {
            newData.programs = doc.data.programs;
        }
        if (newData.showPrograms === undefined && doc.data && doc.data.showPrograms !== undefined) {
            newData.showPrograms = doc.data.showPrograms;
        }
        
        doc.data = newData;
        doc.markModified('data');
        await doc.save();
        
        res.json({ success: true, message: 'Data saved to MongoDB successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to save data' });
    }
});

// API endpoint to upload files
app.post('/api/upload', (req, res) => {
    const { filename, data } = req.body;
    if (!filename || !data) return res.status(400).json({ error: 'Missing filename or data' });
    
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
    
    const matches = data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) return res.status(400).json({ error: 'Invalid base64 format' });
    
    const buffer = Buffer.from(matches[2], 'base64');
    const safeFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    const finalName = Date.now() + '_' + safeFilename;
    const filePath = path.join(uploadsDir, finalName);
    
    fs.writeFile(filePath, buffer, (err) => {
        if (err) return res.status(500).json({ error: 'Failed to save file' });
        res.json({ url: 'uploads/' + finalName });
    });
});

// API endpoint for login verification
app.post('/api/login', async (req, res) => {
    try {
        const { password } = req.body;
        const doc = await getMainDoc();
        if (password === doc.adminPassword) {
            res.json({ success: true });
        } else {
            res.status(401).json({ success: false, error: 'Incorrect password' });
        }
    } catch(err) {
        res.status(500).json({ success: false });
    }
});

// API endpoint to get config (local admin use only)
app.get('/api/config', async (req, res) => {
    try {
        const doc = await getMainDoc();
        res.json({ adminPassword: doc.adminPassword });
    } catch(err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Keep-alive ping for Render free tier
const RENDER_URL = "https://quinox.onrender.com";
setInterval(() => {
    https.get(RENDER_URL).on('error', (err) => {
        console.error("Ping error:", err.message);
    });
}, 14 * 60 * 1000); // 14 minutes

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Admin Panel is at http://localhost:${PORT}/admin.html`);
});
