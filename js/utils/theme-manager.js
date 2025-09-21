// Theme Manager for dynamic theme switching
export class ThemeManager {
    constructor() {
        this.currentTheme = 'auto';
        this.themes = {
            light: {
                name: 'Light',
                icon: '☀️'
            },
            dark: {
                name: 'Dark', 
                icon: '🌙'
            },
            auto: {
                name: 'Auto',
                icon: '🌗'
            }
        };
        this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    }
    
    init() {
        this.loadSavedTheme();
        this.applyTheme();
        this.setupEventListeners();
        this.setupThemeToggle();
    }
    
    loadSavedTheme() {
        const saved = localStorage.getItem('preferred-theme');
        if (saved && this.themes[saved]) {
            this.currentTheme = saved;
        }
    }
    
    setupEventListeners() {
        // Listen for system theme changes
        this.mediaQuery.addEventListener('change', () => {
            if (this.currentTheme === 'auto') {
                this.applyTheme();
            }
        });
        
        // Listen for theme toggle clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-theme-toggle]')) {
                this.toggleTheme();
            }
        });
        
        // Keyboard shortcut (Ctrl/Cmd + Shift + T)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }
    
    setupThemeToggle() {
        const toggles = document.querySelectorAll('[data-theme-toggle]');
        toggles.forEach(toggle => {
            this.updateToggleDisplay(toggle);
        });
    }
    
    toggleTheme() {
        const themes = Object.keys(this.themes);
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        
        this.setTheme(themes[nextIndex]);
    }
    
    setTheme(theme) {
        if (!this.themes[theme]) return;
        
        this.currentTheme = theme;
        this.applyTheme();
        this.saveTheme();
        this.updateToggles();
        this.dispatchThemeChange();
    }
    
    applyTheme() {
        const root = document.documentElement;
        let effectiveTheme = this.currentTheme;
        
        if (this.currentTheme === 'auto') {
            effectiveTheme = this.mediaQuery.matches ? 'dark' : 'light';
        }
        
        // Remove existing theme classes
        root.classList.remove('theme-light', 'theme-dark');
        
        // Add new theme class
        root.classList.add(`theme-${effectiveTheme}`);
        
        // Set data attribute for CSS
        root.setAttribute('data-theme', effectiveTheme);
        
        // Update meta theme-color for mobile browsers
        this.updateMetaThemeColor(effectiveTheme);
        
        // Apply theme-specific styles
        this.applyThemeStyles(effectiveTheme);
    }
    
    updateMetaThemeColor(theme) {
        let themeColor = theme === 'dark' ? '#1a1a1a' : '#ffffff';
        
        let metaTheme = document.querySelector('meta[name="theme-color"]');
        if (!metaTheme) {
            metaTheme = document.createElement('meta');
            metaTheme.name = 'theme-color';
            document.head.appendChild(metaTheme);
        }
        metaTheme.content = themeColor;
    }
    
    applyThemeStyles(theme) {
        const root = document.documentElement;
        
        if (theme === 'dark') {
            root.style.setProperty('--bg-primary', '#0f172a');
            root.style.setProperty('--bg-secondary', '#1e293b');
            root.style.setProperty('--bg-tertiary', '#334155');
            root.style.setProperty('--text-primary', '#f8fafc');
            root.style.setProperty('--text-secondary', '#cbd5e1');
            root.style.setProperty('--text-tertiary', '#94a3b8');
            root.style.setProperty('--border-color', '#334155');
            root.style.setProperty('--border-light', '#475569');
            root.style.setProperty('--card-bg', '#1e293b');
            root.style.setProperty('--bg-code', '#0f172a');
            root.style.setProperty('--text-code', '#e2e8f0');
        } else {
            root.style.setProperty('--bg-primary', '#ffffff');
            root.style.setProperty('--bg-secondary', '#f8fafc');
            root.style.setProperty('--bg-tertiary', '#e2e8f0');
            root.style.setProperty('--text-primary', '#0f172a');
            root.style.setProperty('--text-secondary', '#475569');
            root.style.setProperty('--text-tertiary', '#64748b');
            root.style.setProperty('--border-color', '#e2e8f0');
            root.style.setProperty('--border-light', '#f1f5f9');
            root.style.setProperty('--card-bg', '#ffffff');
            root.style.setProperty('--bg-code', '#f8fafc');
            root.style.setProperty('--text-code', '#334155');
        }
    }
    
    saveTheme() {
        localStorage.setItem('preferred-theme', this.currentTheme);
    }
    
    updateToggles() {
        const toggles = document.querySelectorAll('[data-theme-toggle]');
        toggles.forEach(toggle => {
            this.updateToggleDisplay(toggle);
        });
    }
    
    updateToggleDisplay(toggle) {
        const themeInfo = this.themes[this.currentTheme];
        
        // Update button content
        if (toggle.querySelector('.theme-icon')) {
            toggle.querySelector('.theme-icon').textContent = themeInfo.icon;
        }
        
        if (toggle.querySelector('.theme-name')) {
            toggle.querySelector('.theme-name').textContent = themeInfo.name;
        }
        
        // If it's a simple button, update the entire content
        if (!toggle.querySelector('.theme-icon') && !toggle.querySelector('.theme-name')) {
            toggle.innerHTML = `${themeInfo.icon} ${themeInfo.name}`;
        }
        
        // Update aria-label for accessibility
        toggle.setAttribute('aria-label', `Switch to ${this.getNextTheme().name} theme`);
    }
    
    getNextTheme() {
        const themes = Object.keys(this.themes);
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        const nextThemeKey = themes[nextIndex];
        return this.themes[nextThemeKey];
    }
    
    dispatchThemeChange() {
        document.dispatchEvent(new CustomEvent('theme-changed', {
            detail: {
                theme: this.currentTheme,
                effectiveTheme: this.getEffectiveTheme()
            }
        }));
    }
    
    getEffectiveTheme() {
        if (this.currentTheme === 'auto') {
            return this.mediaQuery.matches ? 'dark' : 'light';
        }
        return this.currentTheme;
    }
    
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    getAvailableThemes() {
        return this.themes;
    }
}