// User Settings System for Path2Learning Platform
// Provides user preferences, data management, theme customization, and learning paths

class UserSettings {
    constructor(progressTracker) {
        this.progressTracker = progressTracker;
        this.settings = this.getDefaultSettings();
        this.learningPaths = {};
        this.notifications = [];
        
        this.loadSettings();
        this.loadLearningPaths();
        this.createSettingsInterface();
        this.applySettings();
    }

    getDefaultSettings() {
        return {
            theme: 'auto', // auto, light, dark
            language: 'en',
            notifications: {
                achievements: true,
                progress: true,
                reminders: true,
                email: false
            },
            editor: {
                fontSize: 14,
                tabSize: 2,
                wordWrap: true,
                minimap: true,
                lineNumbers: true,
                autoSave: true,
                theme: 'auto' // follows main theme
            },
            dashboard: {
                compactMode: false,
                showStats: true,
                showAchievements: true,
                showRecentActivity: true,
                animationsEnabled: true
            },
            learning: {
                dailyGoal: 30, // minutes
                preferredDifficulty: 'adaptive', // beginner, intermediate, advanced, adaptive
                autoAdvance: true,
                hintsEnabled: true,
                soundEnabled: false
            },
            privacy: {
                shareProgress: false,
                anonymousAnalytics: true,
                saveHistory: true
            },
            accessibility: {
                reducedMotion: false,
                highContrast: false,
                fontSize: 'normal', // small, normal, large, xlarge
                screenReader: false
            },
            advanced: {
                debugMode: false,
                experimentalFeatures: false,
                apiEndpoint: 'default',
                cacheSize: 100 // MB
            }
        };
    }

