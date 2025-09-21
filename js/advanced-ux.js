// Advanced UX Features for Path2Learning Platform
// Provides keyboard shortcuts, accessibility, offline support, mobile optimization, and performance enhancements

class AdvancedUXFeatures {
    constructor(progressTracker) {
        this.progressTracker = progressTracker;
        this.keyboardShortcuts = {};
        this.offlineCache = null;
        this.performanceObserver = null;
        this.touchGestures = {};
        this.resizeObserver = null;
        
        this.initializeFeatures();
    }

    initializeFeatures() {
        this.setupKeyboardShortcuts();
        this.enhanceAccessibility();
        this.setupOfflineSupport();
        this.optimizeMobile();
        this.implementPerformanceEnhancements();
        this.createAdvancedNotifications();
        this.setupHelpSystem();
    }

    setupKeyboardShortcuts() {
        this.keyboardShortcuts = {
            // Navigation
            'ctrl+shift+d': () => this.toggleDashboard(),
            'ctrl+shift+s': () => this.openSearch(),
            'ctrl+shift+t': () => this.openSettings(),
            'ctrl+shift+h': () => this.showHelp(),
            
            // Editor
            'ctrl+s': () => this.saveCurrentWork(),
            'ctrl+shift+f': () => this.formatCode(),
            'ctrl+shift+v': () => this.validateCode(),
            'f11': () => this.toggleFullscreen(),
            
            // Learning
            'ctrl+shift+n': () => this.nextLesson(),
            'ctrl+shift+p': () => this.previousLesson(),
            'ctrl+shift+r': () => this.restartCurrent(),
            'esc': () => this.closeModals(),
            
            // Accessibility
            'ctrl+shift+plus': () => this.increaseFontSize(),
            'ctrl+shift+minus': () => this.decreaseFontSize(),
            'ctrl+shift+0': () => this.resetFontSize(),
            'ctrl+shift+c': () => this.toggleHighContrast(),
            
            // Advanced
            'ctrl+shift+k': () => this.showKeyboardShortcuts(),
            'ctrl+shift+e': () => this.exportProgress(),
            'ctrl+shift+i': () => this.toggleDebugInfo()
        };

        // Add keyboard event listener
        document.addEventListener('keydown', (event) => {
            this.handleKeyboardShortcut(event);
        });

        // Create shortcut help overlay
        this.createShortcutHelp();
    }

    handleKeyboardShortcut(event) {
        const key = this.getKeyCombo(event);
        const shortcut = this.keyboardShortcuts[key];
        
        if (shortcut) {
            event.preventDefault();
            event.stopPropagation();
            shortcut();
            
            // Show visual feedback
            this.showShortcutFeedback(key);
        }
    }

    getKeyCombo(event) {
        const parts = [];
        
        if (event.ctrlKey) parts.push('ctrl');
        if (event.shiftKey) parts.push('shift');
        if (event.altKey) parts.push('alt');
        if (event.metaKey) parts.push('meta');
        
        // Handle special keys
        const specialKeys = {
            27: 'esc',
            122: 'f11',
            187: 'plus',
            189: 'minus',
            48: '0'
        };
        
        const key = specialKeys[event.keyCode] || event.key.toLowerCase();
        parts.push(key);
        
        return parts.join('+');
    }

