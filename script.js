// ========== NAVBAR STICKY ON SCROLL ==========
const nav = document.querySelector('nav');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('nav-scrolled');
    } else {
        nav.classList.remove('nav-scrolled');
    }
    lastScrollY = window.scrollY;
});

// ========== MOBILE MENU TOGGLE ==========
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('active');
        });
    });
}

// ========== VOLUNTEER MODAL ==========
const volunteerBtn = document.getElementById('volunteerBtn');
const volunteerModal = document.getElementById('volunteerModal');
const closeModalBtn = document.getElementById('closeModal');
const volunteerForm = document.getElementById('volunteerForm');
const joinBtns = document.querySelectorAll('[data-action="join"]');

// Focus trap elements
let focusableElements = [];
let firstFocusable = null;
let lastFocusable = null;

function updateFocusableElements() {
    if (!volunteerModal) return;
    focusableElements = volunteerModal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable = focusableElements[0];
    lastFocusable = focusableElements[focusableElements.length - 1];
}

function openModal() {
    if (!volunteerModal) return;
    volunteerModal.classList.add('active');
    volunteerModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    updateFocusableElements();
    // Focus first input
    const firstInput = volunteerModal.querySelector('input');
    if (firstInput) firstInput.focus();
}

function closeModalFunc() {
    if (!volunteerModal) return;
    volunteerModal.classList.remove('active');
    volunteerModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Return focus to trigger button
    if (volunteerBtn) volunteerBtn.focus();
}

// Open modal from any join button
joinBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
});

// Close modal
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModalFunc);
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === volunteerModal) {
        closeModalFunc();
    }
});

// Focus trap for modal
if (volunteerModal) {
    volunteerModal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });
}

// Handle form submission
if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic validation
        const inputs = volunteerForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'var(--error)';
            } else {
                input.style.borderColor = '';
            }
        });
        
        if (!isValid) return;
        
        // Show success message
        const message = document.createElement('div');
        message.className = 'toast-message';
        message.textContent = '✓ Thank you for applying! We\'ll get back to you soon.';
        message.setAttribute('role', 'alert');
        message.setAttribute('aria-live', 'polite');
        
        document.body.appendChild(message);
        
        closeModalFunc();
        
        // Remove message after 3 seconds
        setTimeout(() => {
            if (message.parentNode) message.remove();
        }, 3000);
        
        // Reset form
        volunteerForm.reset();
    });
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate cards on scroll
document.querySelectorAll('.about-card, .impact-card, .testimonial-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) ripple.remove();
        }, 600);
    });
});

// Add ripple keyframes dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== COUNTER ANIMATION FOR STATS ==========
function animateCounters() {
    const stats = document.querySelectorAll('.stat-item h3');
    
    stats.forEach(stat => {
        const text = stat.textContent;
        const finalValue = parseInt(text);
        if (isNaN(finalValue)) return;
        
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 30);
        const suffix = text.replace(/[0-9]/g, '');
        
        const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                currentValue = finalValue;
                clearInterval(counter);
            }
            stat.textContent = currentValue + suffix;
        }, 50);
    });
}

// Trigger counter animation when hero section is visible
const heroSection = document.querySelector('.hero');
if (heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            heroObserver.unobserve(heroSection);
        }
    }, { threshold: 0.3 });
    
    heroObserver.observe(heroSection);
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== GALLERY HOVER EFFECT ENHANCEMENT ==========
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ========== KEYBOARD ACCESSIBILITY ==========
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModalFunc();
    }
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Lazy load images with native loading="lazy"
if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
} else {
    // Fallback for older browsers
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========== CONSOLE MESSAGE (Development Only) ==========
if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    console.log(
        '%c🎉 She Can Foundation Website',
        'color: #6C63FF; font-size: 20px; font-weight: bold;'
    );
    console.log(
        '%cBuilt with ❤️ using modern web technologies',
        'color: #FF5C8A; font-size: 14px; font-style: italic;'
    );
    console.log(
        '%cFeatures: Responsive Design • Smooth Animations • Interactive Components • Accessibility',
        'color: #2D2D2D; font-size: 12px;'
    );
}