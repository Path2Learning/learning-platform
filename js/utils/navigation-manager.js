// Navigation Manager for smooth page transitions
export class NavigationManager {
    constructor() {
        this.currentSection = 'home';
        this.sections = new Map();
        this.history = [];
        this.maxHistory = 10;
        this.transitionDuration = 300;
    }
    
    init() {
        this.discoverSections();
        this.setupEventListeners();
        this.initializeRouting();
        this.showInitialSection();
    }
    
    discoverSections() {
        const sectionElements = document.querySelectorAll('[data-section]');
        sectionElements.forEach(section => {
            const sectionName = section.dataset.section;
            this.sections.set(sectionName, {
                element: section,
                name: sectionName,
                title: section.dataset.title || this.capitalizeFirst(sectionName),
                visible: false
            });
        });
    }
    
    setupEventListeners() {
        // Navigation clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-navigate]')) {
                e.preventDefault();
                const targetSection = e.target.dataset.navigate;
                this.navigateTo(targetSection);
            }
            
            // Breadcrumb navigation
            if (e.target.matches('.breadcrumb-link')) {
                e.preventDefault();
                const targetSection = e.target.dataset.section;
                this.navigateTo(targetSection);
            }
            
            // Back button
            if (e.target.matches('[data-action="back"]')) {
                e.preventDefault();
                this.goBack();
            }
        });
        
        // Browser back/forward
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.section) {
                this.navigateTo(e.state.section, false);
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.altKey) {
                switch (e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.goBack();
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.goForward();
                        break;
                }
            }
        });
    }
    
    initializeRouting() {
        // Check URL hash for initial section
        const hash = window.location.hash.slice(1);
        if (hash && this.sections.has(hash)) {
            this.currentSection = hash;
        }
    }
    
    showInitialSection() {
        // Hide all sections initially
        this.sections.forEach(section => {
            section.element.style.display = 'none';
            section.visible = false;
        });
        
        // Show current section
        this.showSection(this.currentSection);
    }
    
    navigateTo(sectionName, addToHistory = true) {
        if (!this.sections.has(sectionName)) {
            console.warn(`Section '${sectionName}' not found`);
            return false;
        }
        
        if (sectionName === this.currentSection) {
            return true; // Already on this section
        }
        
        const fromSection = this.currentSection;
        const toSection = sectionName;
        
        // Add to history
        if (addToHistory) {
            this.addToHistory(fromSection);
            this.updateBrowserHistory(toSection);
        }
        
        // Perform transition
        this.transitionTo(fromSection, toSection);
        
        // Update current section
        this.currentSection = toSection;
        
        // Update navigation state
        this.updateNavigationState();
        
        // Update page title
        this.updatePageTitle(toSection);
        
        // Trigger navigation event
        this.dispatchNavigationEvent(fromSection, toSection);
        
        return true;
    }
    
    transitionTo(fromSection, toSection) {
        const fromElement = this.sections.get(fromSection)?.element;
        const toElement = this.sections.get(toSection)?.element;
        
        if (!toElement) return;
        
        // Prepare target element
        toElement.style.display = 'block';
        toElement.style.opacity = '0';
        toElement.style.transform = 'translateX(20px)';
        
        // Force reflow
        toElement.offsetHeight;
        
        // Start transition
        if (fromElement) {
            fromElement.style.transition = `all ${this.transitionDuration}ms ease`;
            fromElement.style.opacity = '0';
            fromElement.style.transform = 'translateX(-20px)';
        }
        
        toElement.style.transition = `all ${this.transitionDuration}ms ease`;
        toElement.style.opacity = '1';
        toElement.style.transform = 'translateX(0)';
        
        // Clean up after transition
        setTimeout(() => {
            if (fromElement) {
                fromElement.style.display = 'none';
                fromElement.style.transition = '';
                fromElement.style.transform = '';
                this.sections.get(fromSection).visible = false;
            }
            
            toElement.style.transition = '';
            toElement.style.transform = '';
            this.sections.get(toSection).visible = true;
            
            // Focus management
            this.manageFocus(toSection);
            
        }, this.transitionDuration);
    }
    
    showSection(sectionName) {
        const section = this.sections.get(sectionName);
        if (section) {
            section.element.style.display = 'block';
            section.element.style.opacity = '1';
            section.visible = true;
            this.manageFocus(sectionName);
        }
    }
    
    manageFocus(sectionName) {
        const section = this.sections.get(sectionName);
        if (!section) return;
        
        // Find first focusable element
        const focusableElements = section.element.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        } else {
            // Focus the section itself if no focusable elements
            section.element.setAttribute('tabindex', '-1');
            section.element.focus();
        }
    }
    
    addToHistory(section) {
        if (this.history.length === 0 || this.history[this.history.length - 1] !== section) {
            this.history.push(section);
            
            // Limit history size
            if (this.history.length > this.maxHistory) {
                this.history.shift();
            }
        }
    }
    
    updateBrowserHistory(section) {
        const state = { section };
        const title = this.sections.get(section)?.title || section;
        const url = `#${section}`;
        
        history.pushState(state, title, url);
    }
    
    updateNavigationState() {
        // Update active navigation links
        document.querySelectorAll('[data-navigate]').forEach(link => {
            const targetSection = link.dataset.navigate;
            if (targetSection === this.currentSection) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            } else {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            }
        });
        
        // Update back button state
        const backButtons = document.querySelectorAll('[data-action="back"]');
        backButtons.forEach(button => {
            button.disabled = this.history.length === 0;
        });
        
        // Update breadcrumbs
        this.updateBreadcrumbs();
    }
    
    updateBreadcrumbs() {
        const breadcrumbContainer = document.querySelector('.breadcrumbs');
        if (!breadcrumbContainer) return;
        
        const breadcrumbs = [];
        
        // Always include home
        if (this.currentSection !== 'home') {
            breadcrumbs.push({
                name: 'home',
                title: 'Home',
                current: false
            });
        }
        
        // Add current section
        const currentSectionData = this.sections.get(this.currentSection);
        if (currentSectionData) {
            breadcrumbs.push({
                name: this.currentSection,
                title: currentSectionData.title,
                current: true
            });
        }
        
        // Render breadcrumbs
        breadcrumbContainer.innerHTML = breadcrumbs.map((crumb, index) => {
            if (crumb.current) {
                return `<span class="breadcrumb-current">${crumb.title}</span>`;
            } else {
                return `<a href="#${crumb.name}" class="breadcrumb-link" data-section="${crumb.name}">${crumb.title}</a>`;
            }
        }).join(' <span class="breadcrumb-separator">›</span> ');
    }
    
    updatePageTitle(section) {
        const sectionData = this.sections.get(section);
        if (sectionData) {
            document.title = `${sectionData.title} - Path2Learning`;
        }
    }
    
    goBack() {
        if (this.history.length > 0) {
            const previousSection = this.history.pop();
            this.navigateTo(previousSection, false);
        }
    }
    
    goForward() {
        // Browser handles forward navigation
        history.forward();
    }
    
    getCurrentSection() {
        return this.currentSection;
    }
    
    getSectionHistory() {
        return [...this.history];
    }
    
    isCurrentSection(sectionName) {
        return this.currentSection === sectionName;
    }
    
    getAvailableSections() {
        return Array.from(this.sections.keys());
    }
    
    dispatchNavigationEvent(fromSection, toSection) {
        document.dispatchEvent(new CustomEvent('navigation-changed', {
            detail: {
                from: fromSection,
                to: toSection,
                timestamp: new Date().toISOString()
            }
        }));
    }
    
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    // Utility method for smooth scrolling within sections
    scrollToElement(selector, section = null) {
        const targetSection = section || this.currentSection;
        const sectionElement = this.sections.get(targetSection)?.element;
        
        if (sectionElement) {
            const targetElement = sectionElement.querySelector(selector);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                return true;
            }
        }
        return false;
    }
    
    // Method to preload sections for better performance
    preloadSection(sectionName) {
        const section = this.sections.get(sectionName);
        if (section && !section.preloaded) {
            // Trigger any lazy loading or data fetching
            const preloadEvent = new CustomEvent('section-preload', {
                detail: { section: sectionName }
            });
            section.element.dispatchEvent(preloadEvent);
            section.preloaded = true;
        }
    }
    
    // Method to get section statistics
    getNavigationStats() {
        return {
            totalSections: this.sections.size,
            currentSection: this.currentSection,
            historyLength: this.history.length,
            availableSections: this.getAvailableSections()
        };
    }
}