    createSettingsInterface() {
        const settingsHTML = `
            <div id="settings-panel" class="settings-panel" style="display: none;">
                <div class="settings-overlay" onclick="userSettings.closeSettings()"></div>
                <div class="settings-container">
                    <div class="settings-header">
                        <h2>⚙️ User Settings</h2>
                        <button class="settings-close" onclick="userSettings.closeSettings()">×</button>
                    </div>
                    
                    <div class="settings-body">
                        <div class="settings-navigation">
                            <div class="settings-nav-item active" data-section="general">
                                🎨 General
                            </div>
                            <div class="settings-nav-item" data-section="editor">
                                💻 Editor
                            </div>
                            <div class="settings-nav-item" data-section="learning">
                                📚 Learning
                            </div>
                            <div class="settings-nav-item" data-section="notifications">
                                🔔 Notifications
                            </div>
                            <div class="settings-nav-item" data-section="accessibility">
                                ♿ Accessibility
                            </div>
                            <div class="settings-nav-item" data-section="privacy">
                                🔒 Privacy
                            </div>
                            <div class="settings-nav-item" data-section="data">
                                💾 Data Management
                            </div>
                            <div class="settings-nav-item" data-section="advanced">
                                🔧 Advanced
                            </div>
                        </div>
                        
                        <div class="settings-content">
                            <!-- General Settings -->
                            <div class="settings-section active" data-section="general">
                                <h3>🎨 General Settings</h3>
                                
                                <div class="setting-item">
                                    <label for="theme-select">Theme</label>
                                    <select id="theme-select">
                                        <option value="auto">Auto (System)</option>
                                        <option value="light">Light</option>
                                        <option value="dark">Dark</option>
                                    </select>
                                    <small>Choose your preferred color theme</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="language-select">Language</label>
                                    <select id="language-select">
                                        <option value="en">English</option>
                                        <option value="es">Español</option>
                                        <option value="fr">Français</option>
                                        <option value="de">Deutsch</option>
                                    </select>
                                    <small>Interface language</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="animations-enabled"> Enable animations
                                    </label>
                                    <small>Show smooth animations and transitions</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="compact-mode"> Compact mode
                                    </label>
                                    <small>Use more compact layouts to fit more content</small>
                                </div>
                            </div>
                            
                            <!-- Editor Settings -->
                            <div class="settings-section" data-section="editor">
                                <h3>💻 Editor Settings</h3>
                                
                                <div class="setting-item">
                                    <label for="editor-font-size">Font Size</label>
                                    <input type="range" id="editor-font-size" min="10" max="24" step="1">
                                    <span id="font-size-value">14px</span>
                                    <small>Adjust code editor font size</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="editor-tab-size">Tab Size</label>
                                    <select id="editor-tab-size">
                                        <option value="2">2 spaces</option>
                                        <option value="4">4 spaces</option>
                                        <option value="8">8 spaces</option>
                                    </select>
                                    <small>Number of spaces for indentation</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="editor-word-wrap"> Word wrap
                                    </label>
                                    <small>Wrap long lines in the editor</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="editor-minimap"> Show minimap
                                    </label>
                                    <small>Display minimap overview of the code</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="editor-line-numbers"> Line numbers
                                    </label>
                                    <small>Show line numbers in the editor</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="editor-auto-save"> Auto-save
                                    </label>
                                    <small>Automatically save code changes</small>
                                </div>
                            </div>
                            
                            <!-- Learning Settings -->
                            <div class="settings-section" data-section="learning">
                                <h3>📚 Learning Preferences</h3>
                                
                                <div class="setting-item">
                                    <label for="daily-goal">Daily Learning Goal</label>
                                    <input type="range" id="daily-goal" min="15" max="120" step="15">
                                    <span id="daily-goal-value">30 minutes</span>
                                    <small>Target learning time per day</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="preferred-difficulty">Preferred Difficulty</label>
                                    <select id="preferred-difficulty">
                                        <option value="adaptive">Adaptive</option>
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </select>
                                    <small>Default difficulty level for recommendations</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="auto-advance"> Auto-advance lessons
                                    </label>
                                    <small>Automatically move to next lesson when completing current one</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="hints-enabled"> Enable hints
                                    </label>
                                    <small>Show helpful hints during tutorials and labs</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="sound-enabled"> Sound effects
                                    </label>
                                    <small>Play sound effects for achievements and notifications</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="learning-path-select">Learning Path</label>
                                    <select id="learning-path-select">
                                        <option value="custom">Custom Path</option>
                                        <option value="beginner-track">Beginner Track</option>
                                        <option value="infrastructure-track">Infrastructure Track</option>
                                        <option value="advanced-track">Advanced Track</option>
                                    </select>
                                    <button id="customize-path-btn" class="btn btn-secondary">Customize</button>
                                    <small>Choose your learning path or create a custom one</small>
                                </div>
                            </div>
                            
                            <!-- Notifications Settings -->
                            <div class="settings-section" data-section="notifications">
                                <h3>🔔 Notifications</h3>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="achievement-notifications"> Achievement notifications
                                    </label>
                                    <small>Get notified when earning achievements</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="progress-notifications"> Progress notifications
                                    </label>
                                    <small>Get notified about learning progress milestones</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="reminder-notifications"> Learning reminders
                                    </label>
                                    <small>Remind me to continue learning</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="email-notifications"> Email notifications
                                    </label>
                                    <small>Send notifications via email</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="notification-frequency">Reminder Frequency</label>
                                    <select id="notification-frequency">
                                        <option value="never">Never</option>
                                        <option value="daily">Daily</option>
                                        <option value="weekly">Weekly</option>
                                        <option value="custom">Custom</option>
                                    </select>
                                    <small>How often to send learning reminders</small>
                                </div>
                            </div>
                            
                            <!-- Accessibility Settings -->
                            <div class="settings-section" data-section="accessibility">
                                <h3>♿ Accessibility</h3>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="reduced-motion"> Reduce motion
                                    </label>
                                    <small>Minimize animations and motion effects</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="high-contrast"> High contrast
                                    </label>
                                    <small>Use higher contrast colors for better visibility</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="accessibility-font-size">Interface Font Size</label>
                                    <select id="accessibility-font-size">
                                        <option value="small">Small</option>
                                        <option value="normal">Normal</option>
                                        <option value="large">Large</option>
                                        <option value="xlarge">Extra Large</option>
                                    </select>
                                    <small>Adjust overall interface font size</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="screen-reader"> Screen reader optimization
                                    </label>
                                    <small>Optimize interface for screen readers</small>
                                </div>
                            </div>
                            
                            <!-- Privacy Settings -->
                            <div class="settings-section" data-section="privacy">
                                <h3>🔒 Privacy & Data</h3>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="share-progress"> Share progress publicly
                                    </label>
                                    <small>Allow others to see your learning progress</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="anonymous-analytics"> Anonymous analytics
                                    </label>
                                    <small>Help improve the platform by sharing anonymous usage data</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="save-history"> Save learning history
                                    </label>
                                    <small>Keep track of your learning history and progress</small>
                                </div>
                                
                                <div class="setting-item">
                                    <button id="clear-data-btn" class="btn btn-danger">Clear All Data</button>
                                    <small>Remove all locally stored data including progress</small>
                                </div>
                            </div>
                            
                            <!-- Data Management -->
                            <div class="settings-section" data-section="data">
                                <h3>💾 Data Management</h3>
                                
                                <div class="setting-item">
                                    <label>Export Data</label>
                                    <div class="data-export-buttons">
                                        <button id="export-progress-btn" class="btn btn-primary">Export Progress</button>
                                        <button id="export-settings-btn" class="btn btn-primary">Export Settings</button>
                                        <button id="export-all-btn" class="btn btn-primary">Export All</button>
                                    </div>
                                    <small>Download your data for backup or transfer</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="import-data-file">Import Data</label>
                                    <input type="file" id="import-data-file" accept=".json">
                                    <button id="import-data-btn" class="btn btn-secondary">Import</button>
                                    <small>Restore data from a previous export</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>Storage Usage</label>
                                    <div id="storage-usage" class="storage-info">
                                        Calculating...
                                    </div>
                                    <button id="clear-cache-btn" class="btn btn-secondary">Clear Cache</button>
                                    <small>View and manage local storage usage</small>
                                </div>
                            </div>
                            
                            <!-- Advanced Settings -->
                            <div class="settings-section" data-section="advanced">
                                <h3>🔧 Advanced Settings</h3>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="debug-mode"> Debug mode
                                    </label>
                                    <small>Enable debugging features and console logging</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label>
                                        <input type="checkbox" id="experimental-features"> Experimental features
                                    </label>
                                    <small>Enable beta features (may be unstable)</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="api-endpoint">API Endpoint</label>
                                    <select id="api-endpoint">
                                        <option value="default">Default</option>
                                        <option value="staging">Staging</option>
                                        <option value="custom">Custom</option>
                                    </select>
                                    <input type="url" id="custom-endpoint" placeholder="https://api.example.com" style="display: none;">
                                    <small>Choose API endpoint for data synchronization</small>
                                </div>
                                
                                <div class="setting-item">
                                    <label for="cache-size">Cache Size</label>
                                    <input type="range" id="cache-size" min="50" max="500" step="50">
                                    <span id="cache-size-value">100 MB</span>
                                    <small>Maximum local cache size for offline content</small>
                                </div>
                                
                                <div class="setting-item">
                                    <button id="reset-settings-btn" class="btn btn-danger">Reset to Defaults</button>
                                    <small>Reset all settings to their default values</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-footer">
                        <button id="save-settings-btn" class="btn btn-primary">Save Settings</button>
                        <button id="cancel-settings-btn" class="btn btn-secondary" onclick="userSettings.closeSettings()">Cancel</button>
                    </div>
                </div>
            </div>
            
            <!-- Learning Path Customization Modal -->
            <div id="learning-path-modal" class="learning-path-modal" style="display: none;">
                <div class="modal-overlay" onclick="userSettings.closeLearningPathModal()"></div>
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>🎯 Customize Learning Path</h2>
                        <button class="modal-close" onclick="userSettings.closeLearningPathModal()">×</button>
                    </div>
                    <div class="modal-body">
                        <div id="learning-path-builder">
                            <!-- Learning path builder will be populated here -->
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button id="save-learning-path-btn" class="btn btn-primary">Save Path</button>
                        <button class="btn btn-secondary" onclick="userSettings.closeLearningPathModal()">Cancel</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', settingsHTML);
        this.addSettingsStyles();
        this.setupSettingsEventListeners();
        this.populateSettings();
    }

    populateSettings() {
        // General settings
        document.getElementById('theme-select').value = this.settings.theme;
        document.getElementById('language-select').value = this.settings.language;
        document.getElementById('animations-enabled').checked = this.settings.dashboard.animationsEnabled;
        document.getElementById('compact-mode').checked = this.settings.dashboard.compactMode;
        
        // Editor settings
        document.getElementById('editor-font-size').value = this.settings.editor.fontSize;
        document.getElementById('font-size-value').textContent = `${this.settings.editor.fontSize}px`;
        document.getElementById('editor-tab-size').value = this.settings.editor.tabSize;
        document.getElementById('editor-word-wrap').checked = this.settings.editor.wordWrap;
        document.getElementById('editor-minimap').checked = this.settings.editor.minimap;
        document.getElementById('editor-line-numbers').checked = this.settings.editor.lineNumbers;
        document.getElementById('editor-auto-save').checked = this.settings.editor.autoSave;
        
        // Learning settings
        document.getElementById('daily-goal').value = this.settings.learning.dailyGoal;
        document.getElementById('daily-goal-value').textContent = `${this.settings.learning.dailyGoal} minutes`;
        document.getElementById('preferred-difficulty').value = this.settings.learning.preferredDifficulty;
        document.getElementById('auto-advance').checked = this.settings.learning.autoAdvance;
        document.getElementById('hints-enabled').checked = this.settings.learning.hintsEnabled;
        document.getElementById('sound-enabled').checked = this.settings.learning.soundEnabled;
        
        // Notification settings
        document.getElementById('achievement-notifications').checked = this.settings.notifications.achievements;
        document.getElementById('progress-notifications').checked = this.settings.notifications.progress;
        document.getElementById('reminder-notifications').checked = this.settings.notifications.reminders;
        document.getElementById('email-notifications').checked = this.settings.notifications.email;
        
        // Accessibility settings
        document.getElementById('reduced-motion').checked = this.settings.accessibility.reducedMotion;
        document.getElementById('high-contrast').checked = this.settings.accessibility.highContrast;
        document.getElementById('accessibility-font-size').value = this.settings.accessibility.fontSize;
        document.getElementById('screen-reader').checked = this.settings.accessibility.screenReader;
        
        // Privacy settings
        document.getElementById('share-progress').checked = this.settings.privacy.shareProgress;
        document.getElementById('anonymous-analytics').checked = this.settings.privacy.anonymousAnalytics;
        document.getElementById('save-history').checked = this.settings.privacy.saveHistory;
        
        // Advanced settings
        document.getElementById('debug-mode').checked = this.settings.advanced.debugMode;
        document.getElementById('experimental-features').checked = this.settings.advanced.experimentalFeatures;
        document.getElementById('api-endpoint').value = this.settings.advanced.apiEndpoint;
        document.getElementById('cache-size').value = this.settings.advanced.cacheSize;
        document.getElementById('cache-size-value').textContent = `${this.settings.advanced.cacheSize} MB`;
        
        this.updateStorageUsage();
    }

    applySettings() {
        // Apply theme
        this.applyTheme();
        
        // Apply accessibility settings
        this.applyAccessibilitySettings();
        
        // Apply animations
        document.body.classList.toggle('reduced-motion', this.settings.accessibility.reducedMotion);
        document.body.classList.toggle('animations-disabled', !this.settings.dashboard.animationsEnabled);
        
        // Apply font size
        this.applyFontSize();
        
        // Apply high contrast
        document.body.classList.toggle('high-contrast', this.settings.accessibility.highContrast);
    }

    applyTheme() {
        const theme = this.settings.theme;
        
        if (theme === 'auto') {
            // Use system preference
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.body.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
        } else {
            document.body.setAttribute('data-theme', theme);
        }
        
        // Update editor theme if available
        if (window.editor && window.editor.updateOptions) {
            const editorTheme = document.body.getAttribute('data-theme') === 'dark' ? 'vs-dark' : 'vs-light';
            window.editor.updateOptions({ theme: editorTheme });
        }
    }

    applyAccessibilitySettings() {
        document.body.classList.toggle('screen-reader-optimized', this.settings.accessibility.screenReader);
        document.body.classList.toggle('reduced-motion', this.settings.accessibility.reducedMotion);
    }

    applyFontSize() {
        const fontSize = this.settings.accessibility.fontSize;
        const sizeMap = {
            small: '14px',
            normal: '16px',
            large: '18px',
            xlarge: '20px'
        };
        
        document.documentElement.style.setProperty('--base-font-size', sizeMap[fontSize]);
    }

    setupSettingsEventListeners() {
        // Navigation
        document.querySelectorAll('.settings-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                this.switchSettingsSection(item.dataset.section);
            });
        });
        
        // Range sliders
        document.getElementById('editor-font-size').addEventListener('input', (e) => {
            document.getElementById('font-size-value').textContent = `${e.target.value}px`;
        });
        
        document.getElementById('daily-goal').addEventListener('input', (e) => {
            document.getElementById('daily-goal-value').textContent = `${e.target.value} minutes`;
        });
        
        document.getElementById('cache-size').addEventListener('input', (e) => {
            document.getElementById('cache-size-value').textContent = `${e.target.value} MB`;
        });
        
        // API endpoint
        document.getElementById('api-endpoint').addEventListener('change', (e) => {
            const customInput = document.getElementById('custom-endpoint');
            customInput.style.display = e.target.value === 'custom' ? 'block' : 'none';
        });
        
        // Learning path customization
        document.getElementById('customize-path-btn').addEventListener('click', () => {
            this.showLearningPathModal();
        });
        
        // Data management
        document.getElementById('export-progress-btn').addEventListener('click', () => {
            this.exportData('progress');
        });
        
        document.getElementById('export-settings-btn').addEventListener('click', () => {
            this.exportData('settings');
        });
        
        document.getElementById('export-all-btn').addEventListener('click', () => {
            this.exportData('all');
        });
        
        document.getElementById('import-data-btn').addEventListener('click', () => {
            this.importData();
        });
        
        document.getElementById('clear-cache-btn').addEventListener('click', () => {
            this.clearCache();
        });
        
        document.getElementById('clear-data-btn').addEventListener('click', () => {
            this.clearAllData();
        });
        
        document.getElementById('reset-settings-btn').addEventListener('click', () => {
            this.resetSettings();
        });
        
        // Save/Cancel
        document.getElementById('save-settings-btn').addEventListener('click', () => {
            this.saveSettings();
        });
        
        // Theme change preview
        document.getElementById('theme-select').addEventListener('change', (e) => {
            this.previewTheme(e.target.value);
        });
    }

    switchSettingsSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.settings-nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.section === sectionName);
        });
        
        // Update content
        document.querySelectorAll('.settings-section').forEach(section => {
            section.classList.toggle('active', section.dataset.section === sectionName);
        });
    }

    previewTheme(theme) {
        // Temporarily apply theme for preview
        if (theme === 'auto') {
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.body.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
        } else {
            document.body.setAttribute('data-theme', theme);
        }
    }

    saveSettings() {
        // Collect all settings
        this.settings = {
            theme: document.getElementById('theme-select').value,
            language: document.getElementById('language-select').value,
            notifications: {
                achievements: document.getElementById('achievement-notifications').checked,
                progress: document.getElementById('progress-notifications').checked,
                reminders: document.getElementById('reminder-notifications').checked,
                email: document.getElementById('email-notifications').checked
            },
            editor: {
                fontSize: parseInt(document.getElementById('editor-font-size').value),
                tabSize: parseInt(document.getElementById('editor-tab-size').value),
                wordWrap: document.getElementById('editor-word-wrap').checked,
                minimap: document.getElementById('editor-minimap').checked,
                lineNumbers: document.getElementById('editor-line-numbers').checked,
                autoSave: document.getElementById('editor-auto-save').checked,
                theme: 'auto'
            },
            dashboard: {
                compactMode: document.getElementById('compact-mode').checked,
                showStats: true,
                showAchievements: true,
                showRecentActivity: true,
                animationsEnabled: document.getElementById('animations-enabled').checked
            },
            learning: {
                dailyGoal: parseInt(document.getElementById('daily-goal').value),
                preferredDifficulty: document.getElementById('preferred-difficulty').value,
                autoAdvance: document.getElementById('auto-advance').checked,
                hintsEnabled: document.getElementById('hints-enabled').checked,
                soundEnabled: document.getElementById('sound-enabled').checked
            },
            privacy: {
                shareProgress: document.getElementById('share-progress').checked,
                anonymousAnalytics: document.getElementById('anonymous-analytics').checked,
                saveHistory: document.getElementById('save-history').checked
            },
            accessibility: {
                reducedMotion: document.getElementById('reduced-motion').checked,
                highContrast: document.getElementById('high-contrast').checked,
                fontSize: document.getElementById('accessibility-font-size').value,
                screenReader: document.getElementById('screen-reader').checked
            },
            advanced: {
                debugMode: document.getElementById('debug-mode').checked,
                experimentalFeatures: document.getElementById('experimental-features').checked,
                apiEndpoint: document.getElementById('api-endpoint').value,
                cacheSize: parseInt(document.getElementById('cache-size').value)
            }
        };
        
        // Apply settings
        this.applySettings();
        
        // Save to localStorage
        this.storeSettings();
        
        // Show success message
        this.showNotification('Settings saved successfully!', 'success');
        
        this.closeSettings();
    }

    exportData(type) {
        let data = {};
        const timestamp = new Date().toISOString().split('T')[0];
        
        switch (type) {
            case 'progress':
                if (this.progressTracker) {
                    data = {
                        type: 'progress',
                        timestamp: new Date().toISOString(),
                        data: this.progressTracker.exportData()
                    };
                }
                break;
                
            case 'settings':
                data = {
                    type: 'settings',
                    timestamp: new Date().toISOString(),
                    data: this.settings
                };
                break;
                
            case 'all':
                data = {
                    type: 'complete',
                    timestamp: new Date().toISOString(),
                    data: {
                        settings: this.settings,
                        progress: this.progressTracker ? this.progressTracker.exportData() : null,
                        learningPaths: this.learningPaths
                    }
                };
                break;
        }
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `path2learning-${type}-${timestamp}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification(`${type} data exported successfully!`, 'success');
    }

