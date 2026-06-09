// Premium Features Init
document.addEventListener('DOMContentLoaded', () => {
    // 1. Boot Screen Logic
    const bootScreen = document.getElementById('boot-screen');
    if (bootScreen) {
        document.body.style.overflow = 'hidden';
        const lines = [
            "Initializing core modules...",
            "Connecting to Cybernet...",
            "Access Granted. Welcome Dhananjay."
        ];
        
        function typeLine(lineText, elementId, callback) {
            const el = document.getElementById(elementId);
            if(!el) return callback();
            let charIndex = 0;
            const typingInterval = setInterval(() => {
                el.innerHTML += lineText.charAt(charIndex);
                charIndex++;
                if(charIndex >= lineText.length) {
                    clearInterval(typingInterval);
                    setTimeout(callback, 300);
                }
            }, 30);
        }

        setTimeout(() => {
            typeLine(lines[0], 'bootLine1', () => {
                typeLine(lines[1], 'bootLine2', () => {
                    typeLine(lines[2], 'bootLine3', () => {
                        setTimeout(() => {
                            bootScreen.style.opacity = '0';
                            bootScreen.style.visibility = 'hidden';
                            document.body.style.overflow = '';
                            setTimeout(() => bootScreen.remove(), 500);
                        }, 600);
                    });
                });
            });
        }, 300);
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
        const projectsHtml = currentProjects.map((proj, index) => {
            const titleSafe = (proj.title || 'project').replace(/[^a-zA-Z0-9]/g, '');
            return `
            <div class="ide-window" data-aos="fade-up" data-aos-delay="${index * 100}" data-title="${titleSafe}">
                <div class="ide-header">
                    <div class="ide-dots">
                        <div class="ide-dot red"></div>
                        <div class="ide-dot yellow"></div>
                        <div class="ide-dot green"></div>
                    </div>
                    <div class="ide-title">${titleSafe.toLowerCase()}.js - VS Code</div>
                </div>
                <div class="ide-body">
                    <div class="ide-lines">
                        1<br>2<br>3<br>4<br>5<br>6
                    </div>
                    <div class="ide-content-area">
                        <div class="ide-code-typing" id="ide-code-${index}">
<span class="ide-keyword">import</span> { <span class="ide-class">Project</span> } <span class="ide-keyword">from</span> <span class="ide-string">'./portfolio'</span>;

<span class="ide-keyword">const</span> app = <span class="ide-keyword">new</span> <span class="ide-class">Project</span>(<span class="ide-string">"${proj.title}"</span>);
<span id="ide-comment-${index}" style="color:#5a5a5a">// Hover to compile and run...</span><span class="cursor-blink"></span>
                        </div>
                        <div class="ide-actual-content" id="ide-actual-${index}">
                            <h3 style="margin-bottom: 10px; color: #00d4ff;">${proj.title}</h3>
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
                </div>
            </div>
        `}).join('');
        projContainer.innerHTML = projectsHtml;

        // Attach hover/click listeners to the newly rendered IDE windows
        const ideWindows = projContainer.querySelectorAll('.ide-window');
        ideWindows.forEach((win, index) => {
            let compiled = false;
            const handleCompile = () => {
                if (compiled) return;
                compiled = true;
                const codeDiv = document.getElementById(`ide-code-${index}`);
                const actualDiv = document.getElementById(`ide-actual-${index}`);
                const commentSpan = document.getElementById(`ide-comment-${index}`);
                
                if(commentSpan) commentSpan.style.display = 'none';
                
                const runCode = `\napp.<span class="ide-function">compile</span>();\n<span style="color:#27c93f">> Build Successful!</span>`;
                
                codeDiv.innerHTML += `<span id="ide-compiling-${index}" style="color:#e5c07b">Compiling dependencies...</span>`;
                
                setTimeout(() => {
                    const compilingSpan = document.getElementById(`ide-compiling-${index}`);
                    if(compilingSpan) compilingSpan.style.display = 'none';
                    codeDiv.innerHTML += runCode;
                    
                    setTimeout(() => {
                        codeDiv.style.opacity = '0';
                        setTimeout(() => {
                            codeDiv.style.display = 'none';
                            actualDiv.classList.add('visible');
                        }, 500);
                    }, 800);
                }, 600);
            };

            win.addEventListener('mouseenter', handleCompile);
            win.addEventListener('click', handleCompile); // For mobile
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
                const skillsContainer = document.getElementById('skillsContainer');
                let allSkillNames = [];
                if(skillsContainer) {
                    skillsContainer.innerHTML = data.skills.map((cat, i) => {
                        cat.items.forEach(skill => {
                            if(skill.name) allSkillNames.push(skill.name);
                        });
                        return `
                        <div class="skill-category glass-card" data-aos="fade-up" data-aos-delay="${i * 100}">
                            <h3 style="margin-bottom: 20px; color: #00d4ff; border-bottom: 1px solid rgba(0,212,255,0.2); padding-bottom: 10px;">${cat.category}</h3>
                            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                            ${cat.items.map(skill => `
                                <span class="skill-tag-unique">${skill.name}</span>
                            `).join('')}
                            </div>
                        </div>
                    `}).join('');
                }

                // Initialize 3D Skill Sphere
                if (typeof TagCloud !== 'undefined' && allSkillNames.length > 0) {
                    const container = '#skill-sphere';
                    document.querySelector(container).innerHTML = ''; // clear if re-rendering
                    TagCloud(container, allSkillNames, {
                        radius: window.innerWidth < 600 ? 120 : 180,
                        maxSpeed: 'fast',
                        initSpeed: 'normal',
                        direction: 135,
                        keep: true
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
