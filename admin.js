let portfolioData = {};

document.addEventListener('DOMContentLoaded', async () => {
    // Basic frontend security check
    if (sessionStorage.getItem('isAdmin') !== 'true') {
        window.location.href = 'index.html';
        return;
    }

    // Logout logic
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('isAdmin');
        window.location.href = 'index.html';
    });

    try {
        const response = await fetch('/api/data');
        if (response.ok) {
            portfolioData = await response.json();
            populateForm(portfolioData);
        }
    } catch (err) {
        console.error('Failed to load data', err);
    }

    document.getElementById('adminForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        await saveForm();
    });
});

function populateForm(data) {
    // Security
    fetch('/api/config')
        .then(res => res.json())
        .then(config => {
            document.getElementById('adminPassword').value = config.adminPassword || '1234';
        })
        .catch(() => {
            document.getElementById('adminPassword').value = '1234';
        });

    // Basic fields
    document.getElementById('heroName').value = data.heroName || '';
    document.getElementById('heroRole').value = data.heroRole || '';
    document.getElementById('heroBio').value = data.heroBio || '';
    document.getElementById('aboutText').value = data.aboutText || '';
    document.getElementById('careerGoal').value = data.careerGoal || '';
    document.getElementById('contactEmail').value = data.contactEmail || '';
    document.getElementById('contactPhone').value = data.contactPhone || '';
    document.getElementById('heroImage').value = data.heroImage || '';

    // Toggles
    document.getElementById('showAbout').checked = data.showAbout !== false;
    document.getElementById('showEducation').checked = data.showEducation !== false;
    document.getElementById('showExperience').checked = data.showExperience !== false;
    document.getElementById('showSkills').checked = data.showSkills !== false;
    document.getElementById('showProjects').checked = data.showProjects !== false;
    document.getElementById('showCertifications').checked = data.showCertifications !== false;
    document.getElementById('showAchievements').checked = data.showAchievements !== false;
    document.getElementById('showResume').checked = data.showResume !== false;
    document.getElementById('showContact').checked = data.showContact !== false;

    // Links
    document.getElementById('resumeLink').value = data.resumeLink || '';
    document.getElementById('socialGithub').value = data.socialGithub || '';
    document.getElementById('socialLinkedin').value = data.socialLinkedin || '';
    document.getElementById('socialTwitter').value = data.socialTwitter || '';
    document.getElementById('socialInstagram').value = data.socialInstagram || '';

    // Arrays
    const edList = document.getElementById('educationList');
    edList.innerHTML = '';
    (data.education || []).forEach(ed => addEducation(ed));

    const expList = document.getElementById('experienceList');
    expList.innerHTML = '';
    (data.experience || []).forEach(exp => addExperience(exp));

    const projList = document.getElementById('projectsList');
    projList.innerHTML = '';
    (data.projects || []).forEach(p => addProject(p));

    const certList = document.getElementById('certificationsList');
    if (certList) certList.innerHTML = '';
    (data.certifications || []).forEach(c => addCertification(c));

    const achList = document.getElementById('achievementsList');
    if (achList) achList.innerHTML = '';
    (data.achievements || []).forEach(a => addAchievement(a));

    const skillsList = document.getElementById('skillsList');
    skillsList.innerHTML = '';
    (data.skills || []).forEach(sk => {
        // Convert array of objects back to string for simple editing
        const itemsStr = sk.items.map(i => `${i.name}:${i.percent}`).join(', ');
        addSkillCategory({ category: sk.category, itemsStr });
    });
}

function createWrapper(html) {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.innerHTML = html + `<button type="button" class="btn btn-remove" onclick="this.parentElement.remove()">Remove</button>`;
    return div;
}

// Add Functions
window.addEducation = (data = {date:'', title:'', place:'', desc:''}) => {
    document.getElementById('educationList').appendChild(createWrapper(`
        <div class="flex-row">
            <div class="flex-1"><label>Cycle (Date/Year)</label><input type="text" class="ed-date" value="${data.date || ''}"></div>
            <div class="flex-1"><label>Degree / Title</label><input type="text" class="ed-title" value="${data.title || ''}"></div>
        </div>
        <div class="form-group"><label>Facility / University</label><input type="text" class="ed-place" value="${data.place || ''}"></div>
        <div class="form-group"><label>Grade / Description</label><textarea class="ed-desc" rows="2">${data.desc || ''}</textarea></div>
    `));
}

