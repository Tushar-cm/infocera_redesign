/* ============================================
   INFOCERA - PREMIUM LANDING PAGE
   JavaScript - Interactivity & Animations
   ============================================ */

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactModal = document.getElementById('contactModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// ============================================
// 1. MOBILE MENU TOGGLE
// ============================================

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// 2. CONTACT MODAL
// ============================================

const openContactModal = () => {
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

const closeContactModal = () => {
    contactModal.classList.remove('active');
    document.body.style.overflow = 'auto';
};

// Open modal when clicking "Get Started" buttons
document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
    });
});

// Close modal
modalClose.addEventListener('click', closeContactModal);
modalOverlay.addEventListener('click', closeContactModal);

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('active')) {
        closeContactModal();
    }
});

// ============================================
// 3. FORM HANDLING
// ============================================

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const company = document.getElementById('company').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !company || !message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Show success message
    showNotification('Message sent successfully! We\'ll contact you soon.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // Close modal after 2 seconds
    setTimeout(() => {
        closeContactModal();
    }, 2000);
    
    // In production, you would send this data to your backend
    console.log({ name, email, phone, company, message });
});

// Newsletter form
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value.trim();
    
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    showNotification('Subscribed successfully! Check your email for confirmation.', 'success');
    newsletterForm.reset();
});

// ============================================
// 4. EMAIL VALIDATION
// ============================================

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// 5. NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 2001;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ============================================
// 6. SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-in class and sections
document.querySelectorAll('.fade-in, .fade-in-delayed, .service-card, .tech-card, .portfolio-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// 7. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#contact') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ============================================
// 8. NAVBAR BACKGROUND ON SCROLL
// ============================================

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

// ============================================
// 9. COUNTER ANIMATION
// ============================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    updateCounter();
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const text = entry.target.textContent;
            const number = parseInt(text);
            animateCounter(entry.target, number);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    counterObserver.observe(stat);
});

// ============================================
// 10. PARALLAX EFFECT (Optional)
// ============================================

const parallaxElements = document.querySelectorAll('.gradient-orb');
window.addEventListener('scroll', () => {
    parallaxElements.forEach((el, index) => {
        const scrollPosition = window.scrollY;
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});

// ============================================
// 11. UTILITY: GET ELEMENT VISIBILITY
// ============================================

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// ============================================
// 12. LAZY LOAD IMAGES (if used)
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// 13. DARK MODE SUPPORT (if user prefers)
// ============================================

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Already in dark mode by default
    document.documentElement.style.colorScheme = 'dark';
}

// Listen for changes to dark mode preference
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        document.documentElement.style.colorScheme = e.matches ? 'dark' : 'light';
    });
}

// ============================================
// 14. SERVICE CARD CLICK HANDLERS
// ============================================

document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const card = link.closest('.service-card');
        const title = card.querySelector('.service-title').textContent;
        showNotification(`Learn more about ${title}`, 'info');
    });
});

// ============================================
// 15. TECHNOLOGY CARD INTERACTIONS
// ============================================

document.querySelectorAll('.tech-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.15) 100%)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.background = 'linear-gradient(135deg, rgba(30, 41, 59, 1) 0%, rgba(30, 58, 138, 0.2) 100%)';
    });
});

// ============================================
// 16. PORTFOLIO CARD INTERACTIONS
// ============================================

document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('.portfolio-content h3').textContent;
        const description = this.querySelector('.portfolio-description').textContent;
        showNotification(`${title}: ${description}`, 'info');
    });
});

// ============================================
// 17. TOOLTIP SUPPORT
// ============================================

function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        white-space: nowrap;
        z-index: 1000;
        pointer-events: none;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
    tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    
    setTimeout(() => tooltip.remove(), 3000);
}

// ============================================
// 18. INTERSECTION OBSERVER FOR STATS
// ============================================

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// 19. ACTIVE NAV LINK UPDATE ON SCROLL
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section[id]').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// 20. PERFORMANCE OPTIMIZATION
// ============================================

// Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttle to scroll events
const throttledScroll = throttle(() => {
    // Scroll event handling
}, 150);

window.addEventListener('scroll', throttledScroll, { passive: true });

// ============================================
// 21. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Infocera premium landing page loaded successfully');
    
    // Add loading state to body
    document.body.classList.add('loaded');
    
    // Trigger any animations on page load
    document.querySelectorAll('.fade-in, .fade-in-delayed').forEach(el => {
        el.style.opacity = '0';
    });
});

// ============================================
// 22. ERROR HANDLING & DEBUGGING
// ============================================

window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// ============================================
// 23. ANALYTICS TRACKING (Optional)
// ============================================

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const buttonText = btn.textContent.trim();
        console.log(`Button clicked: ${buttonText}`);
        // Send to analytics service
    });
});

// Track form submissions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', () => {
        const formName = form.id || 'unnamed-form';
        console.log(`Form submitted: ${formName}`);
        // Send to analytics service
    });
});

// ============================================
// 24. MOBILE VIEWPORT OPTIMIZATION
// ============================================

// Handle viewport changes
window.addEventListener('resize', () => {
    // Update any mobile-specific behaviors
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// EXPORT FOR TESTING
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        openContactModal,
        closeContactModal,
        isValidEmail,
        showNotification,
        animateCounter,
        isElementInViewport
    };
}