    showShortcutFeedback(shortcut) {
        const feedback = document.createElement('div');
        feedback.className = 'shortcut-feedback';
        feedback.textContent = `⌨️ ${shortcut}`;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.classList.add('fade-out');
            setTimeout(() => feedback.remove(), 300);
        }, 1500);
    }

    createShortcutHelp() {
        const helpHTML = `
            <div id="shortcuts-help" class="shortcuts-help" style="display: none;">
                <div class="shortcuts-overlay" onclick="advancedUX.hideKeyboardShortcuts()"></div>
                <div class="shortcuts-panel">
                    <div class="shortcuts-header">
                        <h2>⌨️ Keyboard Shortcuts</h2>
                        <button class="shortcuts-close" onclick="advancedUX.hideKeyboardShortcuts()">×</button>
                    </div>
                    <div class="shortcuts-content">
                        <div class="shortcut-category">
                            <h3>🧭 Navigation</h3>
                            <div class="shortcut-list">
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>
                                    <span>Toggle Dashboard</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
                                    <span>Open Search</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd>
                                    <span>Open Settings</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>
                                    <span>Show Help</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="shortcut-category">
                            <h3>💻 Editor</h3>
                            <div class="shortcut-list">
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>S</kbd>
                                    <span>Save Code</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd>
                                    <span>Format Code</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd>
                                    <span>Validate Code</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>F11</kbd>
                                    <span>Toggle Fullscreen</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="shortcut-category">
                            <h3>📚 Learning</h3>
                            <div class="shortcut-list">
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>
                                    <span>Next Lesson</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>
                                    <span>Previous Lesson</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd>
                                    <span>Restart Current</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Esc</kbd>
                                    <span>Close Modals</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="shortcut-category">
                            <h3>♿ Accessibility</h3>
                            <div class="shortcut-list">
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>+</kbd>
                                    <span>Increase Font Size</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>-</kbd>
                                    <span>Decrease Font Size</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>0</kbd>
                                    <span>Reset Font Size</span>
                                </div>
                                <div class="shortcut-item">
                                    <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>
                                    <span>Toggle High Contrast</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', helpHTML);
    }

    enhanceAccessibility() {
        // Add ARIA labels and roles
        this.addAccessibilityLabels();
        
        // Implement focus management
        this.setupFocusManagement();
        
        // Add skip links
        this.addSkipLinks();
        
        // Enhance screen reader support
        this.enhanceScreenReaderSupport();
        
        // Implement high contrast mode
        this.setupHighContrastMode();
    }

    addAccessibilityLabels() {
        // Add missing ARIA labels to interactive elements
        const elements = [
            { selector: '[onclick]', role: 'button' },
            { selector: '.nav-item', role: 'menuitem' },
            { selector: '.tutorial-step', role: 'tab' },
            { selector: '.progress-bar', role: 'progressbar' }
        ];
        
        elements.forEach(({ selector, role }) => {
            document.querySelectorAll(selector).forEach(el => {
                if (!el.getAttribute('role')) {
                    el.setAttribute('role', role);
                }
                if (!el.getAttribute('tabindex') && role === 'button') {
                    el.setAttribute('tabindex', '0');
                }
            });
        });
    }

    setupFocusManagement() {
        // Trap focus in modals
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                const activeModal = document.querySelector('.modal:not([style*="display: none"])');
                if (activeModal) {
                    this.trapFocus(event, activeModal);
                }
            }
        });
        
        // Manage focus on route changes
        this.setupFocusOnRouteChange();
    }

    trapFocus(event, container) {
        const focusableElements = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                event.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                event.preventDefault();
            }
        }
    }

    addSkipLinks() {
        const skipLinks = document.createElement('div');
        skipLinks.className = 'skip-links';
        skipLinks.innerHTML = `
            <a href="#main-content" class="skip-link">Skip to main content</a>
            <a href="#navigation" class="skip-link">Skip to navigation</a>
            <a href="#search" class="skip-link">Skip to search</a>
        `;
        
        document.body.insertBefore(skipLinks, document.body.firstChild);
    }

    setupOfflineSupport() {
        // Register service worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                    this.serviceWorkerRegistration = registration;
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        }
        
        // Monitor online/offline status
        this.setupOfflineDetection();
        
        // Cache critical resources
        this.cacheResources();
        
        // Create offline indicator
        this.createOfflineIndicator();
    }

    setupOfflineDetection() {
        const updateOnlineStatus = () => {
            const isOnline = navigator.onLine;
            document.body.classList.toggle('offline', !isOnline);
            
            const indicator = document.getElementById('offline-indicator');
            if (indicator) {
                indicator.style.display = isOnline ? 'none' : 'block';
            }
            
            this.showConnectionStatus(isOnline);
        };
        
        window.addEventListener('online', updateOnlineStatus);
        window.addEventListener('offline', updateOnlineStatus);
        updateOnlineStatus();
    }

    createOfflineIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'offline-indicator';
        indicator.className = 'offline-indicator';
        indicator.innerHTML = `
            <div class="offline-content">
                <span class="offline-icon">📡</span>
                <span class="offline-text">You're offline. Some features may be limited.</span>
                <button class="offline-retry" onclick="location.reload()">Retry Connection</button>
            </div>
        `;
        
        document.body.appendChild(indicator);
    }

    cacheResources() {
        const resourcesToCache = [
            '/',
            '/index.html',
            '/css/main.css',
            '/js/app.js',
            '/js/progress-tracker.js',
            '/js/tutorial-engine.js',
            '/js/lab-environment.js',
            '/manifest.json'
        ];
        
        if ('caches' in window) {
            caches.open('learning-platform-v1').then(cache => {
                return cache.addAll(resourcesToCache);
            });
        }
    }

    optimizeMobile() {
        // Add viewport meta tag if missing
        if (!document.querySelector('meta[name="viewport"]')) {
            const viewport = document.createElement('meta');
            viewport.name = 'viewport';
            viewport.content = 'width=device-width, initial-scale=1';
            document.head.appendChild(viewport);
        }
        
        // Setup touch gestures
        this.setupTouchGestures();
        
        // Optimize for mobile performance
        this.optimizeMobilePerformance();
        
        // Add mobile-specific styles
        this.addMobileStyles();
        
        // Setup responsive navigation
        this.setupMobileNavigation();
    }

    setupTouchGestures() {
        let touchStartX = 0;
        let touchStartY = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            
            // Horizontal swipe
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    this.handleSwipeRight();
                } else {
                    this.handleSwipeLeft();
                }
            }
            
            // Vertical swipe
            if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 50) {
                if (deltaY > 0) {
                    this.handleSwipeDown();
                } else {
                    this.handleSwipeUp();
                }
            }
        });
    }

    handleSwipeRight() {
        // Go to previous lesson/section
        this.previousLesson();
    }

    handleSwipeLeft() {
        // Go to next lesson/section
        this.nextLesson();
    }

    handleSwipeDown() {
        // Close modal or expand content
        this.closeModals();
    }

    handleSwipeUp() {
        // Show navigation or compress content
        if (window.innerWidth <= 768) {
            this.toggleMobileNav();
        }
    }

    implementPerformanceEnhancements() {
        // Implement lazy loading
        this.setupLazyLoading();
        
        // Add performance monitoring
        this.setupPerformanceMonitoring();
        
        // Optimize images
        this.optimizeImages();
        
        // Setup intersection observer for animations
        this.setupIntersectionObserver();
        
        // Debounce resize events
        this.setupResizeHandling();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    setupPerformanceMonitoring() {
        if ('PerformanceObserver' in window) {
            const perfObserver = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.entryType === 'measure') {
                        console.log(`Performance: ${entry.name} took ${entry.duration.toFixed(2)}ms`);
                    }
                }
            });
            
            perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
            this.performanceObserver = perfObserver;
        }
    }

    setupIntersectionObserver() {
        const animatedElements = document.querySelectorAll('[data-animate]');
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                } else {
                    entry.target.classList.remove('animate-in');
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => animationObserver.observe(el));
    }

    createAdvancedNotifications() {
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
        
        // Setup push notifications
        this.setupPushNotifications();
        
        // Create smart notification system
        this.setupSmartNotifications();
    }

    setupSmartNotifications() {
        // Learning reminders
        this.setupLearningReminders();
        
        // Achievement celebrations
        this.setupAchievementNotifications();
        
        // Progress milestones
        this.setupProgressNotifications();
    }

    setupHelpSystem() {
        // Create contextual help
        this.createContextualHelp();
        
        // Add interactive tour
        this.setupInteractiveTour();
        
        // Create FAQ system
        this.createFAQSystem();
    }

    createContextualHelp() {
        const helpButton = document.createElement('button');
        helpButton.className = 'help-button';
        helpButton.innerHTML = '❓';
        helpButton.title = 'Get Help (Ctrl+Shift+H)';
        helpButton.onclick = () => this.showContextualHelp();
        
        document.body.appendChild(helpButton);
    }

    setupInteractiveTour() {
        // Implementation for guided tour of the platform
        this.tourSteps = [
            {
                target: '.hero',
                content: 'Welcome to Path2Learning! This is your learning dashboard.',
                position: 'bottom'
            },
            {
                target: '.nav-item[data-section="editor"]',
                content: 'Use the Code Editor to practice Terraform configurations.',
                position: 'bottom'
            },
            {
                target: '.nav-item[data-section="tutorials"]',
                content: 'Interactive tutorials guide you through concepts step-by-step.',
                position: 'bottom'
            },
            {
                target: '.nav-item[data-section="labs"]',
                content: 'Hands-on labs provide real-world practice scenarios.',
                position: 'bottom'
            }
        ];
    }

    // Shortcut implementations
    toggleDashboard() {
        const dashboardSection = document.querySelector('.nav-item[data-section="dashboard"]');
        if (dashboardSection) dashboardSection.click();
    }

    openSearch() {
        if (window.searchSystem) {
            window.searchSystem.showSearch();
        }
    }

    openSettings() {
        if (window.userSettings) {
            window.userSettings.showSettings();
        }
    }

    showHelp() {
        this.showKeyboardShortcuts();
    }

    saveCurrentWork() {
        if (window.editor && window.editor.save) {
            window.editor.save();
        }
    }

    formatCode() {
        if (window.editor && window.editor.format) {
            window.editor.format();
        }
    }

    validateCode() {
        if (window.editor && window.editor.validateContent) {
            window.editor.validateContent();
        }
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }

    nextLesson() {
        // Implementation for next lesson navigation
        const event = new CustomEvent('navigation:next');
        document.dispatchEvent(event);
    }

    previousLesson() {
        // Implementation for previous lesson navigation
        const event = new CustomEvent('navigation:previous');
        document.dispatchEvent(event);
    }

    restartCurrent() {
        // Implementation for restarting current lesson
        const event = new CustomEvent('lesson:restart');
        document.dispatchEvent(event);
    }

    closeModals() {
        // Close any open modals
        document.querySelectorAll('.modal, .panel').forEach(modal => {
            if (modal.style.display !== 'none') {
                const closeBtn = modal.querySelector('.close, .modal-close, [onclick*="close"]');
                if (closeBtn) closeBtn.click();
            }
        });
    }

    increaseFontSize() {
        const current = parseFloat(getComputedStyle(document.documentElement).fontSize);
        document.documentElement.style.fontSize = Math.min(current + 2, 24) + 'px';
    }

    decreaseFontSize() {
        const current = parseFloat(getComputedStyle(document.documentElement).fontSize);
        document.documentElement.style.fontSize = Math.max(current - 2, 12) + 'px';
    }

    resetFontSize() {
        document.documentElement.style.fontSize = '16px';
    }

    toggleHighContrast() {
        document.body.classList.toggle('high-contrast');
    }

    showKeyboardShortcuts() {
        document.getElementById('shortcuts-help').style.display = 'flex';
    }

    hideKeyboardShortcuts() {
        document.getElementById('shortcuts-help').style.display = 'none';
    }

    exportProgress() {
        if (window.userSettings && window.userSettings.exportData) {
            window.userSettings.exportData('progress');
        }
    }

    toggleDebugInfo() {
        document.body.classList.toggle('debug-mode');
        
        if (document.body.classList.contains('debug-mode')) {
            this.showDebugInfo();
        } else {
            this.hideDebugInfo();
        }
    }

    showDebugInfo() {
        const debugPanel = document.createElement('div');
        debugPanel.id = 'debug-panel';
        debugPanel.className = 'debug-panel';
        debugPanel.innerHTML = `
            <div class="debug-header">
                <h3>🔧 Debug Information</h3>
                <button onclick="advancedUX.hideDebugInfo()">×</button>
            </div>
            <div class="debug-content">
                <div class="debug-section">
                    <h4>Performance</h4>
                    <div id="debug-performance">Loading...</div>
                </div>
                <div class="debug-section">
                    <h4>Memory Usage</h4>
                    <div id="debug-memory">Loading...</div>
                </div>
                <div class="debug-section">
                    <h4>Local Storage</h4>
                    <div id="debug-storage">Loading...</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(debugPanel);
        this.updateDebugInfo();
    }

    hideDebugInfo() {
        const debugPanel = document.getElementById('debug-panel');
        if (debugPanel) debugPanel.remove();
    }

    updateDebugInfo() {
        if (!document.getElementById('debug-panel')) return;
        
        // Performance info
        const perfInfo = performance.getEntriesByType('navigation')[0];
        document.getElementById('debug-performance').innerHTML = `
            <div>Load Time: ${(perfInfo.loadEventEnd - perfInfo.navigationStart).toFixed(2)}ms</div>
            <div>DOM Ready: ${(perfInfo.domContentLoadedEventEnd - perfInfo.navigationStart).toFixed(2)}ms</div>
        `;
        
        // Memory info
        if (performance.memory) {
            const memory = performance.memory;
            document.getElementById('debug-memory').innerHTML = `
                <div>Used: ${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB</div>
                <div>Total: ${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB</div>
                <div>Limit: ${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB</div>
            `;
        }
        
        // Storage info
        const storageSize = JSON.stringify(localStorage).length;
        document.getElementById('debug-storage').innerHTML = `
            <div>Size: ${(storageSize / 1024).toFixed(2)} KB</div>
            <div>Items: ${localStorage.length}</div>
        `;
    }

    showConnectionStatus(isOnline) {
        const message = isOnline ? 'Connection restored!' : 'You are offline';
        const type = isOnline ? 'success' : 'warning';
        
        if (window.showNotification) {
            window.showNotification(message, type);
        }
    }

    addAdvancedStyles() {
        if (document.getElementById('advanced-ux-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'advanced-ux-styles';
        styles.textContent = `
            /* Keyboard shortcut feedback */
            .shortcut-feedback {
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 6px;
                font-family: monospace;
                font-size: 0.9rem;
                z-index: 10001;
                animation: shortcut-appear 0.3s ease;
            }
            
            .shortcut-feedback.fade-out {
                animation: shortcut-disappear 0.3s ease;
            }
            
            @keyframes shortcut-appear {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes shortcut-disappear {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(-10px); }
            }
            
            /* Shortcuts help */
            .shortcuts-help {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10002;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .shortcuts-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .shortcuts-panel {
                position: relative;
                background: white;
                border-radius: 12px;
                width: 90%;
                max-width: 800px;
                max-height: 80vh;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
            }
            
            .shortcuts-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                background: linear-gradient(135deg, #2563eb, #3b82f6);
                color: white;
            }
            
            .shortcuts-header h2 {
                margin: 0;
            }
            
            .shortcuts-close {
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                opacity: 0.8;
                transition: opacity 0.2s;
            }
            
            .shortcuts-close:hover {
                opacity: 1;
            }
            
            .shortcuts-content {
                padding: 2rem;
                max-height: 60vh;
                overflow-y: auto;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 2rem;
            }
            
            .shortcut-category h3 {
                margin: 0 0 1rem 0;
                color: #1e293b;
                border-bottom: 2px solid #e2e8f0;
                padding-bottom: 0.5rem;
            }
            
            .shortcut-list {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
            }
            
            .shortcut-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.75rem;
                background: #f8fafc;
                border-radius: 6px;
                border: 1px solid #e2e8f0;
            }
            
            .shortcut-item kbd {
                background: #374151;
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                font-family: monospace;
                margin: 0 0.25rem;
            }
            
            .shortcut-item span {
                color: #64748b;
                font-size: 0.9rem;
            }
            
            /* Skip links */
            .skip-links {
                position: absolute;
                top: -100px;
                left: 0;
                z-index: 10003;
            }
            
            .skip-link {
                display: block;
                background: #2563eb;
                color: white;
                padding: 0.5rem 1rem;
                text-decoration: none;
                border-radius: 0 0 6px 0;
                transition: top 0.3s;
            }
            
            .skip-link:focus {
                top: 0;
            }
            
            /* Offline indicator */
            .offline-indicator {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                background: #f59e0b;
                color: white;
                padding: 0.75rem;
                text-align: center;
                z-index: 10000;
                display: none;
            }
            
            .offline-content {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 1rem;
                font-size: 0.9rem;
            }
            
            .offline-retry {
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 4px;
                cursor: pointer;
                font-size: 0.8rem;
            }
            
            .offline-retry:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            /* Help button */
            .help-button {
                position: fixed;
                bottom: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background: #2563eb;
                color: white;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
                transition: all 0.3s;
                z-index: 1000;
            }
            
            .help-button:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 20px rgba(37, 99, 235, 0.4);
            }
            
            /* Debug panel */
            .debug-panel {
                position: fixed;
                top: 20px;
                left: 20px;
                width: 300px;
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                z-index: 10000;
                font-size: 0.9rem;
            }
            
            .debug-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                background: #f8fafc;
                border-bottom: 1px solid #e2e8f0;
                border-radius: 8px 8px 0 0;
            }
            
            .debug-header h3 {
                margin: 0;
                font-size: 1rem;
                color: #374151;
            }
            
            .debug-header button {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: #64748b;
            }
            
            .debug-content {
                padding: 1rem;
            }
            
            .debug-section {
                margin-bottom: 1rem;
            }
            
            .debug-section h4 {
                margin: 0 0 0.5rem 0;
                color: #374151;
                font-size: 0.9rem;
            }
            
            .debug-section div {
                font-family: monospace;
                font-size: 0.8rem;
                color: #64748b;
                line-height: 1.4;
            }
            
            /* High contrast mode */
            .high-contrast {
                filter: contrast(1.5) !important;
            }
            
            .high-contrast * {
                border-color: #000 !important;
                background: #fff !important;
                color: #000 !important;
            }
            
            .high-contrast .btn-primary,
            .high-contrast .btn-success {
                background: #000 !important;
                color: #fff !important;
            }
            
            /* Reduced motion */
            .reduced-motion *,
            .reduced-motion *::before,
            .reduced-motion *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
            
            /* Mobile optimizations */
            @media (max-width: 768px) {
                .shortcuts-content {
                    grid-template-columns: 1fr;
                    gap: 1rem;
                    padding: 1rem;
                }
                
                .shortcut-item {
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 0.5rem;
                }
                
                .help-button {
                    bottom: 80px;
                    right: 15px;
                    width: 45px;
                    height: 45px;
                    font-size: 1rem;
                }
                
                .debug-panel {
                    top: 10px;
                    left: 10px;
                    right: 10px;
                    width: auto;
                }
                
                .offline-content {
                    flex-direction: column;
                    gap: 0.5rem;
                }
            }
            
            /* Dark theme support */
            [data-theme="dark"] .shortcuts-panel {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .shortcut-category h3 {
                color: #e2e8f0;
                border-color: #475569;
            }
            
            [data-theme="dark"] .shortcut-item {
                background: #334155;
                border-color: #475569;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .debug-panel {
                background: #1e293b;
                border-color: #475569;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .debug-header {
                background: #334155;
                border-color: #475569;
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Wait for other systems to initialize first
    setTimeout(() => {
        window.advancedUX = new AdvancedUXFeatures(window.progressTracker);
        window.advancedUX.addAdvancedStyles();
        console.log('✅ Advanced UX features initialized');
    }, 1000);
});

// Export for use
window.AdvancedUXFeatures = AdvancedUXFeatures;