    importData() {
        const fileInput = document.getElementById('import-data-file');
        const file = fileInput.files[0];
        
        if (!file) {
            this.showNotification('Please select a file to import', 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (!importedData.type || !importedData.data) {
                    throw new Error('Invalid file format');
                }
                
                // Confirm import
                if (!confirm(`Import ${importedData.type} data? This will overwrite current data.`)) {
                    return;
                }
                
                switch (importedData.type) {
                    case 'settings':
                        this.settings = { ...this.getDefaultSettings(), ...importedData.data };
                        this.storeSettings();
                        this.populateSettings();
                        this.applySettings();
                        break;
                        
                    case 'progress':
                        if (this.progressTracker) {
                            this.progressTracker.importData(importedData.data);
                        }
                        break;
                        
                    case 'complete':
                        if (importedData.data.settings) {
                            this.settings = { ...this.getDefaultSettings(), ...importedData.data.settings };
                            this.storeSettings();
                            this.populateSettings();
                            this.applySettings();
                        }
                        if (importedData.data.progress && this.progressTracker) {
                            this.progressTracker.importData(importedData.data.progress);
                        }
                        if (importedData.data.learningPaths) {
                            this.learningPaths = importedData.data.learningPaths;
                            this.storeLearningPaths();
                        }
                        break;
                }
                
                this.showNotification('Data imported successfully!', 'success');
                
            } catch (error) {
                console.error('Import error:', error);
                this.showNotification('Failed to import data. Please check file format.', 'error');
            }
        };
        
        reader.readAsText(file);
    }

