// Premium Features Init
document.addEventListener('DOMContentLoaded', () => {
    // 1. Boot Screen Logic
    const bootScreen = document.getElementById('boot-screen');
    if (bootScreen) {
        document.body.style.overflow = 'hidden';
        const percentSpan = document.getElementById('boot-percentage');
        
        if (percentSpan) {
            let currentPercent = 0;
            // Complete loading in approx 2 seconds
            const loadingInterval = setInterval(() => {
                currentPercent += Math.floor(Math.random() * 4) + 1; // Increment by 1-4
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
            }, 30);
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
            <div class="project-card glow-card" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="project-content" style="padding: 20px;">
                    <h3 style="margin-bottom: 10px;">${proj.title}</h3>
                    <p style="margin-bottom: 15px; font-size: 0.95rem; opacity: 0.9;">${proj.desc || proj.description || ''}</p>
                    <div class="project-tags" style="margin-bottom: 15px; display: flex; flex-wrap: wrap; gap: 8px;">
                        ${(proj.tags ? proj.tags.split(',') : []).map(tag => `<span class="skill-tag-unique project-tag-mini">${tag.trim()}</span>`).join('')}
                    </div>
                    <div style="display: flex; gap: 10px; margin-top: 15px;">
                        ${proj.link ? `<a href="${proj.link}" class="btn btn-outline" target="_blank" style="padding: 8px 15px; font-size: 0.9rem;">View Code</a>` : ''}
                        ${proj.liveLink ? `<a href="${proj.liveLink}" class="btn btn-primary" target="_blank" style="padding: 8px 15px; font-size: 0.9rem;"><i class="fa-solid fa-globe"></i> Live</a>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        projContainer.innerHTML = projectsHtml;

        // Mouse-Tracking Glow Effect
        const cards = projContainer.querySelectorAll('.glow-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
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
                                ${item.desc ? item.desc : ''}
                            </div>
                            <button class="exp-read-more" onclick="openHoloModal(${i}, '${duration}')">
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
                    skillsContainer.innerHTML = data.skills.map((cat, i) => {
                        // Assigning generic tech icons based on index
                        const icons = ['fa-laptop-code', 'fa-server', 'fa-database', 'fa-brain', 'fa-tools', 'fa-cloud'];
                        const iconClass = icons[i % icons.length];

                        return `
                        <div class="premium-skill-card glow-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <div class="skill-card-header">
                                <div class="skill-icon-wrapper">
                                    <i class="fa-solid ${iconClass}"></i>
                                </div>
                                <h3 class="skill-card-title">${cat.category}</h3>
                            </div>
                            <div class="skill-pill-container">
                            ${cat.items.map(skill => `
                                <span class="neon-pill">${skill.name}</span>
                            `).join('')}
                            </div>
                        </div>
                    `}).join('');

                    // Attach mouse-tracking glow effect
                    const skillCards = skillsContainer.querySelectorAll('.glow-card');
                    skillCards.forEach(card => {
                        card.addEventListener('mousemove', e => {
                            const rect = card.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            card.style.setProperty('--mouse-x', `${x}px`);
                            card.style.setProperty('--mouse-y', `${y}px`);
                        });
                    });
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
            
            // --- BUILD ORBITAL SKILLS MODAL ---
            if (data.skills) {
                const exploreBtn = document.getElementById('exploreSkillsBtn');
                const modal = document.getElementById('skills-orbital-modal');
                const closeBtn = document.getElementById('closeOrbitalModal');
                const orbitalContainer = document.getElementById('orbitalContainer');
                
                if (exploreBtn && modal && closeBtn && orbitalContainer) {
                    exploreBtn.addEventListener('click', () => {
                        modal.classList.remove('hidden');
                    });
                    
                    closeBtn.addEventListener('click', () => {
                        modal.classList.add('hidden');
                    });
                    
                    // Generate Orbital Graph
                    let allSkills = [];
                    data.skills.forEach(cat => {
                        cat.items.forEach(skill => {
                            if(skill.name) allSkills.push(skill.name);
                        });
                    });
                    
                    const rings = 3;
                    const ringRadii = [180, 270, 360];
                    const ringDurations = [25, 40, 55]; // seconds for full orbit
                    const skillsPerRing = Math.ceil(allSkills.length / rings);
                    
                    for (let i = 0; i < rings; i++) {
                        const radius = ringRadii[i];
                        const duration = ringDurations[i];
                        const skillsInThisRing = allSkills.slice(i * skillsPerRing, (i + 1) * skillsPerRing);
                        const count = skillsInThisRing.length;
                        if (count === 0) continue;
                        
                        const ringEl = document.createElement('div');
                        ringEl.className = 'skill-orbit-ring';
                        ringEl.style.width = `${radius * 2}px`;
                        ringEl.style.height = `${radius * 2}px`;
                        ringEl.style.animationDuration = `${duration}s`;
                        
                        skillsInThisRing.forEach((skillName, index) => {
                            const angle = (index / count) * 360;
                            const radian = angle * (Math.PI / 180);
                            const x = Math.cos(radian) * radius;
                            const y = Math.sin(radian) * radius;
                            
                            const nodeWrapper = document.createElement('div');
                            nodeWrapper.className = 'skill-node-wrapper';
                            nodeWrapper.style.transform = `translate(${x}px, ${y}px)`;
                            
                            const node = document.createElement('div');
                            node.className = 'skill-node';
                            node.textContent = skillName;
                            // Counter-rotation so text is always upright
                            node.style.animation = `counterSpin ${duration}s linear infinite`;
                            
                            // Laser connection line (points back to center)
                            const line = document.createElement('div');
                            line.className = 'skill-connection-line';
                            const angleBack = angle + 180;
                            line.style.transform = `rotate(${angleBack}deg)`;
                            line.style.width = `${radius - 50}px`; // Connect from node to the 100px core edge
                            
                            // Pause animation and glow line on hover
                            node.addEventListener('mouseenter', () => {
                                ringEl.style.animationPlayState = 'paused';
                                node.style.animationPlayState = 'paused';
                                line.style.opacity = '1';
                            });
                            node.addEventListener('mouseleave', () => {
                                ringEl.style.animationPlayState = 'running';
                                node.style.animationPlayState = 'running';
                                line.style.opacity = '0';
                            });
                            
                            nodeWrapper.appendChild(node);
                            nodeWrapper.appendChild(line);
                            ringEl.appendChild(nodeWrapper);
                        });
                        
                        orbitalContainer.appendChild(ringEl);
                    }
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

// --- HOLOGRAPHIC EXPERIENCE MODAL LOGIC ---
window.openHoloModal = function(index, duration) {
    const modal = document.getElementById('exp-hologram-modal');
    if(!modal || !window.experienceData) return;
    
    const exp = window.experienceData[index];
    
    // Set Header Data
    document.getElementById('holoExpTitle').textContent = exp.title;
    document.getElementById('holoExpCompany').textContent = exp.place;
    document.getElementById('holoExpMeta').innerHTML = `
        <span><i class="fa-regular fa-calendar"></i> ${exp.date}</span>
        <span><i class="fa-solid fa-bullseye"></i> ${duration}</span>
    `;
    
    // Reset Decryption State
    const decryptingDiv = document.getElementById('holoDecrypting');
    const dataDiv = document.getElementById('holoExpData');
    decryptingDiv.style.display = 'block';
    dataDiv.classList.add('hidden');
    dataDiv.innerHTML = '';
    
    modal.classList.remove('hidden');
    
    // Auto-parse description
    setTimeout(() => {
        decryptingDiv.style.display = 'none';
        
        let overviewHTML = '';
        let highlightsHTML = '';
        
        if(exp.desc) {
            // Split by lines
            const lines = exp.desc.split('\n').filter(line => line.trim() !== '');
            let bulletLines = [];
            let paraLines = [];
            
            lines.forEach(line => {
                if(line.trim().startsWith('-') || line.trim().startsWith('*')) {
                    bulletLines.push(line.replace(/^[-*]/, '').trim());
                } else {
                    paraLines.push(line);
                }
            });
            
            if(paraLines.length > 0) {
                overviewHTML = `
                    <div class="holo-section-title">Overview</div>
                    <p>${paraLines.join('<br><br>')}</p>
                `;
            }
            
            if(bulletLines.length > 0) {
                highlightsHTML = `
                    <div class="holo-section-title">Key Highlights</div>
                    <ul class="holo-bullet-list">
                        ${bulletLines.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                `;
            }
            
            // Fallback if no bullets were found
            if(!overviewHTML && !highlightsHTML) {
                overviewHTML = `<p>${exp.desc.replace(/\n/g, '<br>')}</p>`;
            }
        }
        
        dataDiv.innerHTML = overviewHTML + highlightsHTML;
        dataDiv.classList.remove('hidden');
        
    }, 1000); // 1 second decryption delay
};

document.getElementById('closeExpModal')?.addEventListener('click', () => {
    document.getElementById('exp-hologram-modal').classList.add('hidden');
});
