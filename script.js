// Premium Features Init
document.addEventListener('DOMContentLoaded', () => {
    // 1. Boot Screen Logic
    const bootScreen = document.getElementById('boot-screen');
    if (bootScreen) {
        document.body.style.overflow = 'hidden';
        const percentSpan = document.getElementById('boot-percentage');
        
        if (percentSpan) {
            let currentPercent = 0;
            // Complete loading in exactly 2 seconds (1500ms counting + 500ms flash)
            const loadingInterval = setInterval(() => {
                currentPercent += 1; // Increment by 1
                if (currentPercent >= 100) {
                    currentPercent = 100;
                    percentSpan.innerText = currentPercent;
                    clearInterval(loadingInterval);
                    
                    // Flash effect before fade out
                    const reactorCore = document.querySelector('.reactor-core');
                    if(reactorCore) {
                        reactorCore.style.boxShadow = '0 0 100px #00d4ff, inset 0 0 50px #00d4ff, 0 0 150px #ff00ea';
                        reactorCore.style.transform = 'scale(1.2)';
                        reactorCore.style.transition = 'all 0.5s ease';
                    }

                    setTimeout(() => {
                        bootScreen.style.opacity = '0';
                        bootScreen.style.visibility = 'hidden';
                        document.body.style.overflow = '';
                        setTimeout(() => bootScreen.remove(), 500);
                    }, 500);
                } else {
                    percentSpan.innerText = currentPercent;
                }
            }, 15);
        } else {
            bootScreen.style.display = 'none';
            document.body.style.overflow = '';
        }
    }

    // 2. Neon Scroll Progress
    const scrollProgress = document.getElementById('scroll-progress');
    if(scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (scrollTop / scrollHeight) * 100;
            scrollProgress.style.width = progress + '%';
        });
    }

    // 3. tsParticles
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            fpsLimit: 60,
            particles: {
                number: { value: 30, density: { enable: true, value_area: 800 } },
                color: { value: ["#00d4ff", "#ff00ea"] },
                links: { enable: true, color: "#00d4ff", distance: 150, opacity: 0.3, width: 1 },
                move: { enable: true, speed: 1, direction: "none", random: false, straight: false, outModes: { default: "bounce" } },
                size: { value: 2, random: true },
                opacity: { value: 0.4 }
            },
            interactivity: {
                events: {
                    onHover: { enable: true, mode: "grab" },
                    onClick: { enable: true, mode: "repel" },
                    resize: true
                },
                modes: {
                    grab: { distance: 180, links: { opacity: 0.8 } },
                    repel: { distance: 200, duration: 0.4 }
                }
            },
            detectRetina: true
        });
    }

    // 4. Shockwave Effect on Click
    document.addEventListener('click', (e) => {
        // Create the shockwave element
        const shockwave = document.createElement('div');
        shockwave.classList.add('neon-shockwave');
        // Position it at the mouse click (fixed coordinates)
        shockwave.style.left = e.clientX + 'px';
        shockwave.style.top = e.clientY + 'px';
        
        // Append to body
        document.body.appendChild(shockwave);
        
        // Remove after animation completes
        setTimeout(() => {
            shockwave.remove();
        }, 600);
    });
});

let allProjects = [];
let currentProjectPage = 1;
let projectsPerPage = window.innerWidth <= 600 ? 1 : 2;

window.addEventListener('resize', () => {
    const newPerPage = window.innerWidth <= 600 ? 1 : 2;
    if (newPerPage !== projectsPerPage) {
        projectsPerPage = newPerPage;
        currentProjectPage = 1;
        if(allProjects.length > 0) renderProjects();
    }
});

