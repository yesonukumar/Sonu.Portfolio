// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Project Category Filtering
const categoryButtons = document.querySelectorAll('.category-btn');
const projectCards = document.querySelectorAll('.project-card');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        
        projectCards.forEach(card => {
            const cardCategories = card.getAttribute('data-category').split(' ');
            
            if (category === 'all' || cardCategories.includes(category)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Project Modal Functionality
const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.querySelector('.close');

// Project data for modal
const projectData = {
    gearbox: {
        title: '3D Gearbox Design',
        client: 'Automotive Industry',
        description: 'Designed a high-efficiency gearbox using SolidWorks with focus on weight reduction and durability. The project involved complex gear calculations, stress analysis, and manufacturing optimization.',
        tools: ['SolidWorks', 'ANSYS', 'FEA Analysis'],
        features: [
            'Weight reduction of 15% compared to standard designs',
            'Improved efficiency by 8% through optimized gear geometry',
            'Stress analysis ensuring safety factor of 2.5',
            'Manufacturing-ready design with GD&T specifications'
        ],
        images: ['assets/gearbox-1.jpg', 'assets/gearbox-2.jpg', 'assets/gearbox-3.jpg']
    },
    piping: {
        title: 'Industrial Piping Layout',
        client: 'Chemical Plant',
        description: 'Developed comprehensive piping layouts for a chemical processing plant, ensuring compliance with safety standards and optimal flow efficiency.',
        tools: ['AutoCAD', 'Safety Standards', 'Process Flow'],
        features: [
            'Compliant with ASME B31.3 standards',
            'Optimized flow paths reducing pressure drops',
            'Safety valve placement and emergency systems',
            '3D visualization for installation planning'
        ],
        images: ['assets/piping-1.jpg', 'assets/piping-2.jpg', 'assets/piping-3.jpg']
    },
    enclosure: {
        title: 'Sheet Metal Enclosure',
        client: 'Electronics Manufacturing',
        description: 'Created a custom sheet metal enclosure for sensitive electronics, optimized for manufacturability and thermal management.',
        tools: ['SolidWorks', 'GD&T', 'Sheet Metal Design'],
        features: [
            'Thermal analysis for heat dissipation',
            'EMI/RFI shielding considerations',
            'Tooling-friendly design for mass production',
            'IP65 environmental protection rating'
        ],
        images: ['assets/enclosure-1.jpg', 'assets/enclosure-2.jpg', 'assets/enclosure-3.jpg']
    },
    fea: {
        title: 'Finite Element Analysis',
        client: 'Structural Engineering',
        description: 'Performed comprehensive FEA on mechanical components to ensure structural integrity under various loading conditions.',
        tools: ['ANSYS', 'MATLAB', 'FEA Analysis'],
        features: [
            'Static and dynamic analysis',
            'Fatigue life prediction',
            'Optimization for weight reduction',
            'Validation through physical testing'
        ],
        images: ['assets/fea-1.jpg', 'assets/fea-2.jpg', 'assets/fea-3.jpg']
    },
    precision: {
        title: 'Precision Machine Part',
        client: 'Manufacturing Industry',
        description: 'Designed precision machine parts with tight tolerances using advanced CAD techniques and GD&T principles.',
        tools: ['AutoCAD', 'SolidWorks', 'GD&T'],
        features: [
            'Tolerance analysis for assembly fit',
            'Surface finish specifications',
            'Material selection for durability',
            'Quality control documentation'
        ],
        images: ['assets/precision-1.jpg', 'assets/precision-2.jpg', 'assets/precision-3.jpg']
    },
    equipment: {
        title: 'Industrial Equipment Design',
        client: 'Heavy Machinery',
        description: 'Designed industrial equipment for manufacturing processes with focus on efficiency, safety, and maintainability.',
        tools: ['SolidWorks', 'ANSYS', 'Simulation'],
        features: [
            'Safety interlocks and emergency stops',
            'Modular design for easy maintenance',
            'Energy efficiency optimization',
            'Compliance with industry standards'
        ],
        images: ['assets/equipment-1.jpg', 'assets/equipment-2.jpg', 'assets/equipment-3.jpg']
    }
};

function openProjectModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;
    
    modalContent.innerHTML = `
        <div class="modal-project">
            <h2>${project.title}</h2>
            <p class="modal-client"><strong>Client:</strong> ${project.client}</p>
            <div class="modal-description">
                <p>${project.description}</p>
            </div>
            <div class="modal-tools">
                <h3>Tools & Technologies</h3>
                <div class="tools-list">
                    ${project.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
                </div>
            </div>
            <div class="modal-features">
                <h3>Key Features</h3>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-gallery">
                <h3>Project Gallery</h3>
                <div class="gallery-grid">
                    ${project.images.map((img, index) => `
                        <div class="gallery-item">
                            <img src="${img}" alt="Project Image ${index + 1}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div style="display: none; width: 100%; height: 150px; background: linear-gradient(135deg, #e3eaf4 0%, #b3c6e0 100%); border-radius: 8px; align-items: center; justify-content: center; color: #1976d2; font-weight: 500;">Image ${index + 1}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Interactive Showcase Functionality
document.querySelectorAll('.video-placeholder').forEach(placeholder => {
    placeholder.addEventListener('click', function() {
        const title = this.parentElement.previousElementSibling.textContent;
        showNotification(`Video player for "${title}" coming soon!`, 'info');
    });
});

// Contact Form Validation and Submission
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();
        
        // Validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your message! I will get back to you soon.', 'success');
        form.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        z-index: 1001;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
        .notification-close:hover {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Fade-in Animation on Scroll
const faders = document.querySelectorAll('section');
const appearOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(section => {
    section.classList.add('fade-section');
    appearOnScroll.observe(section);
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 38, 52, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = 'rgba(26, 38, 52, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Add hover effects to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add hover effects to blog cards
document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add click handlers for read more links
document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Blog feature coming soon!', 'info');
    });
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add ripple effect
    createRippleEffect(themeToggle);
});

function updateThemeIcon(theme) {
    if (themeIcon) {
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

function createRippleEffect(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Enhanced Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('appear');
            }, index * 100); // Staggered animation
        }
    });
}, observerOptions);

