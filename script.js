// Smooth scroll animations on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    initializeScrollAnimations();
    initializeButtonInteractions();
});

// Initialize animations
function initializeAnimations() {
    const words = document.querySelectorAll('.main-heading .word');
    words.forEach((word, index) => {
        word.style.opacity = '0';
        word.style.animation = `fadeInUp 0.6s ease-out ${0.1 * (index + 1)}s both`;
    });
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with fade-in-on-scroll class
    document.querySelectorAll('.fade-in-on-scroll, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Button interactions
function initializeButtonInteractions() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            handleCTAClick();
        });

        // Add ripple effect on click
        ctaButton.addEventListener('click', (e) => {
            createRipple(e, ctaButton);
        });
    }

    // Smooth link navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// CTA Button click handler
function handleCTAClick() {
    console.log('Leadership assessment started!');
    // Add your navigation logic here
    // window.location.href = '/assessment';
}

// Ripple effect on button click
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    // Remove previous ripples
    const previousRipple = element.querySelector('.ripple');
    if (previousRipple) {
        previousRipple.remove();
    }

    element.appendChild(ripple);
}

// Add ripple styles dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    /* Parallax effect on scroll */
    .floating-image {
        perspective: 1000px;
    }

    /* Enhanced hover effects */
    .feature-card {
        position: relative;
    }

    .feature-card::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, rgba(99, 102, 241, 0) 0%, rgba(99, 102, 241, 0.1) 100%);
        border-radius: 15px;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .feature-card:hover::after {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Parallax effect for floating image
function initializeParallax() {
    const floatingImage = document.querySelector('.floating-image');
    
    if (floatingImage) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 20 - 10;
            const y = (e.clientY / window.innerHeight) * 20 - 10;
            
            floatingImage.style.transform = `perspective(1000px) rotateX(${y * 0.5}deg) rotateY(${x * 0.5}deg)`;
        });

        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            floatingImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }
}

// Initialize parallax after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeParallax);
} else {
    initializeParallax();
}

// Navbar hide/show on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// Add transition to navbar
navbar.style.transition = 'transform 0.3s ease-in-out';

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    console.log('Page loaded with animations!');
});

// Initial body opacity
document.body.style.opacity = '0.95';
document.body.style.transition = 'opacity 0.3s ease-in-out';

// Accessibility: Focus management
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add keyboard nav styles
const keyboardNavStyle = document.createElement('style');
keyboardNavStyle.textContent = `
    body.keyboard-nav *:focus {
        outline: 2px solid #6366f1;
        outline-offset: 2px;
    }
`;
document.head.appendChild(keyboardNavStyle);

// Print console message
console.log('%c🚀 Leadership Assessment Platform', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('%cReady to inspire and lead with confidence!', 'font-size: 14px; color: #764ba2;');
