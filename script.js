// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });
    }

    // Smooth Scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu) {
                    navMenu.classList.remove('show');
                }
            }
        });
    });

    // Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                company: document.getElementById('company').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };
            
            // Simple validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'var(--error)';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                showNotification('Please fill in all required fields', 'error');
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                return;
            }
            
            // Email validation
            const emailField = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                showNotification('Please enter a valid email address', 'error');
                emailField.style.borderColor = 'var(--error)';
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                return;
            }
            
            // Simulate form submission (replace with actual FormSpree integration)
            fetch(this.action, {
                method: 'POST',
                body: new FormData(this),
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    showNotification('Thank you for your message! We will contact you soon.', 'success');
                    this.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(error => {
                showNotification('Sorry, there was an error. Please try again.', 'error');
                console.error('Form submission error:', error);
            })
            .finally(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            });
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.padding = '5px 0';
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            } else {
                header.style.padding = '0';
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        }
    });

    // Animated counter for stats
    function animateCounter() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 16);
        });
    }

    // Service card interactions
    // Enhanced Service Card Animations
    function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    const servicesSection = document.getElementById('services');
    
    // Add hover background element to each card
    serviceCards.forEach(card => {
        const hoverBg = document.createElement('div');
        hoverBg.className = 'hover-bg';
        card.appendChild(hoverBg);
        
        // Add icon wrapper
        const icon = card.querySelector('.service-icon');
        if (icon) {
            const iconWrapper = document.createElement('div');
            iconWrapper.className = 'service-icon-wrapper';
            icon.parentNode.insertBefore(iconWrapper, icon);
            iconWrapper.appendChild(icon);
        }
        
        // Magnetic hover effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
        
        // Reset magnetic effect when mouse leaves
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
        
        // Click to select service
        card.addEventListener('click', function() {
            const serviceTitle = this.querySelector('h3').textContent;
            const serviceSelect = document.getElementById('service');
            
            if (serviceSelect) {
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Find matching service option
                const serviceOptions = {
                    'Fraud Investigation, Detection & Prevention': 'fraud-investigation',
                    'Internal Control and Compliance Review': 'internal-control',
                    'Training and Capacity Building': 'training',
                    'Whistleblower System Implementation': 'whistleblower',
                    'Expert Witness and Litigation Support': 'expert-witness',
                    'Digital Forensics and Cybercrime Investigation': 'digital-forensics',
                    'Advisory Services': 'advisory',
                    'Due Diligence and Background Checks': 'due-diligence'
                };
                
                for (const [title, value] of Object.entries(serviceOptions)) {
                    if (serviceTitle.includes(title.split('&')[0].trim())) {
                        serviceSelect.value = value;
                        break;
                    }
                }
                
                // Scroll to contact form
                document.getElementById('contact').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Highlight the selected service with a special notification
                showNotification(`🎯 Selected: ${serviceTitle} - Ready for your consultation!`, 'success');
            }
        });
    });
    
    // Intersection Observer for staggered animations
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered entrance animation
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    
                    // Add loading animation for extra flair
                    setTimeout(() => {
                        entry.target.classList.add('loading-animation');
                    }, 100);
                    
                }, index * 150); // Stagger delay
                
                serviceObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe each service card
    serviceCards.forEach(card => {
        serviceObserver.observe(card);
    });
    
    // Auto-rotate highlight (optional feature)
    let currentHighlight = 0;
    function rotateHighlight() {
        serviceCards.forEach(card => card.classList.remove('highlighted'));
        
        if (serviceCards[currentHighlight]) {
            serviceCards[currentHighlight].classList.add('highlighted');
            currentHighlight = (currentHighlight + 1) % serviceCards.length;
        }
    }
    
    // Start rotation only if user is not interacting
    let rotationInterval;
    function startRotation() {
        rotationInterval = setInterval(rotateHighlight, 3000);
    }
    
    function stopRotation() {
        clearInterval(rotationInterval);
    }
    
    // Start rotation initially
    startRotation();
    
    // Stop rotation when user interacts with services section
    servicesSection.addEventListener('mouseenter', stopRotation);
    servicesSection.addEventListener('mouseleave', startRotation);
    servicesSection.addEventListener('touchstart', stopRotation);
}


// Add highlight styles dynamically
function addServiceHighlightStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .service-card.highlighted {
            animation: highlightPulse 2s ease-in-out;
        }
        
        @keyframes highlightPulse {
            0%, 100% {
                box-shadow: 0 8px 25px rgba(10, 25, 49, 0.08);
            }
            50% {
                box-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
            }
        }
        
        /* Enhanced focus states for accessibility */
        .service-card:focus {
            outline: 2px solid var(--secondary);
            outline-offset: 2px;
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
            .service-card {
                transition: none;
                animation: none;
            }
            
            .service-card.animate-in {
                opacity: 1;
                transform: none;
            }
        }
    `;
    document.head.appendChild(style);
}




    // Form field enhancements
    function enhanceFormFields() {
        const formFields = document.querySelectorAll('.form-control');
        
        formFields.forEach(field => {
            // Add focus effects
            field.addEventListener('focus', function() {
                this.parentElement.style.transform = 'translateY(-2px)';
            });
            
            field.addEventListener('blur', function() {
                this.parentElement.style.transform = 'translateY(0)';
            });
            
            // Real-time validation for email
            if (field.type === 'email') {
                field.addEventListener('input', function() {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (this.value && !emailRegex.test(this.value)) {
                        this.style.borderColor = 'var(--error)';
                    } else {
                        this.style.borderColor = '';
                    }
                });
            }
        });
    }

    // Initialize animations when stats section comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Initialize everything
    function init() {
        // Observe stats section for counter animation
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            observer.observe(statsSection);
        }
        
        // Initialize service cards
        initializeServiceCards();
        addServiceHighlightStyles();
        
        // Enhance form fields
        enhanceFormFields();
        
        // Add CSS for animations
        addAnimationStyles();
    }

    // Add animation styles dynamically
    function addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .service-card {
                animation: fadeInUp 0.6s ease forwards;
                opacity: 0;
            }
            
            .service-card:nth-child(1) { animation-delay: 0.1s; }
            .service-card:nth-child(2) { animation-delay: 0.2s; }
            .service-card:nth-child(3) { animation-delay: 0.3s; }
            .service-card:nth-child(4) { animation-delay: 0.4s; }
            .service-card:nth-child(5) { animation-delay: 0.5s; }
            .service-card:nth-child(6) { animation-delay: 0.6s; }
            .service-card:nth-child(7) { animation-delay: 0.7s; }
            .service-card:nth-child(8) { animation-delay: 0.8s; }
        `;
        document.head.appendChild(style);
    }

    // Initialize the page
    init();
});

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 4px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 300px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            .notification.success {
                background-color: #28a745;
            }
            .notification.error {
                background-color: #dc3545;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Make functions globally available for debugging
window.showNotification = showNotification;