// Observe all cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.certification-card, .tool-item, .testimonial-card, .project-card, .blog-card');
    cards.forEach(card => {
        cardObserver.observe(card);
    });
});

// Progress Bar Animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Trigger progress bar animation when tools section is visible
const toolsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            toolsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const toolsSection = document.querySelector('.tools-expertise');
if (toolsSection) {
    toolsObserver.observe(toolsSection);
}

// Enhanced Hover Effects
document.querySelectorAll('.certification-card, .tool-item, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
        this.style.boxShadow = 'var(--shadow-heavy)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'var(--shadow-light)';
    });
});

// Parallax Effect for Background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body::before');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Smooth Page Transitions
document.querySelectorAll('a[href^="http"], a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.href.includes(window.location.hostname) || this.href.endsWith('.html')) {
            e.preventDefault();
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                window.location.href = this.href;
            }, 300);
        }
    });
});

// Advanced Animation System
class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.createParticles();
        this.initScrollProgress();
        this.initScrollAnimations();
        this.initMagneticEffects();
        this.initRippleEffects();
        this.initTypingAnimation();
        this.initLetterAnimations();
        this.initConfettiSystem();
        this.initDynamicTheme();
    }

    // Particle System
    createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (15 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }


    // Scroll Progress Indicator
    initScrollProgress() {
        const progressBar = document.getElementById('scrollProgress');
        if (!progressBar) return;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // Enhanced Scroll Animations
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                        if (entry.target.classList.contains('certification-card') || 
                            entry.target.classList.contains('tool-item') || 
                            entry.target.classList.contains('testimonial-card')) {
                            entry.target.classList.add('appear');
                        }
                    }, index * 100);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        document.querySelectorAll('.section-transition, .slide-in-left, .slide-in-right, .slide-in-up, .certification-card, .tool-item, .testimonial-card, .project-card, .blog-card').forEach(el => {
            observer.observe(el);
        });
    }

    // Magnetic Hover Effects
    initMagneticEffects() {
        document.querySelectorAll('.magnetic').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0) scale(1)';
            });
        });
    }

    // Ripple Effects
    initRippleEffects() {
        document.addEventListener('click', (e) => {
            const ripple = document.createElement('div');
            const rect = e.target.getBoundingClientRect();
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
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 1000;
            `;
            
            e.target.style.position = 'relative';
            e.target.style.overflow = 'hidden';
            e.target.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }

    // Typing Animation
    initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        typingElements.forEach(el => {
            const text = el.textContent;
            el.textContent = '';
            el.style.borderRight = '2px solid var(--primary-color)';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    setTimeout(() => {
                        el.style.borderRight = 'none';
                    }, 1000);
                }
            };
            
            setTimeout(typeWriter, 1000);
        });
    }

    // Letter by Letter Animation
    initLetterAnimations() {
        const letterElements = document.querySelectorAll('h2, h3');
        letterElements.forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';
            
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                span.textContent = text[i];
                span.className = 'letter-animate';
                span.style.animationDelay = `${i * 0.1}s`;
                el.appendChild(span);
            }
        });
    }

    // Confetti System
    initConfettiSystem() {
        this.createConfetti = (x, y) => {
            const colors = ['#1976d2', '#00bcd4', '#42a5f5', '#26c6da'];
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = x + 'px';
                confetti.style.top = y + 'px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = (x + Math.random() * 200 - 100) + 'px';
                confetti.style.animationDelay = Math.random() * 3 + 's';
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }
        };

        // Add confetti to button clicks
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.createConfetti(e.clientX, e.clientY);
            });
        });
    }

    // Dynamic Theme Based on Time
    initDynamicTheme() {
        const hour = new Date().getHours();
        const isDarkTime = hour < 6 || hour > 18;
        
        if (isDarkTime && !localStorage.getItem('theme')) {
            document.documentElement.setAttribute('data-theme', 'dark');
            updateThemeIcon('dark');
        }
    }
}

// Initialize Animation Controller
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        new AnimationController();
    }, 100);
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}); 