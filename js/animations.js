// Animation functionality
class Animations {
    constructor() {
        this.init();
    }
    
    init() {
        this.initAOS();
        this.initCounters();
        this.initScrollEffects();
        this.initHoverEffects();
        this.initScrollIndicator();
    }
    
    initAOS() {
        // Initialize AOS (Animate On Scroll)
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });
    }
    
    initCounters() {
        // Animated counter function
        const animateCounter = (el) => {
            const target = +el.getAttribute("data-target");
            const speed = 200; // lower = faster
            let count = 0;
            const step = target / speed;

            const update = () => {
                count += step;
                if (count < target) {
                    el.textContent = Math.floor(count).toLocaleString();
                    requestAnimationFrame(update);
                } else {
                    el.textContent = target.toLocaleString();
                }
            };

            update();
        };

        // Initialize counters when they come into view
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.count');
                    counters.forEach(counter => {
                        if (!counter.classList.contains('animated')) {
                            counter.classList.add('animated');
                            animateCounter(counter);
                        }
                    });
                }
            });
        }, { threshold: 0.5 });

        // Observe stats section
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            counterObserver.observe(statsSection);
        }
    }
    
    initScrollEffects() {
        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const hero = document.querySelector('.hero');
            if (hero) {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.3;
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
        
        // Scroll-triggered animations for stats section
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statsGrid = entry.target.querySelector('.stats-grid');
                    if (statsGrid) {
                        statsGrid.style.opacity = '1';
                        statsGrid.style.transform = 'translateY(0)';
                    }
                }
            });
        }, { threshold: 0.3 });
        
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    }
    
    initHoverEffects() {
        // Add hover effects to service cards
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Add hover effects to stat items
        document.querySelectorAll('.stat').forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.05)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Add floating animation to CTA button
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('mouseenter', function() {
                this.style.animation = 'pulse 1s ease-in-out infinite';
            });
            
            ctaButton.addEventListener('mouseleave', function() {
                this.style.animation = 'none';
            });
        }
    }
    
    initScrollIndicator() {
        const ctaButton = document.querySelector('.cta-button');
        const scrollIndicator = document.querySelector('.scroll-indicator');
        
        if (ctaButton && scrollIndicator) {
            // Hide scroll indicator by default
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.transform = 'translateX(-50%) translateY(10px)';
            
            // Show scroll indicator when button is not hovered
            ctaButton.addEventListener('mouseenter', () => {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(10px)';
            });
            
            // Show scroll indicator when button is not hovered
            ctaButton.addEventListener('mouseleave', () => {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(0)';
            });
        }
    }
}

// Add CSS for animations
const animationStyles = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .stats-grid {
        opacity: 0;
        transform: translateY(30px);
        transition: all 1s ease-out;
    }
    
    .service-card, .feature-item, .stat {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .service-card.visible, .feature-item.visible, .stat.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;

// Inject styles
const style = document.createElement('style');
style.textContent = animationStyles;
document.head.appendChild(style);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Animations();
}); 