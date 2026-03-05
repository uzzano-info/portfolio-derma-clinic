/**
 * GLOWUP DERMA CLINIC — Main JavaScript
 * Standard Package | Portfolio Sample
 * 
 * Features:
 * 1. Scroll Fade-in Animation (Intersection Observer)
 * 2. Sticky Nav Shadow
 * 3. Scroll-to-top Button
 * 4. Smooth Scroll (nav links)
 * 5. Mobile Hamburger Menu
 */

document.addEventListener('DOMContentLoaded', () => {

    // ===== 1. SCROLL FADE-IN ANIMATION =====
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));


    // ===== 2. STICKY NAV SHADOW =====
    const header = document.getElementById('header');
    let lastScroll = 0;
    let ticking = false;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (scrollY > 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll-to-top button
        const scrollTopBtn = document.getElementById('scrollTop');
        if (scrollY > 200) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        lastScroll = scrollY;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }, { passive: true });


    // ===== 3. SCROLL-TO-TOP BUTTON =====
    const scrollTopBtn = document.getElementById('scrollTop');

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ===== 4. SMOOTH SCROLL FOR NAV LINKS =====
    const navLinks = document.querySelectorAll('.nav-link, .nav-logo');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });


    // ===== 5. MOBILE HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Trigger initial scroll check
    handleScroll();

});
