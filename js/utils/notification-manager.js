// Notification Manager for user feedback
export class NotificationManager {
    constructor() {
        this.notifications = [];
        this.container = null;
        this.maxNotifications = 5;
        this.defaultDuration = 4000;
        this.positions = {
            'top-right': { top: '20px', right: '20px' },
            'top-left': { top: '20px', left: '20px' },
            'bottom-right': { bottom: '20px', right: '20px' },
            'bottom-left': { bottom: '20px', left: '20px' },
            'top-center': { top: '20px', left: '50%', transform: 'translateX(-50%)' }
        };
        this.currentPosition = 'top-right';
    }
    
    init() {
        this.createContainer();
        this.setupEventListeners();
        this.setupStyles();
    }
    
    createContainer() {
        this.container = document.createElement('div');
        this.container.id = 'notification-container';
        this.container.className = 'notification-container';
        this.setPosition(this.currentPosition);
        document.body.appendChild(this.container);
    }
    
    setupEventListeners() {
        // Listen for notification events
        document.addEventListener('show-notification', (e) => {
            this.show(e.detail.message, e.detail.type, e.detail.duration);
        });
        
        document.addEventListener('hide-notification', (e) => {
            if (e.detail.id) {
                this.hide(e.detail.id);
            }
        });
        
        document.addEventListener('clear-notifications', () => {
            this.clearAll();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clearAll();
            }
        });
    }
    
    setupStyles() {
        if (document.getElementById('notification-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification-container {
                position: fixed;
                z-index: 10000;
                pointer-events: none;
                display: flex;
                flex-direction: column;
                gap: 12px;
                max-width: 400px;
            }
            
            .notification {
                pointer-events: all;
                background: var(--card-bg);
                border: 1px solid var(--border-color);
                border-radius: 12px;
                padding: 16px 20px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
                backdrop-filter: blur(16px);
                transform: translateX(100%);
                opacity: 0;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                position: relative;
                overflow: hidden;
                min-width: 300px;
                max-width: 400px;
            }
            
            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .notification.hide {
                transform: translateX(100%);
                opacity: 0;
                margin-top: -60px;
            }
            
            .notification::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 4px;
                background: var(--accent-color);
            }
            
            .notification.success::before {
                background: linear-gradient(90deg, #10b981, #059669);
            }
            
            .notification.error::before {
                background: linear-gradient(90deg, #ef4444, #dc2626);
            }
            
            .notification.warning::before {
                background: linear-gradient(90deg, #f59e0b, #d97706);
            }
            
            .notification.info::before {
                background: linear-gradient(90deg, #3b82f6, #2563eb);
            }
            
            .notification.achievement::before {
                background: linear-gradient(90deg, #8b5cf6, #7c3aed);
            }
            
            .notification-content {
                display: flex;
                align-items: flex-start;
                gap: 12px;
            }
            
            .notification-icon {
                font-size: 20px;
                flex-shrink: 0;
                margin-top: 2px;
            }
            
            .notification-body {
                flex: 1;
                min-width: 0;
            }
            
            .notification-message {
                color: var(--text-primary);
                font-weight: 500;
                font-size: 14px;
                line-height: 1.4;
                margin: 0;
                word-wrap: break-word;
            }
            
            .notification-description {
                color: var(--text-secondary);
                font-size: 13px;
                line-height: 1.3;
                margin: 4px 0 0 0;
            }
            
            .notification-actions {
                display: flex;
                gap: 8px;
                margin-top: 12px;
            }
            
            .notification-action {
                background: none;
                border: 1px solid var(--border-color);
                border-radius: 6px;
                padding: 6px 12px;
                font-size: 12px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
                color: var(--text-primary);
            }
            
            .notification-action:hover {
                background: var(--bg-secondary);
            }
            
            .notification-action.primary {
                background: var(--primary-color);
                color: white;
                border-color: var(--primary-color);
            }
            
            .notification-action.primary:hover {
                background: var(--primary-dark);
            }
            
            .notification-close {
                position: absolute;
                top: 12px;
                right: 12px;
                background: none;
                border: none;
                font-size: 16px;
                cursor: pointer;
                color: var(--text-secondary);
                padding: 4px;
                border-radius: 4px;
                transition: all 0.2s ease;
                opacity: 0.7;
            }
            
            .notification-close:hover {
                opacity: 1;
                background: var(--bg-secondary);
            }
            
            .notification-progress {
                position: absolute;
                bottom: 0;
                left: 0;
                height: 2px;
                background: rgba(255, 255, 255, 0.3);
                transition: width linear;
            }
            
            .notification.success .notification-progress {
                background: #10b981;
            }
            
            .notification.error .notification-progress {
                background: #ef4444;
            }
            
            .notification.warning .notification-progress {
                background: #f59e0b;
            }
            
            .notification.info .notification-progress {
                background: #3b82f6;
            }
            
            .notification.achievement .notification-progress {
                background: #8b5cf6;
            }
            
            @media (max-width: 480px) {
                .notification-container {
                    left: 12px !important;
                    right: 12px !important;
                    max-width: none;
                    transform: none !important;
                }
                
                .notification {
                    min-width: 0;
                    max-width: none;
                }
            }
            
            @media (prefers-reduced-motion: reduce) {
                .notification {
                    transition: opacity 0.2s ease;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    show(message, type = 'info', duration = null, options = {}) {
        const notification = this.createNotification(message, type, duration, options);
        this.addNotification(notification);
        return notification.id;
    }
    
    createNotification(message, type, duration, options) {
        const id = this.generateId();
        const actualDuration = duration || this.defaultDuration;
        
        const notification = {
            id,
            message,
            type,
            duration: actualDuration,
            timestamp: new Date(),
            element: null,
            timer: null,
            progressTimer: null,
            ...options
        };
        
        notification.element = this.createNotificationElement(notification);
        return notification;
    }
    
    createNotificationElement(notification) {
        const element = document.createElement('div');
        element.className = `notification ${notification.type}`;
        element.setAttribute('role', this.getAriaRole(notification.type));
        element.setAttribute('aria-live', notification.type === 'error' ? 'assertive' : 'polite');
        
        const icon = this.getTypeIcon(notification.type);
        
        element.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">${icon}</div>
                <div class="notification-body">
                    <p class="notification-message">${this.escapeHtml(notification.message)}</p>
                    ${notification.description ? `
                        <p class="notification-description">${this.escapeHtml(notification.description)}</p>
                    ` : ''}
                    ${notification.actions ? this.renderActions(notification.actions) : ''}
                </div>
            </div>
            ${!notification.persistent ? `
                <button class="notification-close" aria-label="Close notification">×</button>
                <div class="notification-progress"></div>
            ` : ''}
        `;
        
        // Add event listeners
        this.addNotificationEventListeners(element, notification);
        
        return element;
    }
    
    addNotificationEventListeners(element, notification) {
        // Close button
        const closeBtn = element.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.hide(notification.id);
            });
        }
        
        // Action buttons
        const actionBtns = element.querySelectorAll('.notification-action');
        actionBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                if (notification.actions[index].callback) {
                    notification.actions[index].callback();
                }
                if (notification.actions[index].closeOnClick !== false) {
                    this.hide(notification.id);
                }
            });
        });
        
        // Hover to pause auto-hide
        if (!notification.persistent && notification.duration > 0) {
            element.addEventListener('mouseenter', () => {
                this.pauseAutoHide(notification);
            });
            
            element.addEventListener('mouseleave', () => {
                this.resumeAutoHide(notification);
            });
        }
    }
    
    addNotification(notification) {
        // Remove oldest if at limit
        if (this.notifications.length >= this.maxNotifications) {
            const oldest = this.notifications.shift();
            this.removeNotificationElement(oldest);
        }
        
        this.notifications.push(notification);
        this.container.appendChild(notification.element);
        
        // Trigger show animation
        requestAnimationFrame(() => {
            notification.element.classList.add('show');
        });
        
        // Auto-hide if not persistent
        if (!notification.persistent && notification.duration > 0) {
            this.startAutoHide(notification);
        }
        
        // Trigger callback if provided
        if (notification.onShow) {
            notification.onShow(notification);
        }
    }
    
    startAutoHide(notification) {
        notification.timer = setTimeout(() => {
            this.hide(notification.id);
        }, notification.duration);
        
        // Start progress animation
        if (notification.element.querySelector('.notification-progress')) {
            this.startProgressAnimation(notification);
        }
    }
    
    startProgressAnimation(notification) {
        const progressBar = notification.element.querySelector('.notification-progress');
        if (!progressBar) return;
        
        progressBar.style.width = '100%';
        progressBar.style.transition = `width ${notification.duration}ms linear`;
        
        requestAnimationFrame(() => {
            progressBar.style.width = '0%';
        });
    }
    
    pauseAutoHide(notification) {
        if (notification.timer) {
            clearTimeout(notification.timer);
            notification.timer = null;
        }
        
        const progressBar = notification.element.querySelector('.notification-progress');
        if (progressBar) {
            progressBar.style.animationPlayState = 'paused';
        }
    }
    
    resumeAutoHide(notification) {
        if (!notification.timer && notification.duration > 0) {
            notification.timer = setTimeout(() => {
                this.hide(notification.id);
            }, 1000); // Resume with shorter delay
        }
        
        const progressBar = notification.element.querySelector('.notification-progress');
        if (progressBar) {
            progressBar.style.animationPlayState = 'running';
        }
    }
    
    hide(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (!notification) return;
        
        // Clear timers
        if (notification.timer) {
            clearTimeout(notification.timer);
        }
        
        // Trigger callback
        if (notification.onHide) {
            notification.onHide(notification);
        }
        
        // Remove from array
        const index = this.notifications.indexOf(notification);
        if (index > -1) {
            this.notifications.splice(index, 1);
        }
        
        // Remove element
        this.removeNotificationElement(notification);
    }
    
    removeNotificationElement(notification) {
        if (!notification.element) return;
        
        notification.element.classList.add('hide');
        
        setTimeout(() => {
            if (notification.element.parentNode) {
                notification.element.parentNode.removeChild(notification.element);
            }
        }, 300);
    }
    
    clearAll() {
        this.notifications.forEach(notification => {
            this.removeNotificationElement(notification);
        });
        this.notifications = [];
    }
    
    setPosition(position) {
        if (!this.positions[position]) return;
        
        this.currentPosition = position;
        if (this.container) {
            Object.assign(this.container.style, this.positions[position]);
        }
    }
    
    getTypeIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️',
            achievement: '🏆'
        };
        return icons[type] || icons.info;
    }
    
    getAriaRole(type) {
        return type === 'error' ? 'alert' : 'status';
    }
    
    renderActions(actions) {
        if (!actions || actions.length === 0) return '';
        
        return `
            <div class="notification-actions">
                ${actions.map(action => `
                    <button class="notification-action ${action.primary ? 'primary' : ''}">
                        ${this.escapeHtml(action.text)}
                    </button>
                `).join('')}
            </div>
        `;
    }
    
    generateId() {
        return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    
    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
    
    // Convenience methods
    success(message, duration, options) {
        return this.show(message, 'success', duration, options);
    }
    
    error(message, duration, options) {
        return this.show(message, 'error', duration, options);
    }
    
    warning(message, duration, options) {
        return this.show(message, 'warning', duration, options);
    }
    
    info(message, duration, options) {
        return this.show(message, 'info', duration, options);
    }
    
    achievement(message, duration, options) {
        return this.show(message, 'achievement', duration, options);
    }
    
    // Get current notifications
    getNotifications() {
        return [...this.notifications];
    }
    
    // Get notification count
    getCount() {
        return this.notifications.length;
    }
}