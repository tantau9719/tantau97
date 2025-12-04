
// Create Galaxy with Smaller Giant Stars and Enhanced Orbiting Systems
function createEnhancedGalaxy() {
    const container = document.getElementById('galaxyBackground');

    // Create two smaller giant stars
    createGiantStar(container, 'giant-star-1', 20, 25);
    createGiantStar(container, 'giant-star-2', 75, 65);

    // Create enhanced orbiting systems for each giant star with more particles
    createEnhancedOrbitingSystem(container, 'system-1', 20, 25);
    createEnhancedOrbitingSystem(container, 'system-2', 75, 65);

    // Create background stars
    createBackgroundStars(container);
}

function createGiantStar(container, className, left, top) {
    const star = document.createElement('div');
    star.classList.add('giant-star', className);
    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    container.appendChild(star);
}

function createEnhancedOrbitingSystem(container, systemClass, left, top) {
    const system = document.createElement('div');
    system.classList.add('star-system', systemClass);
    system.style.left = `${left}%`;
    system.style.top = `${top}%`;

    // Create 8 orbiting particles with different elliptical orbits and particle types
    const orbitConfigs = [
        { animation: 'ellipticalOrbit1', duration: 15, particleClass: 'particle-tiny' },
        { animation: 'ellipticalOrbit2', duration: 20, particleClass: 'particle-small' },
        { animation: 'ellipticalOrbit3', duration: 25, particleClass: 'particle-medium' },
        { animation: 'ellipticalOrbit4', duration: 18, particleClass: 'particle-accent' },
        { animation: 'ellipticalOrbit5', duration: 22, particleClass: 'particle-large' },
        { animation: 'ellipticalOrbit6', duration: 28, particleClass: 'particle-small' },
        { animation: 'ellipticalOrbit7', duration: 16, particleClass: 'particle-medium' },
        { animation: 'ellipticalOrbit8', duration: 24, particleClass: 'particle-tiny' }
    ];

    orbitConfigs.forEach((config, index) => {
        const particle = document.createElement('div');
        particle.classList.add('orbiting-particle', config.particleClass);
        particle.style.animation = `${config.animation} ${config.duration}s linear infinite`;
        particle.style.animationDelay = `${index * 0.3}s`;
        system.appendChild(particle);
    });

    container.appendChild(system);
}

function createBackgroundStars(container) {
    const starTypes = ['star-1', 'star-2', 'star-3'];

    // Create background stars
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        const type = starTypes[Math.floor(Math.random() * starTypes.length)];

        star.classList.add('background-star', type);

        // Random position
        const left = Math.random() * 100;
        const top = Math.random() * 100;

        star.style.left = `${left}%`;
        star.style.top = `${top}%`;

        // Random animation delay
        const delay = Math.random() * 5;
        star.style.animationDelay = `${delay}s`;

        container.appendChild(star);
    }

    // Create drifting stars
    for (let i = 0; i < 40; i++) {
        const star = document.createElement('div');
        const type = starTypes[Math.floor(Math.random() * starTypes.length)];

        star.classList.add('background-star', type);

        // Random position
        const left = Math.random() * 100;
        const top = Math.random() * 100;

        star.style.left = `${left}%`;
        star.style.top = `${top}%`;

        // Drift properties
        const driftX = (Math.random() - 0.5) * 30;
        const driftY = (Math.random() - 0.5) * 30;
        const duration = 20 + Math.random() * 25;
        const delay = Math.random() * 8;

        star.style.setProperty('--drift-x', `${driftX}px`);
        star.style.setProperty('--drift-y', `${driftY}px`);

        star.style.animation = `driftStar ${duration}s infinite ease-in-out, fadeIn 3s ease-in forwards, twinkle 4s ease-in-out infinite`;
        star.style.animationDelay = `${delay}s`;

        container.appendChild(star);
    }
}

// Scroll animations and other JavaScript functions remain the same
function handleScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    const staggerElements = document.querySelectorAll('.stagger-item');

    fadeElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            el.classList.add('visible');
        }
    });

    staggerElements.forEach((el, index) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < window.innerHeight - elementVisible) {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 100);
        }
    });
}

function updateActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const indicatorDots = document.querySelectorAll('.indicator-dot');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });

    indicatorDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('data-target') === currentSection) {
            dot.classList.add('active');
        }
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    createEnhancedGalaxy();

    // Initial check for animations
    handleScrollAnimations();
    updateActiveSection();

    // Add scroll event listeners
    window.addEventListener('scroll', () => {
        handleScrollAnimations();
        updateActiveSection();
    });

    // Section indicator click events
    document.querySelectorAll('.indicator-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const targetId = dot.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple animation for skill bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
