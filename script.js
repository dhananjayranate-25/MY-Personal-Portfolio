let allProjects = [];
let currentProjectPage = 1;
const projectsPerPage = 2;

window.renderProjects = function() {
    const projContainer = document.getElementById('projectsContainer');
    const paginationContainer = document.getElementById('projectsPagination');
    if (!projContainer) return;

    const startIndex = (currentProjectPage - 1) * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    const currentProjects = allProjects.slice(startIndex, endIndex);

    projContainer.innerHTML = currentProjects.map(proj => `
        <div class="project-card glass-card reveal active">
            <div class="project-content">
                <h3>${proj.title}</h3>
                <p>${proj.desc}</p>
                <div class="project-tags">
                    ${proj.tags.split(',').map(tag => `<span>${tag.trim()}</span>`).join('')}
                </div>
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <a href="${proj.link}" class="btn btn-outline" target="_blank">View Project</a>
                    ${proj.liveLink ? `<a href="${proj.liveLink}" class="btn btn-outline" target="_blank"><i class="fa-solid fa-globe"></i> Live</a>` : ''}
                </div>
            </div>
        </div>
    `).join('');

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
    
    // Fetch data from server
    try {
        const response = await fetch('/api/data');
        if (response.ok) {
            const data = await response.json();
            if (data.heroName) document.getElementById('heroName').textContent = data.heroName;
            if (data.heroRole) document.getElementById('heroRole').textContent = data.heroRole;
            if (data.heroBio) document.getElementById('heroBio').textContent = data.heroBio;
            if (data.aboutText) document.getElementById('aboutText').textContent = data.aboutText;
            if (data.careerGoal) document.getElementById('careerGoal').textContent = data.careerGoal;
            
            // Render Contact Info
            if (data.contactEmail) {
                document.getElementById('contactEmail').innerText = data.contactEmail;
                
                // Set up FormSubmit dynamically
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
                            // First time requires activation
                            if (resData.success === "false" || resData.message.includes("activate")) {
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
            if (data.contactPhone) document.getElementById('contactPhone').innerText = data.contactPhone;

            // Links
            if (data.resumeLink) {
                const dwnBtn = document.getElementById('resumeLink');
                if (dwnBtn) dwnBtn.href = data.resumeLink;
                const viewBtn = document.getElementById('resumeViewBtn');
                if (viewBtn) viewBtn.href = data.resumeLink;
            }
            if (data.socialGithub) document.getElementById('socialGithub').href = data.socialGithub;
            if (data.socialLinkedin) document.getElementById('socialLinkedin').href = data.socialLinkedin;
            if (data.socialTwitter) document.getElementById('socialTwitter').href = data.socialTwitter;
            if (data.socialInstagram) document.getElementById('socialInstagram').href = data.socialInstagram;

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
                    el.style.display = isVisible === false ? 'none' : 'inline-block';
                });
            }

            // Render Education
            if (data.education) {
                const edContainer = document.getElementById('educationContainer');
                edContainer.innerHTML = data.education.map(item => `
                    <div class="timeline-item glass-card reveal">
                        <div class="timeline-dot"></div>
                        <div class="timeline-date">${item.date}</div>
                        <h3>${item.title}</h3>
                        <p class="timeline-place">${item.place}</p>
                        <p>${item.desc}</p>
                    </div>
                `).join('');
            }

            // Render Certifications
            if (data.certifications) {
                const certContainer = document.getElementById('certificationsContainer');
                if (certContainer) {
                    certContainer.innerHTML = data.certifications.map(cert => `
                        <div class="project-card glass-card reveal">
                            ${cert.image ? 
                                `<div style="width: 100%; height: 200px; overflow: hidden; border-radius: 8px 8px 0 0;">
                                    <img src="${cert.image}" alt="Certificate" style="width: 100%; height: 100%; object-fit: cover;">
                                 </div>` : 
                                `<div class="project-img" style="height: 150px; font-size: 3rem;">
                                    <i class="fa-solid fa-certificate"></i>
                                 </div>`
                            }
                            <div class="project-content">
                                <h3 style="margin-bottom: 5px;">${cert.title}</h3>
                                <p style="color: #00d4ff; margin-bottom: 5px;"><strong>${cert.issuer}</strong></p>
                                <p style="margin-bottom: 15px;">${cert.date}</p>
                                ${cert.link ? `<a href="${cert.link}" target="_blank" class="btn btn-outline" style="padding: 5px 15px; font-size: 0.9rem;">View Certificate</a>` : ''}
                            </div>
                        </div>
                    `).join('');
                }
            }

            // Render Experience
            if (data.experience) {
                const expContainer = document.getElementById('experienceContainer');
                expContainer.innerHTML = data.experience.map(item => `
                    <div class="timeline-item glass-card reveal">
                        <div class="timeline-dot"></div>
                        <div class="timeline-date">${item.date}</div>
                        <h3>${item.title}</h3>
                        <p class="timeline-place">${item.place}</p>
                        <p>${item.desc}</p>
                    </div>
                `).join('');
            }

            // Render Skills
            if (data.skills) {
                const skillsContainer = document.getElementById('skillsContainer');
                skillsContainer.innerHTML = data.skills.map(cat => `
                    <div class="skill-category glass-card reveal">
                        <h3>${cat.category}</h3>
                        ${cat.items.map(skill => `
                            <div class="skill-bar-wrap">
                                <div class="skill-info">
                                    <span>${skill.name}</span>
                                    <span>${skill.percent}%</span>
                                </div>
                                <div class="skill-bar-bg"><div class="skill-bar-fill" data-width="${skill.percent}%"></div></div>
                            </div>
                        `).join('')}
                    </div>
                `).join('');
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
                    achContainer.innerHTML = data.achievements.map(ach => `
                        <div class="timeline-item glass-card reveal">
                            <div class="timeline-dot"></div>
                            <div class="timeline-date">${ach.date}</div>
                            <h3>${ach.title}</h3>
                            <p>${ach.desc}</p>
                        </div>
                    `).join('');
                }
            }
        }
    } catch (err) {
        console.error('Error fetching data:', err);
    }

    // 1. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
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

    // 2. Dynamic Scroll Reveal
    // Automatically add 'reveal' class to main elements to animate them on scroll
    const revealElements = document.querySelectorAll('.sec-label, .sec-title, .divider, .glass-card');
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Skill Bar Animation
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillOptions = {
        threshold: 0.5
    };

    const fillSkills = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, skillOptions);

    skillBars.forEach(bar => {
        fillSkills.observe(bar);
    });

    // Navbar background blur on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(8, 11, 18, 0.95)';
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.background = 'rgba(8, 11, 18, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });

    // Secret Admin Access: Triple click on hero image
    const adminTrigger = document.getElementById('adminTrigger');
    if (adminTrigger) {
        adminTrigger.style.cursor = 'pointer';
        let clickCount = 0;
        let clickTimeout;
        
        adminTrigger.addEventListener('click', () => {
            clickCount++;
            clearTimeout(clickTimeout);
            
            if (clickCount >= 3) {
                // If already logged in this session, skip password
                if (sessionStorage.getItem('isAdmin') === 'true') {
                    window.location.href = 'admin.html';
                } else {
                    // Fetch the latest password from data.json before checking
                    fetch('/api/data').then(res => res.json()).then(data => {
                        const latestPassword = data.adminPassword || 'admin123';
                        const password = prompt("Enter Admin Password:");
                        if (password === latestPassword) {
                            sessionStorage.setItem('isAdmin', 'true'); // Save session
                            window.location.href = 'admin.html';
                        } else if (password !== null) {
                            alert("Incorrect Password!");
                        }
                    }).catch(err => console.error("Error fetching password", err));
                }
                
                clickCount = 0;
            } else {
                clickTimeout = setTimeout(() => {
                    clickCount = 0;
                }, 800); // Reset if not clicked 3 times within 800ms
            }
        });
    }

});
