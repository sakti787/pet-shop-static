/**
 * Muchu PetShop - Main JavaScript
 * Handles: Mobile menu, smooth scroll, active link highlight
 */

// Mobile Menu Toggle
const navbarToggle = document.getElementById('navbar-toggle');
const navbarMenu = document.getElementById('navbar-menu');
const navLinks = document.querySelectorAll('.nav-link');

function toggleMenu() {
    const isOpen = navbarToggle.getAttribute('aria-expanded') === 'true';
    navbarToggle.setAttribute('aria-expanded', !isOpen);
    navbarMenu.classList.toggle('active');

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? '' : 'hidden';
}

function closeMenu() {
    navbarToggle.setAttribute('aria-expanded', 'false');
    navbarMenu.classList.remove('active');
    document.body.style.overflow = '';
}

navbarToggle.addEventListener('click', toggleMenu);

// Close menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
        closeMenu();
        navbarToggle.focus();
    }
});

// Active Link Highlight with Intersection Observer
const sections = document.querySelectorAll('section[id]');

const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');

            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            // Add active class to matching link
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Smooth Scroll Polyfill for older browsers (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(61, 72, 82, 0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Console message for developers
console.log('%c🐾 Muchu PetShop', 'font-size: 20px; font-weight: bold; color: #7BA896;');
console.log('%cBuilt with ❤️ using Vite', 'font-size: 12px; color: #6B7280;');

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');
const revealCards = document.querySelectorAll('.reveal-card');

const revealObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, revealObserverOptions);

// Observe all reveal elements
revealElements.forEach(el => revealObserver.observe(el));
revealCards.forEach(el => revealObserver.observe(el));
