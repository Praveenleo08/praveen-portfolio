document.addEventListener("DOMContentLoaded", () => {

    // Mobile Menu Toggle Logic
    const mobileToggle = document.getElementById('mobile-toggle');
    const closeMenu = document.getElementById('close-menu');
    const navWrapper = document.getElementById('nav-wrapper');
    const mobileNavLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && closeMenu && navWrapper) {
        mobileToggle.addEventListener('click', (e) => {
            // Toggle the menu-open class
            const isOpen = navWrapper.classList.toggle('menu-open');
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
            e.stopPropagation(); // Prevent this click from bubbling to the document
        });

        // Close menu when clicking outside of the nav-wrapper
        document.addEventListener('click', (e) => {
            if (navWrapper.classList.contains('menu-open')) {
                if (!navWrapper.contains(e.target) && !mobileToggle.contains(e.target)) {
                    navWrapper.classList.remove('menu-open');
                    document.body.style.overflow = 'auto';
                }
            }
        });

        closeMenu.addEventListener('click', () => {
            navWrapper.classList.remove('menu-open');
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        });

        // Close menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                navWrapper.classList.remove('menu-open');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 1. Page Transition on Load
    const transitionOverlay = document.querySelector('.page-transition');
    if (transitionOverlay) {
        setTimeout(() => {
            transitionOverlay.classList.add('loaded');
        }, 300);
    }

    // 2. Scroll Progress Indicator
    const scrollIndicator = document.getElementById("scrollIndicator");
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;

        if (scrollIndicator) {
            scrollIndicator.style.width = scrolled + "%";
        }

        // Back to top button visibility
        if (scrollTop > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 3. Smooth Scrolling for Nav Links
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('header, section, footer');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // offset to trigger somewhat early
            if (pageYOffset >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Intersection Observers for Scroll Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up, .slide-from-left, .slide-from-right');
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 4b. Timeline Line Scroll Fill
    const timelineFill = document.getElementById('timeline-fill');
    const timelineContainer = document.querySelector('.timeline-container');

    if (timelineFill && timelineContainer) {
        window.addEventListener('scroll', () => {
            const containerRect = timelineContainer.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // Start filling when the top of the container hits the middle of viewport
            const startReveal = viewportHeight / 2;

            if (containerRect.top < startReveal) {
                let fillPercentage = ((startReveal - containerRect.top) / containerRect.height) * 100;
                fillPercentage = Math.max(0, Math.min(100, fillPercentage));
                timelineFill.style.height = fillPercentage + '%';
            } else {
                timelineFill.style.height = '0%';
            }
        });
    }

    // 5. Projects Tab Switching Logic (Animated)
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    let isAnimatingTab = false;

    tabLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (isAnimatingTab || this.classList.contains('active')) return;
            isAnimatingTab = true;

            // Update Tab UI immediately
            tabLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');

            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            // Find currently active content and fade it out
            const currentActive = document.querySelector('.tab-content.active');

            if (currentActive) {
                // Apply a fade-out class (defined in CSS now)
                currentActive.classList.add('fade-out');

                // Wait for fade out to complete (0.4s)
                setTimeout(() => {
                    currentActive.classList.remove('active', 'fade-out');

                    // Now activate the new target so it slides in
                    if (targetContent) {
                        targetContent.classList.add('active');
                    }
                    isAnimatingTab = false;
                }, 400); // 400ms transition time
            } else {
                // Fallback if no active state
                if (targetContent) targetContent.classList.add('active');
                isAnimatingTab = false;
            }
        });
    });

    // Make skills cards navigate and switch project tabs
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('click', function (e) {
            // Prevent default jump, we want a smooth transit
            e.preventDefault();
            const targetTabId = this.getAttribute('data-tab');

            // Scroll to projects section smoothly
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: "smooth" });
            }

            // Click the corresponding tab logically
            const targetTabLink = document.querySelector(`.tab-link[data-target="${targetTabId}"]`);
            if (targetTabLink) {
                targetTabLink.click();
            }
        });
    });

    // 6. 3D Tilt Effect on Cards (Skills)
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation amounts - adjust divider for intensity
            const rotateX = ((y - centerY) / 8) * -1;
            const rotateY = ((x - centerX) / 8);

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        });
    });

    // 7. Ripple Effect Button Animations
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;

            const ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple-circle');

            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 600); // 600ms corresponds to animation length
        });
    });

    // 8. Form Submission Prevent Default
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thanks for subscribing!");
            form.reset();
        });
    }

    // 9. Animated Skill Tag Rotator (Typing Animation)
    const skillRotatorBox = document.querySelector('.skill-rotator');
    if (skillRotatorBox) {
        const skills = [
            "Unity Developer",
            "Gameplay Systems Builder",
            "AI Explorer",
            "UI Enthusiast",
            "Web Developer"
        ];

        skillRotatorBox.innerHTML = '<span class="typing-text"></span><span class="typing-cursor">|</span>';
        const typingText = skillRotatorBox.querySelector('.typing-text');

        let skillIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentSkill = skills[skillIndex];

            if (isDeleting) {
                typingText.textContent = currentSkill.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentSkill.substring(0, charIndex + 1);
                charIndex++;
            }

            let typingSpeed = isDeleting ? 40 : 80;

            // If word is completely typed
            if (!isDeleting && charIndex === currentSkill.length) {
                typingSpeed = 2000; // Pause at end of word
                isDeleting = true;
            }
            // If word is completely deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                skillIndex = (skillIndex + 1) % skills.length;
                typingSpeed = 500; // Pause before typing next word
            }

            setTimeout(type, typingSpeed);
        }

        setTimeout(type, 1000);
    }

});