window.addExperience = (data = {date:'', title:'', place:'', desc:'', responsibilities:'', achievements:'', skills:''}) => {
    document.getElementById('experienceList').appendChild(createWrapper(`
        <div class="flex-row">
            <div class="flex-1"><label>Date</label><input type="text" class="ex-date" value="${data.date || ''}"></div>
            <div class="flex-1"><label>Role</label><input type="text" class="ex-title" value="${data.title || ''}"></div>
        </div>
        <div class="form-group"><label>Company</label><input type="text" class="ex-place" value="${data.place || ''}"></div>
        <div class="form-group">
            <label style="color:#00ff66; font-weight:bold; font-size:1.1rem; margin-top:10px;">KEY RESPONSIBILITIES (One per line)</label>
            <textarea class="ex-resp" rows="3" placeholder="Developed new features...&#10;Led a team of 5...">${data.responsibilities || ''}</textarea>
        </div>
        <div class="form-group">
            <label style="color:#00d4ff; font-weight:bold; font-size:1.1rem;">KEY ACHIEVEMENTS (One per line)</label>
            <textarea class="ex-ach" rows="2" placeholder="Increased revenue by 20%...">${data.achievements || ''}</textarea>
        </div>
        <div class="form-group">
            <label style="color:#ff00ea; font-weight:bold; font-size:1.1rem;">TECHNOLOGIES & SKILLS (Comma separated)</label>
            <input type="text" class="ex-skills" placeholder="React, Node.js, Python" value="${data.skills || ''}">
        </div>
        <div class="form-group" style="margin-top:20px; border-top:1px solid #333; padding-top:15px;">
            <label style="color:#888;">Legacy Description (Fallback if above are empty)</label>
            <textarea class="ex-desc" rows="2">${data.desc || ''}</textarea>
        </div>
    `));
}

window.addProject = (data = {title:'', desc:'', tags:'', link:'', liveLink:''}) => {
    document.getElementById('projectsList').appendChild(createWrapper(`
        <div class="flex-row">
            <div class="flex-1"><label>Project Title</label><input type="text" class="pr-title" value="${data.title}"></div>
            <div class="flex-1"><label>Code Link</label><input type="text" class="pr-link" value="${data.link}"></div>
        </div>
        <div class="flex-row">
            <div class="flex-1"><label>Tags (comma separated)</label><input type="text" class="pr-tags" value="${data.tags}"></div>
            <div class="flex-1"><label>Live Link (leave blank to hide)</label><input type="text" class="pr-liveLink" placeholder="e.g. https://myproject.com" value="${data.liveLink || ''}"></div>
        </div>
        <div class="form-group"><label>Description</label><textarea class="pr-desc" rows="2">${data.desc}</textarea></div>
    `));
}

window.addCertification = (data = {title:'', issuer:'', date:'', image:'', link:''}) => {
    document.getElementById('certificationsList').appendChild(createWrapper(`
        <div class="flex-row">
            <div class="flex-1"><label>Title</label><input type="text" class="ct-title" value="${data.title}"></div>
            <div class="flex-1"><label>Issuer</label><input type="text" class="ct-issuer" value="${data.issuer}"></div>
            <div class="flex-1"><label>Date</label><input type="text" class="ct-date" value="${data.date}"></div>
        </div>
        <div class="flex-row">
            <div class="flex-1">
                <label>Image URL</label>
                <div style="display: flex; gap: 10px;">
                    <input type="text" class="ct-image" placeholder="e.g. https://img.com/cert.png" value="${data.image || ''}">
                    <input type="file" accept="image/*" onchange="uploadFile(this, '.ct-image')" style="width: 100px; padding: 10px;" class="btn btn-outline" title="Upload Image">
                </div>
            </div>
            <div class="flex-1"><label>Verify Link</label><input type="text" class="ct-link" placeholder="e.g. https://coursera.org/verify/..." value="${data.link || ''}"></div>
        </div>
    `));
}

window.addAchievement = (data = {title:'', date:'', desc:''}) => {
    document.getElementById('achievementsList').appendChild(createWrapper(`
        <div class="flex-row">
            <div class="flex-1"><label>Title</label><input type="text" class="ac-title" value="${data.title}"></div>
            <div class="flex-1"><label>Date</label><input type="text" class="ac-date" value="${data.date}"></div>
        </div>
        <div class="form-group"><label>Description</label><textarea class="ac-desc" rows="2">${data.desc}</textarea></div>
    `));
}

window.addSkillCategory = (data = {category:'', itemsStr:''}) => {
    document.getElementById('skillsList').appendChild(createWrapper(`
        <div class="form-group"><label>Category Name</label><input type="text" class="sk-cat" value="${data.category}"></div>
        <div class="form-group"><label>Skills (Name:Percent, ...)</label><input type="text" class="sk-items" value="${data.itemsStr}"></div>
    `));
}

