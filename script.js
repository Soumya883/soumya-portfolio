// JavaScript Controller for Soumya Ranjan Behura Portfolio Website

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. THEME SWITCHER (DARK / LIGHT MODE)
       ========================================== */
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const darkIcon = themeToggleBtn.querySelector('.theme-icon-dark');
    const lightIcon = themeToggleBtn.querySelector('.theme-icon-light');

    // Retrieve saved theme preference, or fall back to system dark-mode preference
    const getSavedTheme = () => {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    };

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        
        if (theme === 'light') {
            darkIcon.classList.add('d-none');
            lightIcon.classList.remove('d-none');
        } else {
            darkIcon.classList.remove('d-none');
            lightIcon.classList.add('d-none');
        }
    };

    // Initialize Theme
    applyTheme(getSavedTheme());

    // Click handler for toggle button
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
    });

    /* ==========================================
       2. ANIMATED CANVAS CODER BACKGROUND (MATRIX CODE RAIN)
       ========================================== */
    const canvas = document.getElementById('canvas-coder-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        // Resize handler
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            columns = Math.floor(width / fontSize);
            drops = [];
            for (let x = 0; x < columns; x++) {
                drops[x] = Math.random() * -100;
            }
        });

        // Code fragments, hex characters, and syntax operators
        const chars = '01{}[]()=>;?+-*/&|!<>constletfunctionclassimportpublicvoidreturn'.split('');
        const fontSize = 14;
        let columns = Math.floor(width / fontSize);

        // Falling drops tracker
        let drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = Math.random() * -100;
        }

        const drawMatrix = () => {
            const isDark = htmlElement.getAttribute('data-bs-theme') === 'dark';
            
            // Semi-transparent background to paint trails
            ctx.fillStyle = isDark ? 'rgba(7, 7, 8, 0.08)' : 'rgba(253, 253, 253, 0.08)';
            ctx.fillRect(0, 0, width, height);

            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                
                // Color mapping: Orange and Light-Orange alternating shades
                if (isDark) {
                    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 74, 17, 0.16)' : 'rgba(255, 127, 34, 0.16)';
                } else {
                    ctx.fillStyle = i % 2 === 0 ? 'rgba(230, 63, 12, 0.08)' : 'rgba(230, 108, 25, 0.08)';
                }

                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                // Reset drop to top randomly
                if (drops[i] * fontSize > height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                
                // Falling speed rate
                drops[i] += 0.8;
            }
        };

        // Render at ~30 FPS
        setInterval(drawMatrix, 33);
    }

    /* ==========================================
       2. TYPED.JS CONFIGURATION
       ========================================== */
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Full Stack Developer',
                'MERN Stack Enthusiast',
                'Java Stack Specialist',
                'Clean Code Developer'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true
        });
    }

    /* ==========================================
       3. NAV BAR & SCROLL EVENTS
       ========================================== */
    const navbar = document.getElementById('navbar-main');
    const backToTopBtn = document.getElementById('btn-back-to-top');

    window.addEventListener('scroll', () => {
        // Sticky Glassmorphism Header
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top visibility
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    // Back to top scroll execution
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Close mobile nav menu on click of a link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.btn-theme-toggle)');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, { toggle: false });
    
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (menuToggle.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });

    /* ==========================================
       4. ANIMATE ON SCROLL (AOS) INITIALIZATION
       ========================================== */
    AOS.init({
        duration: 800,
        easing: 'ease-out-back',
        once: true,
        mirror: false
    });

    /* ==========================================
       5. PORTFOLIO FILTER MECHANISM
       ========================================== */
    const filterButtons = document.querySelectorAll('.project-filters .btn-filter');
    const projectCards = document.querySelectorAll('.project-item-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            // Remove active status from sibling buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('filtered-out');
                    // Retain sizing / spacing
                    setTimeout(() => {
                        card.style.display = 'block';
                    }, 50);
                } else {
                    card.classList.add('filtered-out');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });

            // Re-evaluate scroll animations position offsets
            setTimeout(() => {
                AOS.refresh();
            }, 350);
        });
    });

    /* ==========================================
       6. INTERACTIVE COUNT UP COUNTERS
       ========================================== */
    const countTargetProjects = 5; // Total projects in resume list & other creations
    const countTargetExp = 2;      // Intern + Junior Developer total years
    
    const countProjEl = document.getElementById('count-projects');
    const countExpEl = document.getElementById('count-exp');
    
    let statsAnimated = false;

    const animateCounters = () => {
        let projCounter = 0;
        let expCounter = 0;

        // Animate Projects Built
        const projTimer = setInterval(() => {
            projCounter++;
            countProjEl.innerText = projCounter + "+";
            if (projCounter >= countTargetProjects) {
                clearInterval(projTimer);
            }
        }, 150);

        // Animate Years of Experience
        const expTimer = setInterval(() => {
            expCounter++;
            countExpEl.innerText = expCounter + "+";
            if (expCounter >= countTargetExp) {
                clearInterval(expTimer);
            }
        }, 300);
    };

    // Intersection Observer to run numbers once user scrolls to the about section
    const observerOptions = {
        threshold: 0.3
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateCounters();
                statsAnimated = true;
                
                // Animate progress bars in skills too
                const progressBars = document.querySelectorAll('.progress-bar-inner');
                progressBars.forEach((bar) => {
                    bar.classList.add('animate');
                });
            }
        });
    }, observerOptions);

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }

    /* ==========================================
       7. CONTACT FORM VALIDATION & TOAST NOTIFICATION
       ========================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const contactToast = document.getElementById('contact-toast');
    const bootstrapToast = new bootstrap.Toast(contactToast);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Custom validations check
        if (!contactForm.checkValidity()) {
            e.stopPropagation();
            contactForm.classList.add('was-validated');
            return;
        }

        // Simulating submission response
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show spinner / loading status
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...`;

        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            
            // Show toast notification
            bootstrapToast.show();
            
            // Reset form details
            contactForm.reset();
            contactForm.classList.remove('was-validated');
        }, 1500);
    });

    /* ==========================================
       8. MOCK CV DOWNLOAD INTERACTION
       ========================================== */
    const cvDownloadBtn = document.getElementById('cv-download-btn');
    if (cvDownloadBtn) {
        cvDownloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Resume/CV download initiated! (In production, this link points to Soumya_Ranjan_Behura_Resume.pdf)');
        });
    }

    /* ==========================================
       9. MOVABLE DRAGGABLE AVATAR INTERACTIVE SPRING ACTION
       ========================================== */
    const avatar = document.getElementById('draggable-avatar');
    if (avatar) {
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let currentX = 0;
        let currentY = 0;
        let springTimeout;

        const startDrag = (clientX, clientY) => {
            isDragging = true;
            avatar.classList.add('dragging');
            avatar.style.transition = 'none';
            
            // Cancel any active spring back timeout
            clearTimeout(springTimeout);
            
            startX = clientX - currentX;
            startY = clientY - currentY;
        };

        const drag = (clientX, clientY) => {
            if (!isDragging) return;
            
            currentX = clientX - startX;
            currentY = clientY - startY;
            
            // Apply 3D tilt offset depending on drag displacement
            const maxTilt = 15;
            const maxDragDistance = 150;
            const tiltY = Math.max(-maxTilt, Math.min(maxTilt, (currentX / maxDragDistance) * maxTilt));
            const tiltX = Math.max(-maxTilt, Math.min(maxTilt, -(currentY / maxDragDistance) * maxTilt));
            
            avatar.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        };

        const endDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            
            avatar.classList.remove('dragging');
            
            // Elastic spring back animation
            avatar.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.5)';
            avatar.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
            
            currentX = 0;
            currentY = 0;

            // Restore defaults when spring ends
            springTimeout = setTimeout(() => {
                avatar.style.transition = '';
                avatar.style.transform = '';
            }, 800);
        };

        // Mouse listeners
        avatar.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return; // Only left click
            startDrag(e.clientX, e.clientY);
            e.preventDefault();
        });

        window.addEventListener('mousemove', (e) => {
            drag(e.clientX, e.clientY);
        });

        window.addEventListener('mouseup', () => {
            endDrag();
        });

        // Touch listeners (mobile devices)
        avatar.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                startDrag(touch.clientX, touch.clientY);
            }
        }, { passive: false });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                drag(touch.clientX, touch.clientY);
                if (e.cancelable) e.preventDefault();
            }
        }, { passive: false });

        window.addEventListener('touchend', () => {
            endDrag();
        });

        window.addEventListener('touchcancel', () => {
            endDrag();
        });
    }
});
