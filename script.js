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
            <div class="project-card glass-card" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="project-content" style="padding: 20px;">
                    <h3 style="margin-bottom: 10px;">${proj.title}</h3>
                    <p style="margin-bottom: 15px; font-size: 0.95rem; opacity: 0.9;">${proj.desc || proj.description || ''}</p>
                    <div class="project-tags" style="margin-bottom: 15px;">
                        ${(proj.tags ? proj.tags.split(',') : []).map(tag => `<span class="tech-tag" style="background: rgba(0, 212, 255, 0.1); color: #00d4ff; padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; margin-right: 5px; display: inline-block; margin-bottom: 5px;">${tag.trim()}</span>`).join('')}
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 15px;">
                        ${proj.link ? `<a href="${proj.link}" class="btn btn-outline" target="_blank" style="padding: 8px 15px; font-size: 0.9rem;">View Code</a>` : ''}
                        ${proj.liveLink ? `<a href="${proj.liveLink}" class="btn btn-primary" target="_blank" style="padding: 8px 15px; font-size: 0.9rem;"><i class="fa-solid fa-globe"></i> Live</a>` : ''}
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
        const response = await fetch('/api/data');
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
                document.getElementById('contactEmail').innerText = data.contactEmail;
                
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
                const dwnBtn = document.getElementById('resumeLink');
                if (dwnBtn) dwnBtn.href = data.resumeLink;
                const viewBtn = document.getElementById('resumeViewBtn');
                if (viewBtn) viewBtn.href = data.resumeLink;
            }
            if (data.socialGithub) {
                const mainGit = document.getElementById('socialGithub');
                const floatGit = document.getElementById('floatGithub');
                if (mainGit) mainGit.href = data.socialGithub;
                if (floatGit) floatGit.href = data.socialGithub;
            }
            if (data.socialLinkedin) {
                const mainIn = document.getElementById('socialLinkedin');
                const floatIn = document.getElementById('floatLinkedin');
                if (mainIn) mainIn.href = data.socialLinkedin;
                if (floatIn) floatIn.href = data.socialLinkedin;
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

            // Render Education
            if (data.education) {
                const edContainer = document.getElementById('educationContainer');
                if(edContainer) {
                    edContainer.innerHTML = data.education.map((item, i) => `
                        <div class="timeline-item glass-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="timeline-dot"></div>
                            <div class="timeline-date" style="color: #00d4ff; font-weight: bold; margin-bottom: 5px;">${item.date}</div>
                            <h3 style="margin-bottom: 5px;">${item.title}</h3>
                            <p class="timeline-place" style="font-style: italic; opacity: 0.8; margin-bottom: 10px;">${item.place}</p>
                            <p>${item.desc ? item.desc.replace(/\n/g, '<br>') : ''}</p>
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

            // Render Experience
            if (data.experience) {
                const expContainer = document.getElementById('experienceContainer');
                if(expContainer) {
                    expContainer.innerHTML = data.experience.map((item, i) => `
                        <div class="timeline-item glass-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="timeline-dot"></div>
                            <div class="timeline-date" style="color: #00d4ff; font-weight: bold; margin-bottom: 5px;">${item.date}</div>
                            <h3 style="margin-bottom: 5px;">${item.title}</h3>
                            <p class="timeline-place" style="font-style: italic; opacity: 0.8; margin-bottom: 10px;">${item.place}</p>
                            <p>${item.desc ? item.desc.replace(/\n/g, '<br>') : ''}</p>
                        </div>
                    `).join('');
                }
            }

            // Render Skills
            if (data.skills) {
                const getSkillIcon = (name) => {
                    const n = name.toLowerCase();
                    if (n.includes('html')) return { cls: 'fa-brands fa-html5', col: '#e34c26' };
                    if (n.includes('css')) return { cls: 'fa-brands fa-css3-alt', col: '#264de4' };
                    if (n.includes('js') || n.includes('javascript')) return { cls: 'fa-brands fa-js', col: '#f7df1e' };
                    if (n.includes('react')) return { cls: 'fa-brands fa-react', col: '#61dbfb' };
                    if (n.includes('angular')) return { cls: 'fa-brands fa-angular', col: '#dd1b16' };
                    if (n.includes('node')) return { cls: 'fa-brands fa-node-js', col: '#68a063' };
                    if (n.includes('java') && !n.includes('javascript')) return { cls: 'fa-brands fa-java', col: '#f89820' };
                    if (n.includes('python')) return { cls: 'fa-brands fa-python', col: '#306998' };
                    if (n.includes('php')) return { cls: 'fa-brands fa-php', col: '#8993be' };
                    if (n.includes('bootstrap')) return { cls: 'fa-brands fa-bootstrap', col: '#7952b3' };
                    if (n.includes('git')) return { cls: 'fa-brands fa-git-alt', col: '#f34f29' };
                    if (n.includes('docker')) return { cls: 'fa-brands fa-docker', col: '#0db7ed' };
                    if (n.includes('aws')) return { cls: 'fa-brands fa-aws', col: '#ff9900' };
                    if (n.includes('spring')) return { cls: 'fa-brands fa-envira', col: '#6db33f' };
                    if (n.includes('sql') || n.includes('database') || n.includes('mongo') || n.includes('mysql')) return { cls: 'fa-solid fa-database', col: '#00758f' };
                    return { cls: 'fa-solid fa-code', col: '#00d4ff' };
                };

                const skillsContainer = document.getElementById('skillsContainer');
                if(skillsContainer) {
                    skillsContainer.innerHTML = data.skills.map((cat, i) => `
                        <div class="skill-category glass-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <h3 style="margin-bottom: 20px; color: #00d4ff; border-bottom: 1px solid rgba(0,212,255,0.2); padding-bottom: 10px;">${cat.category}</h3>
                            <div style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center;">
                            ${cat.items.map(skill => {
                                const icon = getSkillIcon(skill.name);
                                return `
                                <div class="skill-icon-card">
                                    <div class="icon-circle">
                                        <i class="${icon.cls}" style="color: ${icon.col};"></i>
                                    </div>
                                    <span>${skill.name}</span>
                                </div>
                                `;
                            }).join('')}
                            </div>
                        </div>
                    `).join('');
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
            
            // Trigger skill bars animation after a slight delay
            setTimeout(() => {
                document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }, 500);
            
        }
    } catch (err) {
        console.error('Error fetching data:', err);
    }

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
