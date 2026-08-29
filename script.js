// Portfolio Landing Page - Interactive Effects

document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    initializeInteractions();
    initializeNavigation();
    initializeEcotruckOpisModal();
    observeSections();
});

// Initialize entrance animations
function initializeAnimations() {
    const header = document.querySelector('.header');
    const heroImage = document.querySelector('.hero-image');
    const portfolioTitle = document.querySelector('.portfolio-title');

    if (header) {
        header.style.animation = 'fadeIn 0.6s ease-out';
    }

    if (heroImage) {
        heroImage.style.animation = 'fadeInScale 0.8s ease-out';
    }

    if (portfolioTitle) {
        portfolioTitle.style.animation = 'slideUpFade 1s ease-out 0.2s both';
    }
}

// Observe sections for scroll animations
function observeSections() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe about section elements
    document.querySelectorAll('.about-section').forEach((el) => {
        observer.observe(el);
    });
}

// Interactive hover and mouse tracking
function initializeInteractions() {
    const heroImage = document.querySelector('.hero-image');
    const heroPortrait = document.querySelector('.hero-portrait');
    const glowEffect = document.querySelector('.glow-effect');
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.matchMedia('(max-width: 768px)').matches;

    if (!glowEffect || !heroImage || !heroPortrait || isReducedMotion || isMobileViewport) {
        return;
    }

    const applyParallax = (x, y) => {
        if (heroPortrait) {
            heroPortrait.style.transform = `translate(${x * 3}px, ${y * 3}px)`;
        }
    };

    const resetParallax = () => {
        if (heroPortrait) {
            heroPortrait.style.transform = 'translate(0, 0)';
        }
    };

    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        applyParallax(mouseX, mouseY);
    });

    document.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        if (!touch) {
            return;
        }

        const mouseX = (touch.clientX / window.innerWidth - 0.5) * 2;
        const mouseY = (touch.clientY / window.innerHeight - 0.5) * 2;
        applyParallax(mouseX, mouseY);
    });

    window.addEventListener('mouseleave', resetParallax);
    document.addEventListener('touchend', resetParallax);
    document.documentElement.style.scrollBehavior = 'smooth';
}

function initializeNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.site-nav');
    const overlay = document.querySelector('.nav-overlay');

    if (!toggle || !nav) {
        return;
    }

    const closeMenu = () => {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-open');
        overlay?.classList.remove('is-open');
        overlay?.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Otwórz menu');
        document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
        nav.classList.add('is-open');
        toggle.classList.add('is-open');
        overlay?.classList.add('is-open');
        overlay?.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Zamknij menu');
        document.body.classList.add('menu-open');
    };

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay?.addEventListener('click', closeMenu);

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}

function initializeEcotruckOpisModal() {
    const trigger = document.querySelector('.ecotruck-opis-trigger');
    const modal = document.querySelector('#film-animowany-opis-modal');

    if (!trigger || !modal) {
        console.warn('Film animowany modal or trigger not found');
        return;
    }

    const closeButton = modal.querySelector('[data-ecotruck-opis-close]');
    const overlay = modal.querySelector('.ecotruck-opis-overlay');

    // Open modal
    const openModal = (e) => {
        e.preventDefault();
        e.stopPropagation();
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    // Close modal
    const closeModal = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        trigger.focus();
    };

    // Event listeners
    trigger.addEventListener('click', openModal);

    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    if (overlay) {
        overlay.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
}

// Page visibility - reduce animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    const glowEffect = document.querySelector('.glow-effect');

    if (document.hidden) {
        glowEffect.style.animation = 'none';
    } else {
        glowEffect.style.animation = 'glowPulse 4s ease-in-out infinite';
    }
});

// Add fade-in animation keyframes dynamically if not in CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes slideUpFade {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    @keyframes glowPulse {
        0%, 100% {
            opacity: 0.6;
            transform: scale(1);
        }
        50% {
            opacity: 0.8;
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(style);

// Optional: Add smooth interaction feedback
const headerElements = document.querySelectorAll('.name, .title');
headerElements.forEach((element) => {
    element.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.3s ease';
        this.style.letterSpacing = '4px';
    });

    element.addEventListener('mouseleave', function () {
        this.style.letterSpacing = '2px';
    });
});
