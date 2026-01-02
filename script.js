document.addEventListener('DOMContentLoaded', function () {
    // Navigation functionality
    const hamburger = document.querySelector('.hamburger');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const closeBtn = document.querySelector('.close-btn');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            overlay?.classList.add('active');
            hamburger.classList.add('active');
        });
    }

    closeBtn?.addEventListener('click', closeMobileMenu);
    overlay?.addEventListener('click', (e) => {
        if (e.target === overlay) closeMobileMenu();
    });

    function closeMobileMenu() {
        overlay?.classList.remove('active');
        hamburger?.classList.remove('active');
    }

    document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#') || href.startsWith('http')) {
                e.preventDefault();
                if (href.startsWith('#')) {
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            }
            closeMobileMenu();
        });
    });


    // Navbar background change on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.background = window.scrollY > 50 ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.7)';
        }
    });

    // Typing animation effect
    const typingDemo = document.querySelector('.typing-demo');
    const cursor = document.querySelector('.cursor');
    const phrases = ['Engineer.', 'CSE Student.', 'Web Developer.', 'Problem Solver.', 'DSA Enthusiast.'];

    let i = 0, j = 0, isDeleting = false;

    function type() {
        const phrase = phrases[i];

        if (isDeleting) {
            typingDemo.textContent = phrase.slice(0, j - 1);
            j--;
        } else {
            typingDemo.textContent = phrase.slice(0, j + 1);
            j++;
        }

        let speed = isDeleting ? 50 : 100;

        if (!isDeleting && j === phrase.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && j === 0) {
            isDeleting = false;
            i = (i + 1) % phrases.length;
            speed = 800;
        }

        setTimeout(type, speed);
    }

    type();

    // Mobile skill card flip functionality
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                this.classList.toggle('active');
                setTimeout(() => {
                    this.classList.remove('active');
                }, 2000);
            }
        });
    });

    // Projects Carousel Functionality with Infinite Loop
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const track = document.querySelector('.projects-track');
    const cards = document.querySelectorAll('.project-card');
    const dots = document.querySelectorAll('.dot');

    let currentIndex = 0;
    let autoScrollInterval;
    let cardWidth = 0;
    const gap = 32;
    const totalCards = cards.length;
    let isTransitioning = false;

    function calculateCardWidth() {
        if (!track || cards.length === 0) return 0;

        const trackWidth = track.offsetWidth;

        if (window.innerWidth >= 1024) {
            // Desktop: 3 cards visible, return 1 card width
            return (trackWidth - gap * 2) / 3;
        } else if (window.innerWidth >= 768) {
            // Tablet: 2 cards visible
            return (trackWidth - gap) / 2;
        } else {
            // Mobile: 1 card
            return trackWidth;
        }
    }

    function updateCarouselPosition() {
        cardWidth = calculateCardWidth();
        const offset = -(currentIndex * (cardWidth + gap));
        if (track) track.style.transform = `translateX(${offset}px)`;
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            if (index === currentIndex % totalCards) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function moveNext() {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex = (currentIndex + 1) % totalCards;  // +1 card
        updateCarouselPosition();
        setTimeout(() => { isTransitioning = false; }, 800);
    }

    function movePrev() {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;  // -1 card
        updateCarouselPosition();
        setTimeout(() => { isTransitioning = false; }, 800);
    }

    function autoScroll() {
        moveNext();  // Auto-scroll 1 card
    }

    // Auto-scroll setup
    function startAutoScroll() {
        autoScrollInterval = setInterval(autoScroll, 5000);
    }

    function resetAutoScroll() {
        clearInterval(autoScrollInterval);
        startAutoScroll();
    }

    // Event listeners
    nextBtn?.addEventListener('click', () => {
        moveNext();
        resetAutoScroll();
    });

    prevBtn?.addEventListener('click', () => {
        movePrev();
        resetAutoScroll();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (isTransitioning) return;
            isTransitioning = true;
            currentIndex = index;
            updateCarouselPosition();
            resetAutoScroll();
            setTimeout(() => { isTransitioning = false; }, 800);
        });
    });

    track?.addEventListener('mouseenter', () => {
        clearInterval(autoScrollInterval);
    });

    track?.addEventListener('mouseleave', () => {
        startAutoScroll();
    });

    window.addEventListener('resize', () => {
        updateCarouselPosition();
    });

    window.addEventListener('load', () => {
        updateCarouselPosition();
        startAutoScroll();
    });

    updateCarouselPosition();
    startAutoScroll();

    // Timeline progress animation on scroll
    function updateTimelineProgress() {
        const timeline = document.querySelector('.timeline');
        const progressBar = document.querySelector('.timeline-progress');

        if (timeline && progressBar) {
            const timelineRect = timeline.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            let progress = 0;

            if (timelineRect.top < viewportHeight) {
                const visibleHeight = viewportHeight - timelineRect.top;
                const totalHeight = timeline.offsetHeight;
                progress = (visibleHeight / totalHeight) * 100;
            }

            if (timelineRect.top <= viewportHeight && timelineRect.bottom >= 0) {
                progressBar.style.height = Math.min(progress, 100) + '%';
            }
        }
    }

    window.addEventListener('scroll', updateTimelineProgress);
    updateTimelineProgress();

    // Contact Form Handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#FF5454';
                } else {
                    input.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                }
            });

            if (isValid) {
                const btn = this.querySelector('.btn-send');
                const originalText = btn.textContent;
                btn.textContent = '✓ Message Sent!';
                btn.style.background = 'linear-gradient(135deg, #00D4FF, #00A89E)';

                setTimeout(() => {
                    this.reset();
                    btn.textContent = originalText;
                    btn.style.background = 'linear-gradient(135deg, #A78BFA, #00D4FF)';
                    inputs.forEach(input => {
                        input.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                    });
                }, 2000);
            }
        });
    }

    // Intersection Observer for section animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.about-section, .skills-section, .projects-section, .education-section, .contact-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });

    // Custom Cursor Effect
    const cursorSphere = document.querySelector('.cursor-sphere');
    const cursorGlow = document.querySelector('.cursor-glow');

    let mouseX = 0;
    let mouseY = 0;
    let sphereX = 0;
    let sphereY = 0;
    let glowX = 0;
    let glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Smooth follow effect for sphere
        sphereX += (mouseX - sphereX) * 0.2;
        sphereY += (mouseY - sphereY) * 0.2;

        // Faster follow for glow
        glowX += (mouseX - glowX) * 0.4;
        glowY += (mouseY - glowY) * 0.4;

        if (cursorSphere) {
            cursorSphere.style.left = sphereX + 'px';
            cursorSphere.style.top = sphereY + 'px';
        }

        if (cursorGlow) {
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
        }

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.addEventListener('mousedown', () => {
        if (cursorSphere) {
            cursorSphere.style.transform = `translate(-50%, -50%) scale(0.8)`;
        }
    });

    document.addEventListener('mouseup', () => {
        if (cursorSphere) {
            cursorSphere.style.transform = `translate(-50%, -50%) scale(1)`;
        }
    });

    document.addEventListener('mouseleave', () => {
        if (cursorSphere) cursorSphere.style.opacity = '0';
        if (cursorGlow) cursorGlow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        if (cursorSphere) cursorSphere.style.opacity = '1';
        if (cursorGlow) cursorGlow.style.opacity = '1';
    });

});