    clearCache() {
        // Clear various caches
        if ('caches' in window) {
            caches.keys().then(cacheNames => {
                cacheNames.forEach(cacheName => {
                    caches.delete(cacheName);
                });
            });
        }
        
        // Clear other cached data
        sessionStorage.clear();
        
        this.showNotification('Cache cleared successfully!', 'success');
        this.updateStorageUsage();
    }

    clearAllData() {
        if (!confirm('Are you sure? This will delete ALL your progress and settings. This cannot be undone.')) {
            return;
        }
        
        // Clear localStorage
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('learning-platform-') || key.startsWith('terraform-')) {
                localStorage.removeItem(key);
            }
        });
        
        // Reset settings
        this.settings = this.getDefaultSettings();
        this.learningPaths = {};
        
        // Reset progress tracker
        if (this.progressTracker) {
            this.progressTracker.reset();
        }
        
        this.showNotification('All data cleared. The page will reload.', 'info');
        
        setTimeout(() => {
            location.reload();
        }, 2000);
    }

    resetSettings() {
        if (!confirm('Reset all settings to defaults?')) {
            return;
        }
        
        this.settings = this.getDefaultSettings();
        this.populateSettings();
        this.applySettings();
        
        this.showNotification('Settings reset to defaults', 'success');
    }

    updateStorageUsage() {
        if (!navigator.storage || !navigator.storage.estimate) {
            document.getElementById('storage-usage').innerHTML = 'Storage info not available';
            return;
        }
        
        navigator.storage.estimate().then(estimate => {
            const used = estimate.usage || 0;
            const quota = estimate.quota || 0;
            const usedMB = (used / (1024 * 1024)).toFixed(2);
            const quotaMB = (quota / (1024 * 1024)).toFixed(0);
            const percentage = quota > 0 ? ((used / quota) * 100).toFixed(1) : 0;
            
            document.getElementById('storage-usage').innerHTML = `
                <div class="storage-bar">
                    <div class="storage-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="storage-text">
                    ${usedMB} MB used of ${quotaMB} MB (${percentage}%)
                </div>
            `;
        });
    }

    showLearningPathModal() {
        // Implementation for learning path customization
        document.getElementById('learning-path-modal').style.display = 'flex';
        this.buildLearningPathInterface();
    }

    closeLearningPathModal() {
        document.getElementById('learning-path-modal').style.display = 'none';
    }

    buildLearningPathInterface() {
        const builder = document.getElementById('learning-path-builder');
        builder.innerHTML = `
            <div class="path-builder">
                <h3>Build Your Custom Learning Path</h3>
                <p>Drag and drop items to create your personalized learning journey.</p>
                
                <div class="path-columns">
                    <div class="available-content">
                        <h4>Available Content</h4>
                        <div class="content-list" id="available-content">
                            <!-- Populated dynamically -->
                        </div>
                    </div>
                    
                    <div class="learning-path">
                        <h4>Your Learning Path</h4>
                        <div class="path-list" id="custom-path">
                            <!-- Custom path items -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Populate available content
        this.populateAvailableContent();
    }

    populateAvailableContent() {
        // This would be populated from the search index or content database
        const availableContent = [
            { id: 'terraform-basics', title: 'Terraform Basics', type: 'tutorial' },
            { id: 'terraform-state', title: 'State Management', type: 'tutorial' },
            { id: 'basic-infrastructure', title: 'Basic Infrastructure Lab', type: 'lab' },
            { id: 'database-integration', title: 'Database Integration', type: 'lab' }
        ];
        
        const container = document.getElementById('available-content');
        container.innerHTML = availableContent.map(item => `
            <div class="content-item" draggable="true" data-id="${item.id}">
                ${item.type === 'tutorial' ? '📚' : '🧪'} ${item.title}
            </div>
        `).join('');
        
        // Add drag and drop functionality
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        // Implementation for drag and drop learning path building
        // This would be a complex feature allowing users to customize their learning journey
    }

    showSettings() {
        document.getElementById('settings-panel').style.display = 'flex';
        document.body.style.overflow = 'hidden';
        this.updateStorageUsage();
    }

    closeSettings() {
        document.getElementById('settings-panel').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    showNotification(message, type = 'info') {
        // Use existing notification system
        if (window.showNotification) {
            window.showNotification(message, type);
        } else {
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }

    loadSettings() {
        try {
            const saved = localStorage.getItem('learning-platform-settings');
            if (saved) {
                const savedSettings = JSON.parse(saved);
                this.settings = { ...this.getDefaultSettings(), ...savedSettings };
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    }

    storeSettings() {
        try {
            localStorage.setItem('learning-platform-settings', JSON.stringify(this.settings));
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    }

    loadLearningPaths() {
        try {
            const saved = localStorage.getItem('learning-platform-paths');
            this.learningPaths = saved ? JSON.parse(saved) : {};
        } catch (error) {
            console.error('Failed to load learning paths:', error);
            this.learningPaths = {};
        }
    }

    storeLearningPaths() {
        try {
            localStorage.setItem('learning-platform-paths', JSON.stringify(this.learningPaths));
        } catch (error) {
            console.error('Failed to save learning paths:', error);
        }
    }

    addSettingsStyles() {
        if (document.getElementById('settings-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'settings-styles';
        styles.textContent = `
            .settings-panel {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .settings-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .settings-container {
                position: relative;
                background: white;
                border-radius: 16px;
                width: 95%;
                max-width: 1200px;
                height: 90vh;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .settings-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 2rem;
                background: linear-gradient(135deg, #2563eb, #3b82f6);
                color: white;
            }
            
            .settings-header h2 {
                margin: 0;
                font-size: 1.5rem;
            }
            
            .settings-close {
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                opacity: 0.8;
                transition: opacity 0.2s;
            }
            
            .settings-close:hover {
                opacity: 1;
            }
            
            .settings-body {
                display: flex;
                flex: 1;
                overflow: hidden;
            }
            
            .settings-navigation {
                width: 250px;
                background: #f8fafc;
                border-right: 1px solid #e2e8f0;
                overflow-y: auto;
                padding: 1rem 0;
            }
            
            .settings-nav-item {
                display: block;
                padding: 1rem 1.5rem;
                color: #64748b;
                cursor: pointer;
                transition: all 0.2s;
                border-left: 3px solid transparent;
            }
            
            .settings-nav-item:hover {
                background: #e2e8f0;
                color: #475569;
            }
            
            .settings-nav-item.active {
                background: #e0f2fe;
                color: #0891b2;
                border-left-color: #0891b2;
                font-weight: 600;
            }
            
            .settings-content {
                flex: 1;
                overflow-y: auto;
                position: relative;
            }
            
            .settings-section {
                display: none;
                padding: 2rem;
            }
            
            .settings-section.active {
                display: block;
            }
            
            .settings-section h3 {
                margin: 0 0 2rem 0;
                color: #1e293b;
                font-size: 1.5rem;
                border-bottom: 2px solid #e2e8f0;
                padding-bottom: 0.5rem;
            }
            
            .setting-item {
                margin-bottom: 2rem;
                padding-bottom: 1.5rem;
                border-bottom: 1px solid #f1f5f9;
            }
            
            .setting-item:last-child {
                border-bottom: none;
            }
            
            .setting-item label {
                display: block;
                font-weight: 600;
                color: #374151;
                margin-bottom: 0.5rem;
            }
            
            .setting-item input[type="checkbox"] {
                margin-right: 0.5rem;
            }
            
            .setting-item input[type="range"] {
                width: 100%;
                margin: 0.5rem 0;
            }
            
            .setting-item select {
                width: 100%;
                max-width: 300px;
                padding: 0.75rem;
                border: 1px solid #d1d5db;
                border-radius: 6px;
                background: white;
                font-size: 0.95rem;
            }
            
            .setting-item input[type="file"] {
                margin: 0.5rem 0;
            }
            
            .setting-item small {
                display: block;
                color: #64748b;
                font-size: 0.9rem;
                margin-top: 0.5rem;
                line-height: 1.4;
            }
            
            .data-export-buttons {
                display: flex;
                gap: 0.5rem;
                margin: 0.5rem 0;
                flex-wrap: wrap;
            }
            
            .storage-info {
                margin: 0.5rem 0;
            }
            
            .storage-bar {
                background: #e2e8f0;
                border-radius: 4px;
                height: 8px;
                overflow: hidden;
                margin-bottom: 0.5rem;
            }
            
            .storage-fill {
                background: linear-gradient(90deg, #10b981, #059669);
                height: 100%;
                transition: width 0.3s ease;
            }
            
            .storage-text {
                font-size: 0.9rem;
                color: #64748b;
            }
            
            .settings-footer {
                display: flex;
                justify-content: flex-end;
                gap: 1rem;
                padding: 1.5rem 2rem;
                background: #f8fafc;
                border-top: 1px solid #e2e8f0;
            }
            
            .btn {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .btn-primary {
                background: #2563eb;
                color: white;
            }
            
            .btn-primary:hover {
                background: #1d4ed8;
            }
            
            .btn-secondary {
                background: #e2e8f0;
                color: #475569;
            }
            
            .btn-secondary:hover {
                background: #d1d5db;
            }
            
            .btn-danger {
                background: #ef4444;
                color: white;
            }
            
            .btn-danger:hover {
                background: #dc2626;
            }
            
            .learning-path-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-content {
                position: relative;
                background: white;
                border-radius: 12px;
                max-width: 900px;
                width: 90%;
                max-height: 80vh;
                display: flex;
                flex-direction: column;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .modal-header h2 {
                margin: 0;
                color: #1e293b;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #64748b;
            }
            
            .modal-body {
                flex: 1;
                padding: 1.5rem;
                overflow-y: auto;
            }
            
            .modal-footer {
                display: flex;
                justify-content: flex-end;
                gap: 1rem;
                padding: 1.5rem;
                border-top: 1px solid #e2e8f0;
            }
            
            .path-columns {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 2rem;
                margin-top: 1rem;
            }
            
            .content-list, .path-list {
                border: 2px dashed #d1d5db;
                border-radius: 8px;
                min-height: 300px;
                padding: 1rem;
            }
            
            .content-item {
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                padding: 0.75rem;
                margin-bottom: 0.5rem;
                cursor: move;
                transition: all 0.2s;
            }
            
            .content-item:hover {
                background: #f1f5f9;
                border-color: #2563eb;
            }
            
            /* Dark theme support */
            [data-theme="dark"] .settings-container {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .settings-navigation {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .settings-nav-item {
                color: #cbd5e1;
            }
            
            [data-theme="dark"] .settings-nav-item:hover {
                background: #475569;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .settings-footer {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .setting-item {
                border-color: #475569;
            }
            
            [data-theme="dark"] .setting-item select {
                background: #334155;
                border-color: #475569;
                color: #e2e8f0;
            }
            
            /* Responsive */
            @media (max-width: 1024px) {
                .settings-body {
                    flex-direction: column;
                }
                
                .settings-navigation {
                    width: 100%;
                    height: auto;
                    max-height: 200px;
                    padding: 0.5rem 0;
                }
                
                .settings-nav-item {
                    padding: 0.75rem 1rem;
                }
                
                .path-columns {
                    grid-template-columns: 1fr;
                    gap: 1rem;
                }
            }
            
            @media (max-width: 768px) {
                .settings-container {
                    width: 95%;
                    height: 95vh;
                }
                
                .settings-header {
                    padding: 1rem;
                }
                
                .settings-section {
                    padding: 1rem;
                }
                
                .data-export-buttons {
                    flex-direction: column;
                }
                
                .settings-footer {
                    padding: 1rem;
                    flex-direction: column;
                }
            }
            
            /* Accessibility improvements */
            .reduced-motion * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
            
            .high-contrast {
                filter: contrast(1.5);
            }
            
            .screen-reader-optimized {
                /* Specific optimizations for screen readers */
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Export for use
window.UserSettings = UserSettings;