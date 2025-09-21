// Progress Dashboard Component for Path2Learning Platform
// Displays user progress, achievements, and analytics in a beautiful interface

class ProgressDashboard {
    constructor(progressTracker) {
        this.tracker = progressTracker;
        this.dashboardContainer = null;
        this.isVisible = false;
    }

    createDashboard() {
        const dashboard = document.createElement('div');
        dashboard.id = 'progress-dashboard';
        dashboard.className = 'progress-dashboard';
        dashboard.innerHTML = this.getDashboardHTML();
        
        // Add styles
        this.addDashboardStyles();
        
        return dashboard;
    }

    getDashboardHTML() {
        const profile = this.tracker.getUserProfile();
        const achievements = this.tracker.getAchievements();
        const stats = profile.stats;
        
        // Calculate level progress
        const currentLevelXP = (profile.level - 1) * 500;
        const nextLevelXP = profile.level * 500;
        const progressToNext = ((profile.totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
        
        // Get recent achievements
        const recentAchievements = Object.entries(achievements)
            .filter(([_, achievement]) => achievement.unlocked)
            .sort((a, b) => new Date(b[1].unlockedAt) - new Date(a[1].unlockedAt))
            .slice(0, 3);
        
        // Calculate learning path progress
        const terraformProgress = this.calculatePathProgress(profile.progress.terraform);
        const openstackProgress = this.calculatePathProgress(profile.progress.openstack);
        const cicdProgress = this.calculatePathProgress(profile.progress.cicd);
        
        return `
            <div class="dashboard-overlay" onclick="this.parentElement.style.display='none'"></div>
            <div class="dashboard-content">
                <div class="dashboard-header">
                    <h2>🚀 Your Learning Journey</h2>
                    <button class="close-btn" onclick="this.closest('.progress-dashboard').style.display='none'">×</button>
                </div>
                
                <div class="dashboard-grid">
                    <!-- Profile Section -->
                    <div class="dashboard-card profile-card">
                        <div class="profile-header">
                            <div class="avatar">👨‍💻</div>
                            <div class="profile-info">
                                <h3>Level ${profile.level} Learner</h3>
                                <p>${profile.totalXP.toLocaleString()} XP</p>
                            </div>
                        </div>
                        
                        <div class="level-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${progressToNext}%"></div>
                            </div>
                            <div class="progress-text">
                                ${Math.round(progressToNext)}% to Level ${profile.level + 1}
                            </div>
                        </div>
                        
                        <div class="profile-stats">
                            <div class="stat-item">
                                <span class="stat-value">${stats.currentStreak}</span>
                                <span class="stat-label">Day Streak</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-value">${Math.round(stats.totalTimeSpent / (1000 * 60))}</span>
                                <span class="stat-label">Minutes</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-value">${stats.achievementsUnlocked}</span>
                                <span class="stat-label">Achievements</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Learning Paths -->
                    <div class="dashboard-card paths-card">
                        <h3>📚 Learning Paths</h3>
                        
                        <div class="path-item">
                            <div class="path-header">
                                <span class="path-icon">🌱</span>
                                <span class="path-name">Terraform</span>
                                <span class="path-percentage">${terraformProgress}%</span>
                            </div>
                            <div class="path-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill terraform" style="width: ${terraformProgress}%"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="path-item">
                            <div class="path-header">
                                <span class="path-icon">☁️</span>
                                <span class="path-name">OpenStack</span>
                                <span class="path-percentage">${openstackProgress}%</span>
                            </div>
                            <div class="path-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill openstack" style="width: ${openstackProgress}%"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="path-item">
                            <div class="path-header">
                                <span class="path-icon">⚙️</span>
                                <span class="path-name">CI/CD</span>
                                <span class="path-percentage">${cicdProgress}%</span>
                            </div>
                            <div class="path-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill cicd" style="width: ${cicdProgress}%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Recent Achievements -->
                    <div class="dashboard-card achievements-card">
                        <h3>🏆 Recent Achievements</h3>
                        
                        ${recentAchievements.length > 0 ? 
                            recentAchievements.map(([id, achievement]) => `
                                <div class="achievement-item">
                                    <div class="achievement-icon">${achievement.icon}</div>
                                    <div class="achievement-info">
                                        <div class="achievement-title">${achievement.title}</div>
                                        <div class="achievement-desc">${achievement.description}</div>
                                        <div class="achievement-date">
                                            ${new Date(achievement.unlockedAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div class="achievement-xp">+${achievement.xp}</div>
                                </div>
                            `).join('') :
                            `<div class="no-achievements">
                                <p>🎯 Complete your first tutorial to unlock achievements!</p>
                            </div>`
                        }
                        
                        <button class="view-all-btn" onclick="progressDashboard.showAllAchievements()">
                            View All Achievements
                        </button>
                    </div>
                    
                    <!-- Statistics -->
                    <div class="dashboard-card stats-card">
                        <h3>📊 Statistics</h3>
                        
                        <div class="stats-grid">
                            <div class="stat-box">
                                <div class="stat-icon">🎓</div>
                                <div class="stat-info">
                                    <div class="stat-number">${stats.tutorialsCompleted}</div>
                                    <div class="stat-text">Tutorials Completed</div>
                                </div>
                            </div>
                            
                            <div class="stat-box">
                                <div class="stat-icon">🧪</div>
                                <div class="stat-info">
                                    <div class="stat-number">${stats.labsCompleted}</div>
                                    <div class="stat-text">Labs Completed</div>
                                </div>
                            </div>
                            
                            <div class="stat-box">
                                <div class="stat-icon">⚡</div>
                                <div class="stat-info">
                                    <div class="stat-number">${stats.codeExecutions}</div>
                                    <div class="stat-text">Code Executions</div>
                                </div>
                            </div>
                            
                            <div class="stat-box">
                                <div class="stat-icon">🔥</div>
                                <div class="stat-info">
                                    <div class="stat-number">${stats.longestStreak}</div>
                                    <div class="stat-text">Longest Streak</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="time-chart">
                            <h4>⏰ Learning Time</h4>
                            <div class="time-breakdown">
                                <div class="time-item">
                                    <span>Today:</span>
                                    <span>${Math.round(this.getTodayTime() / (1000 * 60))} minutes</span>
                                </div>
                                <div class="time-item">
                                    <span>This Week:</span>
                                    <span>${Math.round(this.getWeekTime() / (1000 * 60))} minutes</span>
                                </div>
                                <div class="time-item">
                                    <span>All Time:</span>
                                    <span>${Math.round(stats.totalTimeSpent / (1000 * 60 * 60))} hours</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="dashboard-actions">
                    <button class="action-btn export-btn" onclick="progressDashboard.exportProgress()">
                        📤 Export Progress
                    </button>
                    <button class="action-btn import-btn" onclick="progressDashboard.showImportDialog()">
                        📥 Import Progress
                    </button>
                    <button class="action-btn reset-btn" onclick="progressDashboard.showResetDialog()">
                        🔄 Reset Progress
                    </button>
                </div>
            </div>
        `;
    }

    calculatePathProgress(pathData) {
        const modules = Object.values(pathData);
        if (modules.length === 0) return 0;
        
        const totalProgress = modules.reduce((sum, module) => sum + module.progress, 0);
        return Math.round(totalProgress / modules.length);
    }

    getTodayTime() {
        const analytics = this.tracker.getAnalytics();
        const today = new Date().toDateString();
        return analytics.dailyActivity[today]?.timeSpent || 0;
    }

    getWeekTime() {
        const analytics = this.tracker.getAnalytics();
        const today = new Date();
        let weekTime = 0;
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
            const dateString = date.toDateString();
            weekTime += analytics.dailyActivity[dateString]?.timeSpent || 0;
        }
        
        return weekTime;
    }

    show() {
        if (!this.dashboardContainer) {
            this.dashboardContainer = this.createDashboard();
            document.body.appendChild(this.dashboardContainer);
        } else {
            // Update content
            this.dashboardContainer.innerHTML = this.getDashboardHTML();
        }
        
        this.dashboardContainer.style.display = 'flex';
        this.isVisible = true;
    }

    hide() {
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'none';
        }
        this.isVisible = false;
    }

    showAllAchievements() {
        const achievements = this.tracker.getAchievements();
        const modal = document.createElement('div');
        modal.className = 'achievements-modal';
        
        const unlockedAchievements = Object.entries(achievements).filter(([_, a]) => a.unlocked);
        const lockedAchievements = Object.entries(achievements).filter(([_, a]) => !a.unlocked);
        
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>🏆 All Achievements</h2>
                    <button class="close-btn" onclick="this.closest('.achievements-modal').remove()">×</button>
                </div>
                
                <div class="achievements-sections">
                    <div class="achievements-section">
                        <h3>✅ Unlocked (${unlockedAchievements.length})</h3>
                        <div class="achievements-list">
                            ${unlockedAchievements.map(([id, achievement]) => `
                                <div class="achievement-item unlocked">
                                    <div class="achievement-icon">${achievement.icon}</div>
                                    <div class="achievement-info">
                                        <div class="achievement-title">${achievement.title}</div>
                                        <div class="achievement-desc">${achievement.description}</div>
                                        <div class="achievement-date">
                                            Unlocked: ${new Date(achievement.unlockedAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div class="achievement-xp">+${achievement.xp}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="achievements-section">
                        <h3>🔒 Locked (${lockedAchievements.length})</h3>
                        <div class="achievements-list">
                            ${lockedAchievements.map(([id, achievement]) => `
                                <div class="achievement-item locked">
                                    <div class="achievement-icon">${achievement.icon}</div>
                                    <div class="achievement-info">
                                        <div class="achievement-title">${achievement.title}</div>
                                        <div class="achievement-desc">${achievement.description}</div>
                                    </div>
                                    <div class="achievement-xp">+${achievement.xp}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    exportProgress() {
        const data = this.tracker.exportData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `path2learning-progress-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        
        this.showNotification('Progress exported successfully!', 'success');
    }

    showImportDialog() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        if (this.tracker.importData(data)) {
                            this.showNotification('Progress imported successfully!', 'success');
                            this.show(); // Refresh dashboard
                        } else {
                            this.showNotification('Failed to import progress data', 'error');
                        }
                    } catch (error) {
                        this.showNotification('Invalid file format', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    showResetDialog() {
        const modal = document.createElement('div');
        modal.className = 'reset-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>⚠️ Reset Progress</h2>
                </div>
                <div class="modal-body">
                    <p>Are you sure you want to reset all your progress?</p>
                    <p><strong>This action cannot be undone!</strong></p>
                    <p>All tutorials, achievements, and statistics will be lost.</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="this.closest('.reset-modal').remove()">
                        Cancel
                    </button>
                    <button class="btn btn-danger" onclick="progressDashboard.confirmReset()">
                        Reset Everything
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    confirmReset() {
        if (this.tracker.resetProgress()) {
            this.showNotification('Progress reset successfully!', 'success');
            document.querySelector('.reset-modal')?.remove();
            this.show(); // Refresh dashboard
        } else {
            this.showNotification('Failed to reset progress', 'error');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'dashboard-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10001;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    addDashboardStyles() {
        if (document.getElementById('dashboard-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'dashboard-styles';
        styles.textContent = `
            .progress-dashboard {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 9999;
                display: none;
                align-items: center;
                justify-content: center;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .dashboard-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .dashboard-content {
                position: relative;
                background: white;
                border-radius: 16px;
                max-width: 1200px;
                max-height: 90vh;
                width: 95%;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                animation: dashboardSlideIn 0.3s ease-out;
            }
            
            @keyframes dashboardSlideIn {
                from { transform: scale(0.9) translateY(20px); opacity: 0; }
                to { transform: scale(1) translateY(0); opacity: 1; }
            }
            
            .dashboard-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 2rem;
                border-bottom: 1px solid #e2e8f0;
                background: linear-gradient(135deg, #2563eb, #1d4ed8);
                color: white;
                border-radius: 16px 16px 0 0;
            }
            
            .dashboard-header h2 {
                margin: 0;
                font-size: 1.8rem;
                font-weight: 700;
            }
            
            .close-btn {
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
            
            .close-btn:hover {
                opacity: 1;
            }
            
            .dashboard-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 2rem;
                padding: 2rem;
            }
            
            .dashboard-card {
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                padding: 1.5rem;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            }
            
            .dashboard-card h3 {
                margin: 0 0 1.5rem 0;
                font-size: 1.2rem;
                font-weight: 600;
                color: #1e293b;
            }
            
            /* Profile Card */
            .profile-header {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin-bottom: 1.5rem;
            }
            
            .avatar {
                width: 4rem;
                height: 4rem;
                background: linear-gradient(135deg, #10b981, #059669);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
            }
            
            .profile-info h3 {
                margin: 0;
                color: #1e293b;
                font-size: 1.3rem;
            }
            
            .profile-info p {
                margin: 0.25rem 0 0 0;
                color: #64748b;
                font-weight: 600;
            }
            
            .level-progress {
                margin-bottom: 1.5rem;
            }
            
            .progress-bar {
                background: #f1f5f9;
                height: 8px;
                border-radius: 4px;
                overflow: hidden;
                margin-bottom: 0.5rem;
            }
            
            .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #10b981, #059669);
                border-radius: 4px;
                transition: width 0.3s ease;
            }
            
            .progress-fill.terraform {
                background: linear-gradient(90deg, #10b981, #059669);
            }
            
            .progress-fill.openstack {
                background: linear-gradient(90deg, #3b82f6, #1d4ed8);
            }
            
            .progress-fill.cicd {
                background: linear-gradient(90deg, #f59e0b, #d97706);
            }
            
            .progress-text {
                font-size: 0.9rem;
                color: #64748b;
                text-align: center;
            }
            
            .profile-stats {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 1rem;
            }
            
            .stat-item {
                text-align: center;
            }
            
            .stat-value {
                display: block;
                font-size: 1.5rem;
                font-weight: 700;
                color: #2563eb;
            }
            
            .stat-label {
                font-size: 0.8rem;
                color: #64748b;
                margin-top: 0.25rem;
            }
            
            /* Learning Paths */
            .path-item {
                margin-bottom: 1.5rem;
            }
            
            .path-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
            }
            
            .path-icon {
                font-size: 1.2rem;
                margin-right: 0.5rem;
            }
            
            .path-name {
                flex: 1;
                font-weight: 600;
                color: #1e293b;
            }
            
            .path-percentage {
                font-weight: 700;
                color: #2563eb;
            }
            
            /* Achievements */
            .achievement-item {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                margin-bottom: 1rem;
            }
            
            .achievement-item.locked {
                opacity: 0.6;
                background: #f8fafc;
            }
            
            .achievement-icon {
                font-size: 1.5rem;
                line-height: 1;
            }
            
            .achievement-info {
                flex: 1;
            }
            
            .achievement-title {
                font-weight: 600;
                color: #1e293b;
                margin-bottom: 0.25rem;
            }
            
            .achievement-desc {
                font-size: 0.9rem;
                color: #64748b;
                margin-bottom: 0.25rem;
            }
            
            .achievement-date {
                font-size: 0.8rem;
                color: #94a3b8;
            }
            
            .achievement-xp {
                background: #10b981;
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                font-weight: 600;
            }
            
            .no-achievements {
                text-align: center;
                padding: 2rem;
                color: #64748b;
            }
            
            .view-all-btn {
                width: 100%;
                padding: 0.75rem;
                background: #f1f5f9;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                color: #475569;
                transition: all 0.2s;
            }
            
            .view-all-btn:hover {
                background: #e2e8f0;
                transform: translateY(-1px);
            }
            
            /* Statistics */
            .stats-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
                margin-bottom: 1.5rem;
            }
            
            .stat-box {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                padding: 1rem;
                background: #f8fafc;
                border-radius: 8px;
            }
            
            .stat-icon {
                font-size: 1.5rem;
            }
            
            .stat-number {
                font-size: 1.2rem;
                font-weight: 700;
                color: #2563eb;
                line-height: 1;
            }
            
            .stat-text {
                font-size: 0.8rem;
                color: #64748b;
                margin-top: 0.25rem;
            }
            
            .time-chart h4 {
                margin: 0 0 1rem 0;
                font-size: 1rem;
                color: #374151;
            }
            
            .time-breakdown {
                space-y: 0.5rem;
            }
            
            .time-item {
                display: flex;
                justify-content: space-between;
                padding: 0.5rem 0;
                border-bottom: 1px solid #f1f5f9;
                font-size: 0.9rem;
            }
            
            .time-item:last-child {
                border-bottom: none;
                font-weight: 600;
                color: #2563eb;
            }
            
            /* Actions */
            .dashboard-actions {
                display: flex;
                gap: 1rem;
                padding: 2rem;
                border-top: 1px solid #e2e8f0;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .action-btn {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .export-btn {
                background: #10b981;
                color: white;
            }
            
            .import-btn {
                background: #3b82f6;
                color: white;
            }
            
            .reset-btn {
                background: #ef4444;
                color: white;
            }
            
            .action-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            /* Modals */
            .achievements-modal,
            .reset-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .modal-content {
                position: relative;
                background: white;
                border-radius: 12px;
                max-width: 800px;
                max-height: 80vh;
                width: 90%;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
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
                font-size: 1.5rem;
            }
            
            .achievements-sections {
                padding: 1.5rem;
            }
            
            .achievements-section {
                margin-bottom: 2rem;
            }
            
            .achievements-section h3 {
                margin: 0 0 1rem 0;
                color: #374151;
            }
            
            .modal-body {
                padding: 1.5rem;
                text-align: center;
            }
            
            .modal-actions {
                display: flex;
                gap: 1rem;
                padding: 1.5rem;
                border-top: 1px solid #e2e8f0;
                justify-content: center;
            }
            
            .btn {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .btn-secondary {
                background: #e2e8f0;
                color: #475569;
            }
            
            .btn-danger {
                background: #ef4444;
                color: white;
            }
            
            .btn:hover {
                transform: translateY(-1px);
            }
            
            /* Dark theme support */
            [data-theme="dark"] .dashboard-content {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .dashboard-card {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .dashboard-card h3 {
                color: #f8fafc;
            }
            
            [data-theme="dark"] .achievement-item {
                border-color: #475569;
            }
            
            [data-theme="dark"] .achievement-item.locked {
                background: #475569;
            }
            
            [data-theme="dark"] .stat-box {
                background: #475569;
            }
            
            /* Responsive */
            @media (max-width: 768px) {
                .dashboard-content {
                    width: 95%;
                    height: 95vh;
                    max-height: none;
                }
                
                .dashboard-grid {
                    grid-template-columns: 1fr;
                    padding: 1rem;
                }
                
                .dashboard-header {
                    padding: 1rem;
                }
                
                .profile-stats {
                    grid-template-columns: repeat(2, 1fr);
                }
                
                .stats-grid {
                    grid-template-columns: 1fr;
                }
                
                .dashboard-actions {
                    padding: 1rem;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Export for use
window.ProgressDashboard = ProgressDashboard;