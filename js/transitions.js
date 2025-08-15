class PageTransitions {
    constructor() {
        this.currentPage = null;
        this.isTransitioning = false;
        this.transitionDuration = 600; // 0.6s as requested
        this.easing = 'cubic-bezier(0.83, 0, 0.17, 1)';
        this.delay = 100; // 100ms delay between exit and enter
        
        this.init();
    }

    init() {
        // Add transition styles to head
        this.addTransitionStyles();
        
        // Handle navigation clicks
        this.handleNavigation();
        
        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            this.handleRouteChange(window.location.pathname);
        });
    }

    addTransitionStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .page-transition {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: #054048;
                z-index: 9999;
                transform: scaleY(0);
                transform-origin: bottom;
                transition: transform ${this.transitionDuration}ms ${this.easing};
            }

            .page-transition.active {
                transform: scaleY(1);
            }

            .page-transition.reverse {
                transform-origin: top;
            }

            .page-container {
                opacity: 1;
                transform: translateY(0);
                transition: opacity ${this.transitionDuration}ms ${this.easing}, 
                            transform ${this.transitionDuration}ms ${this.easing};
            }

            .page-container.exit {
                opacity: 0;
                transform: translateY(-20px);
            }

            .page-container.enter {
                opacity: 0;
                transform: translateY(20px);
            }

            .page-container.enter.active {
                opacity: 1;
                transform: translateY(0);
            }

            .fade-transition {
                opacity: 1;
                transform: scale(1);
                transition: opacity ${this.transitionDuration}ms ${this.easing}, 
                            transform ${this.transitionDuration}ms ${this.easing};
            }

            .fade-transition.exit {
                opacity: 0;
                transform: scale(0.95);
            }

            .fade-transition.enter {
                opacity: 0;
                transform: scale(1.05);
            }

            .fade-transition.enter.active {
                opacity: 1;
                transform: scale(1);
            }

            .slide-transition {
                opacity: 1;
                transform: translateX(0);
                transition: opacity ${this.transitionDuration}ms ${this.easing}, 
                            transform ${this.transitionDuration}ms ${this.easing};
            }

            .slide-transition.exit {
                opacity: 0;
                transform: translateX(-100%);
            }

            .slide-transition.enter {
                opacity: 0;
                transform: translateX(100%);
            }

            .slide-transition.enter.active {
                opacity: 1;
                transform: translateX(0);
            }

            .mask-transition {
                opacity: 1;
                clip-path: inset(0 0 0 0);
                transition: opacity ${this.transitionDuration}ms ${this.easing}, 
                            clip-path ${this.transitionDuration}ms ${this.easing};
            }

            .mask-transition.exit {
                opacity: 0;
                clip-path: inset(0 0 100% 0);
            }

            .mask-transition.enter {
                opacity: 0;
                clip-path: inset(100% 0 0 0);
            }

            .mask-transition.enter.active {
                opacity: 1;
                clip-path: inset(0 0 0 0);
            }
        `;
        document.head.appendChild(style);
    }

    handleNavigation() {
        // Handle navbar navigation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="/"]');
            if (link && !link.target && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                const href = link.getAttribute('href');
                this.navigateTo(href);
            }
        });
    }

    async navigateTo(path) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        // Create transition overlay
        const overlay = this.createTransitionOverlay();
        document.body.appendChild(overlay);
        
        // Exit animation for current page
        await this.exitPage();
        
        // Update URL
        window.history.pushState({}, '', path);
        
        // Load new page content
        await this.loadPage(path);
        
        // Enter animation for new page
        await this.enterPage();
        
        // Clean up
        overlay.remove();
        this.isTransitioning = false;
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    createTransitionOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'page-transition';
        return overlay;
    }

    async exitPage() {
        const currentPage = document.querySelector('main') || document.body;
        currentPage.classList.add('page-container', 'exit');
        
        return new Promise(resolve => {
            setTimeout(resolve, this.transitionDuration);
        });
    }

    async loadPage(path) {
        try {
            const response = await fetch(path);
            const html = await response.text();
            
            // Extract main content
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const newContent = doc.querySelector('main') || doc.body;
            
            // Replace current content
            const currentContent = document.querySelector('main') || document.body;
            currentContent.innerHTML = newContent.innerHTML;
            
            // Update title
            const newTitle = doc.querySelector('title');
            if (newTitle) {
                document.title = newTitle.textContent;
            }
            
        } catch (error) {
            console.error('Error loading page:', error);
        }
    }

    async enterPage() {
        const newPage = document.querySelector('main') || document.body;
        newPage.classList.add('page-container', 'enter');
        
        // Trigger reflow
        newPage.offsetHeight;
        
        // Start enter animation
        newPage.classList.add('active');
        
        return new Promise(resolve => {
            setTimeout(() => {
                newPage.classList.remove('page-container', 'enter', 'active');
                resolve();
            }, this.transitionDuration);
        });
    }

    // Alternative transition methods
    async fadeTransition() {
        const currentPage = document.querySelector('main') || document.body;
        currentPage.classList.add('fade-transition', 'exit');
        
        await new Promise(resolve => setTimeout(resolve, this.transitionDuration));
        
        // Load new content here
        
        const newPage = document.querySelector('main') || document.body;
        newPage.classList.add('fade-transition', 'enter');
        
        // Trigger reflow
        newPage.offsetHeight;
        newPage.classList.add('active');
        
        await new Promise(resolve => {
            setTimeout(() => {
                newPage.classList.remove('fade-transition', 'enter', 'active');
                resolve();
            }, this.transitionDuration);
        });
    }

    async slideTransition() {
        const currentPage = document.querySelector('main') || document.body;
        currentPage.classList.add('slide-transition', 'exit');
        
        await new Promise(resolve => setTimeout(resolve, this.transitionDuration));
        
        // Load new content here
        
        const newPage = document.querySelector('main') || document.body;
        newPage.classList.add('slide-transition', 'enter');
        
        // Trigger reflow
        newPage.offsetHeight;
        newPage.classList.add('active');
        
        await new Promise(resolve => {
            setTimeout(() => {
                newPage.classList.remove('slide-transition', 'enter', 'active');
                resolve();
            }, this.transitionDuration);
        });
    }

    async maskTransition() {
        const currentPage = document.querySelector('main') || document.body;
        currentPage.classList.add('mask-transition', 'exit');
        
        await new Promise(resolve => setTimeout(resolve, this.transitionDuration));
        
        // Load new content here
        
        const newPage = document.querySelector('main') || document.body;
        newPage.classList.add('mask-transition', 'enter');
        
        // Trigger reflow
        newPage.offsetHeight;
        newPage.classList.add('active');
        
        await new Promise(resolve => {
            setTimeout(() => {
                newPage.classList.remove('mask-transition', 'enter', 'active');
                resolve();
            }, this.transitionDuration);
        });
    }

    // Utility method to add transition classes to elements
    addTransitionToElement(element, type = 'fade') {
        element.classList.add(`${type}-transition`);
    }

    // Method to trigger custom transitions
    async customTransition(element, type = 'fade') {
        element.classList.add(`${type}-transition`, 'exit');
        
        await new Promise(resolve => setTimeout(resolve, this.transitionDuration));
        
        element.classList.remove('exit');
        element.classList.add('enter');
        
        // Trigger reflow
        element.offsetHeight;
        element.classList.add('active');
        
        await new Promise(resolve => {
            setTimeout(() => {
                element.classList.remove(`${type}-transition`, 'enter', 'active');
                resolve();
            }, this.transitionDuration);
        });
    }
}

// Initialize transitions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.pageTransitions = new PageTransitions();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PageTransitions;
} 