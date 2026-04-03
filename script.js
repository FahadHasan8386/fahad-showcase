// ============================================
// CUSTOM CURSOR WITH MOUSE MOVEMENT EFFECT
// ============================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    document.addEventListener('mousemove', (e) => {
        // Smooth cursor movement
        cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        
        // Delayed outline for smooth effect
        setTimeout(() => {
            cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
        }, 50);
    });

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn-primary, .btn-outline, .project-card, .info-card, .skill-category, .nav-link');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.borderColor = '#8b5cf6';
            cursorOutline.style.opacity = '0.8';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.borderColor = '#6366f1';
            cursorOutline.style.opacity = '0.5';
        });
    });
}

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    if (cursorDot) cursorDot.style.opacity = '0';
    if (cursorOutline) cursorOutline.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    if (cursorDot) cursorDot.style.opacity = '1';
    if (cursorOutline) cursorOutline.style.opacity = '0.5';
});

// ============================================
// DARK MODE TOGGLE
// ============================================
const darkModeToggle = document.getElementById('darkModeToggle');
let isDarkMode = true;

darkModeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    
    if (isDarkMode) {
        // Switch to Light Mode
        root.style.setProperty('--bg-primary', '#f8fafc');
        root.style.setProperty('--bg-secondary', '#f1f5f9');
        root.style.setProperty('--bg-card', '#ffffff');
        root.style.setProperty('--text-primary', '#0f172a');
        root.style.setProperty('--text-secondary', '#475569');
        root.style.setProperty('--border-color', '#e2e8f0');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        isDarkMode = false;
    } else {
        // Switch to Dark Mode
        root.style.setProperty('--bg-primary', '#0a0a0f');
        root.style.setProperty('--bg-secondary', '#111118');
        root.style.setProperty('--bg-card', '#1a1a24');
        root.style.setProperty('--text-primary', '#ffffff');
        root.style.setProperty('--text-secondary', '#a0a0b0');
        root.style.setProperty('--border-color', '#2a2a35');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        isDarkMode = true;
    }
});

// ============================================
// NAVBAR SCROLL EFFECT & ACTIVE LINK
// ============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Navbar background change on scroll
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        navbar.style.backdropFilter = 'blur(15px)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');

const animateNumbers = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.innerText = Math.ceil(current);
                setTimeout(updateCounter, 30);
            } else {
                stat.innerText = target;
            }
        };
        updateCounter();
    });
};

// Trigger counter when stats come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsContainer = document.querySelector('.hero-stats');
if (statsContainer) {
    statsObserver.observe(statsContainer);
}

// ============================================
// MOUSE PARALLAX EFFECT ON HERO
// ============================================
const heroVisual = document.querySelector('.hero-visual');
const floatingCard = document.querySelector('.floating-card');

if (heroVisual && floatingCard) {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const moveX = (mouseX - 0.5) * 30;
        const moveY = (mouseY - 0.5) * 30;
        
        floatingCard.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

// ============================================
// REVEAL ANIMATIONS ON SCROLL
// ============================================
const revealElements = document.querySelectorAll('.project-card, .skill-category, .achievement-card, .info-card, .about-text, .contact-info-card');

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    revealOnScroll.observe(el);
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuBtn = document.getElementById('menuBtn');
const navLinksContainer = document.querySelector('.nav-links');

if (menuBtn && navLinksContainer) {
    menuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '70px';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = 'var(--bg-card)';
            navLinksContainer.style.padding = '2rem';
            navLinksContainer.style.gap = '1.5rem';
            navLinksContainer.style.borderBottom = '1px solid var(--border-color)';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            navLinksContainer.style.display = '';
            navLinksContainer.style.flexDirection = '';
            navLinksContainer.style.position = '';
            navLinksContainer.style.top = '';
            navLinksContainer.style.left = '';
            navLinksContainer.style.width = '';
            navLinksContainer.style.background = '';
            navLinksContainer.style.padding = '';
            navLinksContainer.style.gap = '';
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            if (menuBtn.querySelector('i')) {
                menuBtn.querySelector('i').classList.remove('fa-times');
                menuBtn.querySelector('i').classList.add('fa-bars');
            }
        });
    });
}

// ============================================
// TYPING EFFECT FOR HERO TITLE
// ============================================
const heroGreeting = document.querySelector('.hero-greeting');
if (heroGreeting) {
    const originalText = heroGreeting.innerText;
    heroGreeting.innerText = '';
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroGreeting.innerText += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    // Start typing when page loads
    setTimeout(typeWriter, 500);
}

// ============================================
// 3D TILT EFFECT ON PROJECT CARDS
// ============================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
});

// ============================================
// GLOWING BACKGROUND EFFECT ON MOUSE MOVE
// ============================================
const hero = document.querySelector('.hero');
if (hero) {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const glowX = mouseX * 100;
        const glowY = mouseY * 100;
        
        const heroBg = document.querySelector('.hero-bg-gradient');
        if (heroBg) {
            heroBg.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(99, 102, 241, 0.2), transparent 60%)`;
        }
    });
}

// ============================================
// PREVENT CURSOR FROM SHOWING ON TOUCH DEVICES
// ============================================
if ('ontouchstart' in window) {
    const cursorElements = document.querySelectorAll('.cursor-dot, .cursor-outline');
    cursorElements.forEach(el => {
        el.style.display = 'none';
    });
    document.body.style.cursor = 'auto';
}

// ============================================
// CONSOLE GREETING (Professional Touch)
// ============================================
console.log('%c🚀 Fahad Hasan Portfolio | Full Stack Architect', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%c💡 "Execute today\'s plan, rather than just dreaming about tomorrow"', 'color: #8b5cf6; font-size: 14px;');
console.log('%c📞 Contact: 019996918386 | WhatsApp Available', 'color: #10b981; font-size: 12px;');
console.log('%c🔗 GitHub: https://github.com/FahadHasan8386', 'color: #a0a0b0; font-size: 12px;');

// ============================================
// WHATSAPP FLOATING BUTTON HOVER EFFECT
// ============================================
const floatingWA = document.querySelector('.floating-wa');
if (floatingWA) {
    floatingWA.addEventListener('mouseenter', () => {
        floatingWA.style.transform = 'scale(1.1) rotate(5deg)';
    });
    floatingWA.addEventListener('mouseleave', () => {
        floatingWA.style.transform = 'scale(1) rotate(0deg)';
    });
}

// ============================================
// ADD SCROLL PROGRESS BAR (Optional Premium Feature)
// ============================================
const progressBar = document.createElement('div');
progressBar.style.position = 'fixed';
progressBar.style.top = '0';
progressBar.style.left = '0';
progressBar.style.width = '0%';
progressBar.style.height = '3px';
progressBar.style.backgroundColor = 'var(--accent-primary)';
progressBar.style.zIndex = '10000';
progressBar.style.transition = 'width 0.1s ease';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = `${scrolled}%`;
});

// ============================================
// INITIALIZE ALL FEATURES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Portfolio fully loaded | Interactive features active');
    
    // Fix for mobile menu responsiveness
    if (window.innerWidth > 768) {
        if (navLinksContainer) {
            navLinksContainer.style.display = '';
        }
    }
    
    // Add window resize handler for mobile menu
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinksContainer) {
            navLinksContainer.classList.remove('active');
            navLinksContainer.style.display = '';
            if (menuBtn && menuBtn.querySelector('i')) {
                menuBtn.querySelector('i').classList.remove('fa-times');
                menuBtn.querySelector('i').classList.add('fa-bars');
            }
        }
    });
});