window.renderProjects = function() {
    const projContainer = document.getElementById('projectsContainer');
    const paginationContainer = document.getElementById('projectsPagination');
    if (!projContainer) return;

    const startIndex = (currentProjectPage - 1) * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    const currentProjects = allProjects.slice(startIndex, endIndex);

    if (currentProjects) {
        const projectsHtml = currentProjects.map((proj, index) => `
            <div class="spaceship-panel-card" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="panel-scanner"></div>
                <div class="panel-inner">
                    <div class="panel-header">
                        <i class="fa-solid fa-server"></i>
                        <span class="panel-status">SYS.ONLINE</span>
                    </div>
                    <h3 class="panel-title">${proj.title}</h3>
                    <p class="panel-desc">${proj.desc || proj.description || ''}</p>
                    <div class="panel-tags">
                        ${(proj.tags ? proj.tags.split(',') : []).map(tag => `<span class="panel-tag">${tag.trim()}</span>`).join('')}
                    </div>
                    <div class="panel-actions">
                        ${proj.link ? `<a href="${proj.link}" class="panel-btn btn-code" target="_blank"><i class="fa-brands fa-github"></i> ACCESS</a>` : ''}
                        ${proj.liveLink ? `<a href="${proj.liveLink}" class="panel-btn btn-live" target="_blank"><i class="fa-solid fa-bolt"></i> ENGAGE</a>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        projContainer.innerHTML = projectsHtml;
    }

    // Pagination controls
    const totalPages = Math.ceil(allProjects.length / projectsPerPage);
    if (totalPages > 1) {
        let paginationHTML = '';
        if (currentProjectPage > 1) {
            paginationHTML += `<button class="btn btn-outline" style="padding: 8px 15px;" onclick="changeProjectPage(${currentProjectPage - 1})"><i class="fa-solid fa-chevron-left"></i> Prev</button>`;
        }
        paginationHTML += `<span style="font-weight: 600; color: #00d4ff;">Page ${currentProjectPage} of ${totalPages}</span>`;
        if (currentProjectPage < totalPages) {
            paginationHTML += `<button class="btn btn-outline" style="padding: 8px 15px;" onclick="changeProjectPage(${currentProjectPage + 1})">Next <i class="fa-solid fa-chevron-right"></i></button>`;
        }
        paginationContainer.innerHTML = paginationHTML;
    } else {
        if(paginationContainer) paginationContainer.innerHTML = '';
    }
}

window.changeProjectPage = function(page) {
    currentProjectPage = page;
    renderProjects();
    document.getElementById('projects').scrollIntoView({behavior: 'smooth', block: 'start'});
}

document.addEventListener('DOMContentLoaded', async () => {
    
    // Initialize typed text
    if (document.querySelector('.typewriter')) {
        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const titles = ["Full Stack Developer.", "Problem Solver.", "Tech Enthusiast."];
        const typedTextSpan = document.querySelector(".typewriter");

        function type() {
            const currentTitle = titles[titleIndex];
            if (isDeleting) {
                typedTextSpan.textContent = currentTitle.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedTextSpan.textContent = currentTitle.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = 100;
            if (isDeleting) {
                typeSpeed /= 2;
            }

            if (!isDeleting && charIndex === currentTitle.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                typeSpeed = 500; // Pause before start typing
            }

            setTimeout(type, typeSpeed);
        }
        setTimeout(type, 1000);
    }

// --- BIG CYBERNETICS SKILL MODAL LOGIC ---
window.openCyberModal = function(index) {
    if(!window.skillsData || !window.skillsData[index]) return;
    const cat = window.skillsData[index];
    const modal = document.getElementById('cyber-skill-modal');
    const body = document.getElementById('cyberModalBody');
    if(!modal || !body) return;
    
    const icons = ['fa-laptop-code', 'fa-server', 'fa-database', 'fa-brain', 'fa-tools', 'fa-cloud'];
    const iconClass = icons[index % icons.length];
    
    const getPercent = (name) => {
        let val = 0;
        for(let j=0; j<name.length; j++) val += name.charCodeAt(j);
        return 75 + (val % 21);
    };

    const maxNodes = Math.min(cat.items.length, 12);
    const angleStep = 360 / maxNodes;
    let networkHtml = '';
    let progressHtml = '';

    for(let j=0; j<cat.items.length; j++) {
        const skill = cat.items[j];
        const percent = getPercent(skill.name);
        
        if(j < maxNodes) {
            const angle = j * angleStep;
            const shortName = skill.name.split(' ')[0].substring(0, 10);
            networkHtml += `
            <div class="csp-line" style="--angle: ${angle}deg;"></div>
            <div class="csp-hex-node" style="--angle: ${angle}deg;">
                <div class="csp-hex-inner">
                    <span class="csp-hex-name">${shortName}</span>
                </div>
            </div>
            `;
        }
        
        progressHtml += `
        <div class="csp-progress-item">
            <div class="csp-progress-info">
                <span class="csp-progress-name">${skill.name}</span>
            </div>
            <div class="csp-progress-bar-bg">
                <div class="csp-progress-bar-fill" style="width: 100%;"></div>
            </div>
        </div>
        `;
    }
    
    body.innerHTML = `
    <div class="cyber-skill-panel" style="margin: auto; border: none; box-shadow: none; background: transparent; padding: 0;">
        <div class="csp-header">
            <div class="csp-header-left">
                <div class="csp-icon"><i class="fa-solid ${iconClass}"></i></div>
                <div class="csp-title-box">
                    <h3>${cat.category}</h3>
                    <p>Problem solving expertise</p>
                </div>
            </div>
            <div class="csp-action"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
        </div>
        
        <div class="csp-body">
            <div class="csp-network">
                <div class="csp-center-node">
                    <div class="csp-center-icon"><i class="fa-solid ${iconClass}"></i></div>
                    <div class="csp-center-ring csp-ring-1"></div>
                    <div class="csp-center-ring csp-ring-2"></div>
                </div>
                ${networkHtml}
            </div>
            <div class="csp-progress-list">
                ${progressHtml}
            </div>
        </div>
    </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // prevent bg scroll
};

const closeCyberModalBtn = document.getElementById('closeCyberModal');
if(closeCyberModalBtn) {
    closeCyberModalBtn.addEventListener('click', () => {
        document.getElementById('cyber-skill-modal').classList.add('hidden');
        document.body.style.overflow = '';
    });
}
// ---------------------------------------------
    // Initialize AOS
    if(window.AOS) {
        AOS.init({
            once: false,
            mirror: true,
            offset: 50,
            duration: 1000,
            easing: 'ease-out-back',
        });
    }

    // Fetch data from server
    try {
        const response = await fetch('/api/data?t=' + Date.now(), { cache: 'no-store' });
        if (response.ok) {
            const data = await response.json();
            if (data.heroName) document.getElementById('heroName').textContent = data.heroName;
            if (data.heroRole) document.getElementById('heroRole').textContent = data.heroRole;
            if (data.heroBio) document.getElementById('heroBio').textContent = data.heroBio;
            if (data.aboutText) document.getElementById('aboutText').textContent = data.aboutText;
            
            if (data.heroImage) {
                const hPhoto = document.getElementById('heroPhoto');
                const pPlaceholder = document.querySelector('.photo-placeholder');
                if (hPhoto && pPlaceholder) {
                    hPhoto.src = data.heroImage;
                    hPhoto.style.display = 'block';
                    pPlaceholder.style.display = 'none';
                }
            }
            if (data.careerGoal) document.getElementById('careerGoal').textContent = data.careerGoal;
            
            // Render Contact Info
            if (data.contactEmail) {
                const cEmail = document.getElementById('contactEmail');
                if (cEmail) {
                    cEmail.innerText = data.contactEmail;
                    cEmail.href = `mailto:${data.contactEmail}`;
                }
                
                const floatEmail = document.getElementById('floatEmail');
                if (floatEmail) {
                    floatEmail.href = `mailto:${data.contactEmail}`;
                }
                
                // Form submission via AJAX
                const contactForm = document.getElementById('contactForm');
                if (contactForm) {
                    contactForm.action = `https://formsubmit.co/ajax/${data.contactEmail}`;
                    
                    contactForm.onsubmit = (e) => {
                        e.preventDefault();
                        
                        const btn = contactForm.querySelector('button[type="submit"]');
                        const originalText = btn.innerHTML;
                        btn.innerHTML = 'Sending...';
                        btn.disabled = true;

                        const formData = new FormData(contactForm);
                        
                        fetch(contactForm.action, {
                            method: "POST",
                            body: formData,
                            headers: {
                                'Accept': 'application/json'
                            }
                        })
                        .then(response => response.json())
                        .then(resData => {
                            if (resData.success === "false" || (resData.message && resData.message.includes("activate"))) {
                                alert("Almost done! Please check your Gmail (" + data.contactEmail + ") for an Activation link from FormSubmit.");
                            } else {
                                alert("Message sent successfully! Thank you.");
                                contactForm.reset();
                            }
                        })
                        .catch(error => {
                            console.error(error);
                            alert("Oops! There was a problem sending your message.");
                        })
                        .finally(() => {
                            btn.innerHTML = originalText;
                            btn.disabled = false;
                        });
                    };
                }
            }
            if (data.contactPhone) {
                const phoneElement = document.getElementById('contactPhone');
                if (phoneElement) phoneElement.innerText = data.contactPhone;
                
                // WhatsApp Integration
                const waBtn = document.getElementById('whatsappBtn');
                const contactWaBtn = document.getElementById('contactWhatsapp');
                if (waBtn || contactWaBtn) {
                    const waNumber = data.contactPhone.replace(/\D/g, ''); // Extract only digits
                    const waMessage = "Hello Dhananjay, we reviewed your profile and would like to connect with you for further discussion.";
                    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
                    if (waBtn) waBtn.href = waUrl;
                    if (contactWaBtn) contactWaBtn.href = waUrl;
                }
            }


            // Links
            if (data.resumeLink) {
                const resumeUrl = data.resumeLink + (data.resumeLink.includes('?') ? '&' : '?') + 'v=' + Date.now();
                const dwnBtn = document.getElementById('resumeLink');
                if (dwnBtn) {
                    dwnBtn.href = resumeUrl;
                    dwnBtn.setAttribute('download', 'Dhananjay_Ranate_Resume.pdf');
                }
                const viewBtn = document.getElementById('resumeViewBtn');
                if (viewBtn) viewBtn.href = resumeUrl;
            }
            if (data.socialGithub) {
                const mainGit = document.getElementById('reachGithub');
                const floatGit = document.getElementById('floatGithub');
                if (mainGit) mainGit.onclick = () => window.open(data.socialGithub, '_blank');
                if (floatGit) floatGit.href = data.socialGithub;
            }
            if (data.socialLinkedin) {
                const mainIn = document.getElementById('reachLinkedin');
                const floatIn = document.getElementById('floatLinkedin');
                if (mainIn) mainIn.onclick = () => window.open(data.socialLinkedin, '_blank');
                if (floatIn) floatIn.href = data.socialLinkedin;
            }
            if (data.contactEmail) {
                const reachEmail = document.getElementById('reachEmail');
                if (reachEmail) reachEmail.onclick = () => window.location.href = 'mailto:' + data.contactEmail;
            }

            // Section Visibility
            const sections = {
                'about': data.showAbout,
                'education': data.showEducation,
                'experience': data.showExperience,
                'skills': data.showSkills,
                'projects': data.showProjects,
                'certifications': data.showCertifications,
                'achievements': data.showAchievements,
                'resume': data.showResume,
                'contact': data.showContact
            };
            
            for (const [id, isVisible] of Object.entries(sections)) {
                const section = document.getElementById(id);
                if (section) section.style.display = isVisible === false ? 'none' : 'block';
                
                // Hide/show links in nav pointing to this section
                document.querySelectorAll(`a[href="#${id}"]`).forEach(el => {
                    if (el.parentElement && el.parentElement.tagName === 'LI') {
                        el.parentElement.style.display = isVisible === false ? 'none' : 'block';
                    } else {
                        el.style.display = isVisible === false ? 'none' : 'block';
                    }
                });
            }

            // Render Education (Holographic Sci-Fi ID Badges)
            if (data.education) {
                const edContainer = document.getElementById('educationContainer');
                if(edContainer) {
                    edContainer.innerHTML = data.education.map((item, i) => `
                        <div class="timeline-item" data-aos="zoom-in" data-aos-delay="${i * 100}">
                            <div class="timeline-dot"></div>
                            <div class="holo-id-card" style="margin: 0; width: 100%;">
                                <div class="holo-id-scanner"></div>
                                <div class="holo-id-inner">
                                    <div class="holo-id-top">
                                        <div class="holo-barcode"></div>
                                        <div class="holo-stamp">AUTHORIZED</div>
                                    </div>
                                    <div class="holo-id-middle">
                                        <h3 class="holo-degree">${item.title}</h3>
                                        ${item.desc ? `<p class="holo-grade">${item.desc}</p>` : ''}
                                    </div>
                                    <div class="holo-id-bottom">
                                        <div class="holo-facility">
                                            <span class="label">FACILITY</span>
                                            <span class="value">${item.place}</span>
                                        </div>
                                        <div class="holo-cycle">
                                            <span class="label">CYCLE</span>
                                            <span class="value">${item.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            }

            // Render Certifications
            if (data.certifications && data.certifications.length > 0) {
                const certContainer = document.getElementById('certificationsContainer');
                if (certContainer) {
                    certContainer.innerHTML = data.certifications.map((cert, index) => `
                        <div class="project-card glass-card" data-aos="flip-up" data-aos-delay="${index * 100}">
                            ${cert.image ? 
                                `<div style="width: 100%; height: 200px; overflow: hidden; border-radius: 8px 8px 0 0;">
                                    <img src="${cert.image}" alt="${cert.title}" style="width: 100%; height: 100%; object-fit: cover;">
                                 </div>` : 
                                `<div class="project-img" style="height: 150px; font-size: 3rem; display: flex; align-items: center; justify-content: center; background: rgba(0,212,255,0.1);">
                                    <i class="fa-solid fa-certificate" style="color: #00d4ff;"></i>
                                 </div>`
                            }
                            <div class="project-content" style="padding: 20px;">
                                <h3 style="margin-bottom: 5px;">${cert.title}</h3>
                                <p style="color: #00d4ff; margin-bottom: 5px;"><strong>${cert.issuer}</strong></p>
                                <p style="margin-bottom: 15px; opacity: 0.8;">${cert.date}</p>
                                ${cert.link ? `<a href="${cert.link}" target="_blank" class="btn btn-outline" style="padding: 5px 15px; font-size: 0.9rem;">View Certificate</a>` : ''}
                            </div>
                        </div>
                    `).join('');
                }
            }

            // Helper function to calculate duration
            function calculateDuration(dateStr) {
                if (!dateStr || dateStr.toLowerCase().includes('present')) return 'Present';
                const parts = dateStr.split('-');
                if (parts.length === 2) {
                    const start = new Date(parts[0].trim());
                    const end = new Date(parts[1].trim());
                    if (!isNaN(start) && !isNaN(end)) {
                        let months = (end.getFullYear() - start.getFullYear()) * 12;
                        months -= start.getMonth();
                        months += end.getMonth();
                        months = months <= 0 ? 1 : months;
                        return `${months} Month${months > 1 ? 's' : ''}`;
                    }
                }
                return 'Internship';
            }

            // Render Experience
            if (data.experience) {
                const expContainer = document.getElementById('experienceContainer');
                if(expContainer) {
                    window.experienceData = data.experience; // Store for modal
                    expContainer.innerHTML = data.experience.map((item, i) => {
                        const duration = calculateDuration(item.date);
                        let previewHtml = '';
                        if (item.responsibilities) {
                            previewHtml = item.responsibilities.split('\n').filter(l => l.trim() !== '').map(l => '• ' + l.replace(/^[-•*]/, '').trim()).join('<br>');
                        } else if (item.desc) {
                            // Legacy desc parsing for the preview
                            previewHtml = item.desc.split(/[•\n]/).filter(l => l.trim() !== '').map(l => '• ' + l.replace(/^[-*]/, '').trim()).join('<br>');
                        }

                        return `
                        <div class="experience-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="exp-header">
                                <div class="exp-icon-box"><i class="fa-solid fa-rocket"></i></div>
                                <div class="exp-title-box">
                                    <h3>${item.title}</h3>
                                    <p class="exp-company">${item.place}</p>
                                </div>
                            </div>
                            <div class="exp-meta-badge">
                                <span><i class="fa-regular fa-calendar"></i> ${item.date}</span>
                                <span style="color: #444;">•</span>
                                <span><i class="fa-solid fa-bullseye"></i> ${duration}</span>
                            </div>
                            <div class="exp-desc-preview">
                                ${previewHtml}
                            </div>
                            <button class="exp-read-more" onclick="openHoloModal(${i}, '${duration}')">
                                Read Data <i class="fa-solid fa-arrow-right-long"></i>
                            </button>
                        </div>
                    `}).join('');
                }
            }

            // Render Industry Exposure & Professional Programs
            const programsSection = document.getElementById('programs');
            const programsContainer = document.getElementById('programsContainer');
            if (programsSection && programsContainer) {
                if (data.showPrograms === false || !Array.isArray(data.programs) || data.programs.length === 0) {
                    programsSection.style.display = 'none';
                } else {
                    programsSection.style.display = '';
                    window.programsData = data.programs;
                    programsContainer.innerHTML = data.programs.map((item, i) => {
                        const badgeText = item.badge || 'Program';
                        let previewHtml = '';
                        if (item.responsibilities) {
                            previewHtml = item.responsibilities.split('\n').filter(l => l.trim() !== '').map(l => '• ' + l.replace(/^[-•*]/, '').trim()).join('<br>');
                        } else if (item.desc) {
                            previewHtml = item.desc.split(/[•\n]/).filter(l => l.trim() !== '').map(l => '• ' + l.replace(/^[-*]/, '').trim()).join('<br>');
                        }

                        return `
                        <div class="experience-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="exp-header">
                                <div class="exp-icon-box"><i class="fa-solid fa-award"></i></div>
                                <div class="exp-title-box">
                                    <h3>${item.title}</h3>
                                    <p class="exp-company">${item.place}</p>
                                </div>
                            </div>
                            <div class="exp-meta-badge">
                                <span><i class="fa-regular fa-calendar"></i> ${item.date}</span>
                                <span style="color: #444;">•</span>
                                <span><i class="fa-solid fa-bullseye"></i> ${badgeText}</span>
                            </div>
                            <div class="exp-desc-preview">
                                ${previewHtml}
                            </div>
                            <button class="exp-read-more" onclick="openHoloModal(${i}, '${badgeText}', 'programs')">
                                Read Data <i class="fa-solid fa-arrow-right-long"></i>
                            </button>
                        </div>
                    `}).join('');
                }
            }

            // Render Skills
            if (data.skills) {
                const skillsContainer = document.getElementById('skillsContainer');
                if(skillsContainer) {
                    window.skillsData = data.skills; // Save for modal
                    skillsContainer.innerHTML = data.skills.map((cat, i) => {
                        const icons = ['fa-laptop-code', 'fa-server', 'fa-database', 'fa-brain', 'fa-tools', 'fa-cloud'];
                        const iconClass = icons[i % icons.length];
                        
                        const getPercent = (name) => {
                            let val = 0;
                            for(let j=0; j<name.length; j++) val += name.charCodeAt(j);
                            return 75 + (val % 21); // 75% to 95%
                        };

                        let miniProgressHtml = '';
                        const miniItems = cat.items.slice(0, 4);
                        for(let skill of miniItems) {
                            const percent = getPercent(skill.name);
                            miniProgressHtml += `
                            <div class="mini-progress-item">
                                <span class="mini-progress-name">${skill.name}</span>
                                <div class="csp-progress-bar-bg" style="height: 4px; margin-top: 5px;">
                                    <div class="csp-progress-bar-fill" style="width: 100%;"></div>
                                </div>
                            </div>
                            `;
                        }
                        
                        return `
                        <div class="quantum-skill-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="quantum-header">
                                <div class="quantum-icon"><i class="fa-solid ${iconClass}"></i></div>
                                <div class="quantum-title">
                                    <h3>${cat.category}</h3>
                                    <p>Crafting digital experiences</p>
                                </div>
                                <div class="csp-action" style="margin-left: auto;"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                            </div>
                            
                            <div class="quantum-particles">
                                ${cat.items.slice(0, 2).map(skill => `<span class="quantum-pill">${skill.name}</span>`).join('')}
                            </div>
                            
                            <div class="mini-progress-grid">
                                ${miniProgressHtml}
                            </div>
                            
                            <button class="quantum-btn" onclick="openCyberModal(${i})" style="margin-top: auto;">
                                Explore All Skills <i class="fa-solid fa-arrow-right-long"></i>
                            </button>
                        </div>
                        `;
                    }).join('');
                }
            }

            // Render Projects
            if (data.projects) {
                allProjects = data.projects;
                renderProjects();
            }

            // Render Achievements
            if (data.achievements) {
                const achContainer = document.getElementById('achievementsContainer');
                if (achContainer) {
                    achContainer.innerHTML = data.achievements.map((ach, i) => `
                        <div class="timeline-item glass-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="timeline-dot"></div>
                            <div class="timeline-date" style="color: #00d4ff; font-weight: bold; margin-bottom: 5px;">${ach.date}</div>
                            <h3 style="margin-bottom: 10px;">${ach.title}</h3>
                            <p>${ach.desc ? ach.desc.replace(/\n/g, '<br>') : ''}</p>
                        </div>
                    `).join('');
                }
            }
            

        }
    } catch (err) {
        console.error('Error fetching data:', err);
    }

    // --- PREMIUM EFFECTS LOGIC (Spotlight & 3D Tilt) ---
    document.addEventListener('mousemove', (e) => {
        const glow = document.getElementById('mouse-glow');
        if (glow) {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }
    });

    const initPremiumEffects = () => {
        const cards = document.querySelectorAll('.glass-card, .skill-tag-unique, .project-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;  
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.transition = 'none';
                card.style.zIndex = '50';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transition = 'transform 0.5s ease';
                card.style.zIndex = '1';
            });
        });
    };
    
    // Initialize effects after a short delay so DOM is populated
    setTimeout(initPremiumEffects, 1000);
    // ---------------------------------------------------

    // 1. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if(hamburger && mobileMenu) {
        const mobileLinks = mobileMenu.querySelectorAll('a');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // Navbar background blur on scroll
    const nav = document.querySelector('nav');
    if(nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.background = 'rgba(8, 11, 18, 0.95)';
                nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            } else {
                nav.style.background = 'rgba(8, 11, 18, 0.8)';
                nav.style.boxShadow = 'none';
            }
        });
    }

    // Secret Admin Access: Triple click on hero image
    const adminTrigger = document.getElementById('adminTrigger');
    if (adminTrigger) {
        let clickCount = 0;
        let clickTimeout;
        
        adminTrigger.addEventListener('click', () => {
            clickCount++;
            clearTimeout(clickTimeout);
            
            if (clickCount >= 3) {
                if (sessionStorage.getItem('isAdmin') === 'true') {
                    window.location.href = 'admin.html';
                } else {
                    const password = prompt("Enter Admin Password:");
                    if (password !== null) {
                        fetch('/api/login', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ password })
                        })
                        .then(res => res.json())
                        .then(resData => {
                            if (resData.success) {
                                sessionStorage.setItem('isAdmin', 'true');
                                window.location.href = 'admin.html';
                            } else {
                                alert("Incorrect Password!");
                            }
                        })
                        .catch(err => console.error("Error logging in", err));
                    }
                }
                clickCount = 0;
            } else {
                clickTimeout = setTimeout(() => {
                    clickCount = 0;
                }, 800);
            }
        });
    }

});

// --- HOLOGRAPHIC EXPERIENCE MODAL LOGIC (PROPER LAYOUT) ---
window.openHoloModal = function(index, duration, source = 'experience') {
    const modal = document.getElementById('exp-hologram-modal');
    const dataList = source === 'programs' ? window.programsData : window.experienceData;
    if(!modal || !dataList) return;
    
    const exp = dataList[index];
    const locationText = exp.location || (source === 'programs' ? 'Pune, MH' : 'Remote');
    
    // Set Header Data
    document.getElementById('holoExpTitle').textContent = exp.title;
    document.getElementById('holoExpCompany').textContent = exp.place;
    document.getElementById('holoExpMeta').innerHTML = `
        <span><i class="fa-regular fa-calendar"></i> ${exp.date}</span>
        <span><i class="fa-solid fa-bullseye"></i> ${duration}</span>
        <span><i class="fa-solid fa-location-dot"></i> ${locationText}</span>
    `;
    
    // Reset Loading State
    const decryptingDiv = document.getElementById('holoDecrypting');
    const dataDiv = document.getElementById('holoExpData');
    decryptingDiv.style.display = 'flex';
    dataDiv.classList.add('hidden');
    dataDiv.innerHTML = '';
    
    modal.classList.remove('hidden');
    
    setTimeout(() => {
        decryptingDiv.style.display = 'none';
        
        let respHTML = '';
        let achHTML = '';
        let skillsHTML = '';
        // Use structured data if available, else fallback to legacy desc parser
        let respBullets = [];
        let achBullets = [];
        let foundSkills = [];

        if (exp.responsibilities || exp.achievements || exp.skills) {
            if (exp.responsibilities) {
                respBullets = exp.responsibilities.split('\n').filter(line => line.trim() !== '').map(line => line.replace(/^[-•*]/, '').trim());
            }
            if (exp.achievements) {
                achBullets = exp.achievements.split('\n').filter(line => line.trim() !== '').map(line => line.replace(/^[-•*]/, '').trim());
            }
            if (exp.skills) {
                foundSkills = exp.skills.split(',').map(s => s.trim()).filter(s => s !== '');
            }
        } else if (exp.desc) {
            // Legacy fallback
            const lines = exp.desc.split('\n').filter(line => line.trim() !== '');
            let bullets = [];
            lines.forEach(line => {
                if(line.trim().startsWith('-') || line.trim().startsWith('•') || line.trim().startsWith('*')) {
                    bullets.push(line.replace(/^[-•*]/, '').trim());
                } else if (line.trim().length > 10) {
                    bullets.push(line.trim());
                }
            });
            
            if (bullets.length > 3) {
                const mid = Math.ceil(bullets.length / 2);
                respBullets = bullets.slice(0, mid);
                achBullets = bullets.slice(mid);
            } else {
                respBullets = bullets;
            }

            const text = exp.desc.toLowerCase();
            const techPool = [
                "Artificial Intelligence", "Machine Learning", "Natural Language Processing", 
                "Retrieval-Augmented Generation (RAG)", "FastAPI", "Python", "Multilingual AI",
                "React.js", "Next.js", "MongoDB", "Node.js", "LangChain", "OpenAI APIs"
            ];
            
            foundSkills = techPool.filter(tech => {
                const keyword = tech.toLowerCase().split(' ')[0].replace(/[^a-z]/g, '');
                return text.includes(keyword);
            });
            
            if (text.includes('fastapi')) foundSkills.push('FastAPI');
            if (text.includes('mongodb')) foundSkills.push('MongoDB');
            
            foundSkills = [...new Set(foundSkills)];
            if(foundSkills.length === 0) {
                if (text.includes("web") || text.includes("front")) {
                    foundSkills = ["React", "JavaScript", "HTML/CSS"];
                } else {
                    foundSkills = ["Python", "Problem Solving", "Teamwork"];
                }
            }
        }
        
        if(respBullets.length > 0) {
            respHTML = `
                <div class="holo-section">
                    <div class="holo-section-title"><i class="fa-solid fa-chart-line"></i> KEY RESPONSIBILITIES</div>
                    <ul class="holo-bullet-list resp-list">
                        ${respBullets.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        if(achBullets.length > 0) {
            achHTML = `
                <hr class="holo-divider">
                <div class="holo-section">
                    <div class="holo-section-title"><i class="fa-solid fa-award"></i> KEY ACHIEVEMENTS</div>
                    <ul class="holo-bullet-list ach-list">
                        ${achBullets.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        if (foundSkills.length > 0) {
            const getTechIcon = (name) => {
                const n = name.toLowerCase();
                if(n.includes('react')) return 'fa-brands fa-react';
                if(n.includes('node')) return 'fa-brands fa-node-js';
                if(n.includes('python')) return 'fa-brands fa-python';
                if(n.includes('java') && !n.includes('javascript')) return 'fa-brands fa-java';
                if(n.includes('javascript') || n.includes('js')) return 'fa-brands fa-js';
                if(n.includes('html')) return 'fa-brands fa-html5';
                if(n.includes('css')) return 'fa-brands fa-css3-alt';
                if(n.includes('mongo') || n.includes('db') || n.includes('sql') || n.includes('database')) return 'fa-solid fa-database';
                if(n.includes('api') || n.includes('rest')) return 'fa-solid fa-network-wired';
                if(n.includes('git')) return 'fa-brands fa-git-alt';
                if(n.includes('aws') || n.includes('cloud')) return 'fa-brands fa-aws';
                if(n.includes('docker')) return 'fa-brands fa-docker';
                if(n.includes('machine learning') || n.includes('ai') || n.includes('artificial') || n.includes('prompt') || n.includes('llm') || n.includes('openai')) return 'fa-solid fa-brain';
                return 'fa-solid fa-code'; // default
            };
            skillsHTML = `
                <hr class="holo-divider">
                <div class="holo-section">
                    <div class="holo-section-title"><i class="fa-solid fa-microchip"></i> TECH STACK</div>
                    <div class="holo-skills-container">
                        ${foundSkills.map(skill => `<span class="holo-skill-pill"><i class="${getTechIcon(skill)}" style="margin-right: 8px;"></i>${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        dataDiv.innerHTML = respHTML + achHTML + skillsHTML;
        dataDiv.classList.remove('hidden');
        
    }, 600); // 0.6 second loading delay
};

document.getElementById('closeExpModal')?.addEventListener('click', () => {
    document.getElementById('exp-hologram-modal').classList.add('hidden');
});

// --- NEURAL PHYSICS SKILLS MODAL LOGIC ---
let physicsAnimationId;
window.openPhysicsModal = function(categoryIndex) {
    const modal = document.getElementById('skills-physics-modal');
    const canvas = document.getElementById('physicsCanvas');
    const titleEl = document.getElementById('physicsCategoryTitle');
    if(!modal || !canvas || !window.skillsData) return;
    
    modal.classList.remove('hidden');
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let nodes = [];
    const center = { x: canvas.width / 2, y: canvas.height / 2, radius: 60, isCore: true };
    
    if (categoryIndex === -1) {
        titleEl.textContent = "Global Neural Network";
        let allSkills = [];
        window.skillsData.forEach(cat => cat.items.forEach(s => allSkills.push(s.name)));
        allSkills = [...new Set(allSkills)];
        allSkills.forEach(name => {
            nodes.push({ name, x: center.x + (Math.random()-0.5)*400, y: center.y + (Math.random()-0.5)*400, vx: 0, vy: 0, radius: 35 });
        });
        
        const listEl = document.getElementById('physicsSkillsList');
        if(listEl) {
            listEl.innerHTML = allSkills.map(s => `<li>${s}</li>`).join('');
        }
    } else {
        const cat = window.skillsData[categoryIndex];
        titleEl.textContent = cat.category + " Matrix";
        cat.items.forEach(skill => {
            nodes.push({ name: skill.name, x: center.x + (Math.random()-0.5)*300, y: center.y + (Math.random()-0.5)*300, vx: 0, vy: 0, radius: 40 });
        });
        
        const listEl = document.getElementById('physicsSkillsList');
        if(listEl) {
            listEl.innerHTML = cat.items.map(s => `<li>${s.name}</li>`).join('');
        }
    }
    
    let draggingNode = null;
    let mouse = { x: 0, y: 0, isDown: false };
    
    const getMousePos = (evt) => {
        const rect = canvas.getBoundingClientRect();
        return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    };
    
    const onDown = (e) => {
        mouse.isDown = true;
        mouse = { ...mouse, ...getMousePos(e) };
        for(let node of nodes) {
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            if(dx*dx + dy*dy < node.radius*node.radius) {
                draggingNode = node;
                break;
            }
        }
    };
    
    const onMove = (e) => {
        mouse = { ...mouse, ...getMousePos(e), isDown: mouse.isDown };
        if(draggingNode) {
            draggingNode.x = mouse.x;
            draggingNode.y = mouse.y;
            draggingNode.vx = 0;
            draggingNode.vy = 0;
        }
    };
    
    const onUp = () => { mouse.isDown = false; draggingNode = null; };
    
    canvas.onmousedown = onDown;
    canvas.onmousemove = onMove;
    canvas.onmouseup = onUp;
    
    const update = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw Core
        ctx.beginPath();
        ctx.arc(center.x, center.y, center.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.1)';
        ctx.fill();
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#fff';
        ctx.font = '20px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CORE', center.x, center.y);
        
        nodes.forEach(node => {
            if(node !== draggingNode) {
                const dx = center.x - node.x;
                const dy = center.y - node.y;
                const dist = Math.sqrt(dx*dx + dy*dy) || 1;
                const springForce = (dist - 250) * 0.005; 
                
                node.vx += (dx / dist) * springForce;
                node.vy += (dy / dist) * springForce;
                
                nodes.forEach(other => {
                    if(node !== other) {
                        const odx = node.x - other.x;
                        const ody = node.y - other.y;
                        const odist = Math.sqrt(odx*odx + ody*ody) || 1;
                        if(odist < 150) {
                            const repel = (150 - odist) * 0.002;
                            node.vx += (odx / odist) * repel;
                            node.vy += (ody / odist) * repel;
                        }
                    }
                });
                
                node.vx *= 0.88;
                node.vy *= 0.88;
                node.x += node.vx;
                node.y += node.vy;
            }
            
            ctx.beginPath();
            ctx.moveTo(center.x, center.y);
            ctx.lineTo(node.x, node.y);
            ctx.strokeStyle = 'rgba(255, 0, 150, 0.4)';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(10, 15, 25, 0.9)';
            ctx.fill();
            ctx.strokeStyle = '#ff0096';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.fillStyle = '#fff';
            ctx.font = '14px "Space Grotesk", sans-serif';
            ctx.fillText(node.name, node.x, node.y);
        });
        
        physicsAnimationId = requestAnimationFrame(update);
    };
    
    update();
};

document.getElementById('closePhysicsModal')?.addEventListener('click', () => {
    document.getElementById('skills-physics-modal').classList.add('hidden');
    if (physicsAnimationId) {
        cancelAnimationFrame(physicsAnimationId);
    }
});

// --- CONTACT REACH OUT CARD COPY LOGIC ---
window.copyToClipboard = function(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const icon = btn.querySelector('i');
        icon.className = 'fa-solid fa-check';
        icon.style.color = '#00ff66';
        
        setTimeout(() => {
            icon.className = 'fa-regular fa-copy';
            icon.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
};