// Save Function
async function saveForm() {
    const updatedData = {
        adminPassword: document.getElementById('adminPassword').value,
        heroName: document.getElementById('heroName').value,
        heroRole: document.getElementById('heroRole').value,
        heroBio: document.getElementById('heroBio').value,
        aboutText: document.getElementById('aboutText').value,
        careerGoal: document.getElementById('careerGoal').value,
        contactEmail: document.getElementById('contactEmail').value,
        contactPhone: document.getElementById('contactPhone').value,
        heroImage: document.getElementById('heroImage').value,
        showAbout: document.getElementById('showAbout').checked,
        showEducation: document.getElementById('showEducation').checked,
        showExperience: document.getElementById('showExperience').checked,
        showSkills: document.getElementById('showSkills').checked,
        showProjects: document.getElementById('showProjects').checked,
        showCertifications: document.getElementById('showCertifications').checked,
        showAchievements: document.getElementById('showAchievements').checked,
        showResume: document.getElementById('showResume').checked,
        showContact: document.getElementById('showContact').checked,
        resumeLink: document.getElementById('resumeLink').value,
        socialGithub: document.getElementById('socialGithub').value,
        socialLinkedin: document.getElementById('socialLinkedin').value,
        socialTwitter: document.getElementById('socialTwitter').value,
        socialInstagram: document.getElementById('socialInstagram').value,
        education: [], experience: [], projects: [], skills: [],
        certifications: [], achievements: []
    };

    // Extract Education
    document.querySelectorAll('#educationList .list-item').forEach(el => {
        updatedData.education.push({
            date: el.querySelector('.ed-date').value,
            title: el.querySelector('.ed-title').value,
            place: el.querySelector('.ed-place').value,
            desc: el.querySelector('.ed-desc').value
        });
    });

    // Extract Experience
    document.querySelectorAll('#experienceList .list-item').forEach(el => {
        updatedData.experience.push({
            date: el.querySelector('.ex-date').value,
            title: el.querySelector('.ex-title').value,
            place: el.querySelector('.ex-place').value,
            desc: el.querySelector('.ex-desc').value,
            responsibilities: el.querySelector('.ex-resp').value,
            achievements: el.querySelector('.ex-ach').value,
            skills: el.querySelector('.ex-skills').value
        });
    });

    // Extract Projects
    document.querySelectorAll('#projectsList .list-item').forEach(el => {
        updatedData.projects.push({
            title: el.querySelector('.pr-title').value,
            link: el.querySelector('.pr-link').value,
            liveLink: el.querySelector('.pr-liveLink') ? el.querySelector('.pr-liveLink').value : '',
            tags: el.querySelector('.pr-tags').value,
            desc: el.querySelector('.pr-desc').value
        });
    });

    // Extract Certifications
    document.querySelectorAll('#certificationsList .list-item').forEach(el => {
        updatedData.certifications.push({
            title: el.querySelector('.ct-title').value,
            issuer: el.querySelector('.ct-issuer').value,
            date: el.querySelector('.ct-date').value,
            image: el.querySelector('.ct-image') ? el.querySelector('.ct-image').value : '',
            link: el.querySelector('.ct-link') ? el.querySelector('.ct-link').value : ''
        });
    });

    // Extract Achievements
    document.querySelectorAll('#achievementsList .list-item').forEach(el => {
        updatedData.achievements.push({
            title: el.querySelector('.ac-title').value,
            date: el.querySelector('.ac-date').value,
            desc: el.querySelector('.ac-desc').value
        });
    });

    // Extract Skills
    document.querySelectorAll('#skillsList .list-item').forEach(el => {
        const cat = el.querySelector('.sk-cat').value;
        const itemsStr = el.querySelector('.sk-items').value;
        
        // Parse "HTML:95, CSS:90"
        const items = itemsStr.split(',').map(s => {
            const parts = s.split(':');
            return {
                name: parts[0] ? parts[0].trim() : '',
                percent: parts[1] ? parts[1].trim() : '50'
            };
        }).filter(i => i.name !== '');

        updatedData.skills.push({ category: cat, items });
    });

    try {
        const response = await fetch('/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });

        if (response.ok) {
            const toast = document.getElementById('toast');
            toast.style.display = 'block';
            setTimeout(() => { toast.style.display = 'none'; }, 3000);
        }
    } catch (err) {
        console.error('Failed to save data', err);
        alert("Error saving data!");
    }
}

// Upload Function
window.uploadFile = async function(fileInput, targetSelector) {
    const file = fileInput.files[0];
    if (!file) return;

    const targetInput = fileInput.parentElement.querySelector(targetSelector) || document.querySelector(targetSelector);
    if (!targetInput) return;

    if (file.size > 3 * 1024 * 1024) {
        alert("File is too large! Please upload a file smaller than 3MB so it fits in the database.");
        fileInput.value = "";
        return;
    }

    const originalValue = targetInput.value;
    targetInput.value = "Converting to Base64...";

    const reader = new FileReader();
    reader.onload = function(e) {
        targetInput.value = e.target.result;
    };
    reader.onerror = function(err) {
        console.error(err);
        targetInput.value = originalValue;
        alert("Error reading file.");
    };
    reader.readAsDataURL(file);
}
