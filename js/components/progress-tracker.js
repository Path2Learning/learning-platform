// Progress Tracker Component
export class ProgressTracker {
    constructor() {
        this.progress = {
            tutorials: new Map(),
            achievements: [],
            streak: 0,
            totalTime: 0,
            lastActivity: null
        };
        this.initialized = false;
    }
    
    init() {
        this.loadProgress();
        this.updateDisplay();
        this.setupEventListeners();
        this.initialized = true;
    }
    
    loadProgress() {
        try {
            const saved = localStorage.getItem('learning-progress');
            if (saved) {
                const data = JSON.parse(saved);
                this.progress = {
                    ...this.progress,
                    ...data,
                    tutorials: new Map(data.tutorials || [])
                };
            }
        } catch (error) {
            console.warn('Failed to load progress:', error);
            this.resetProgress();
        }
    }
    
    saveProgress() {
        try {
            const data = {
                ...this.progress,
                tutorials: Array.from(this.progress.tutorials.entries())
            };
            localStorage.setItem('learning-progress', JSON.stringify(data));
        } catch (error) {
            console.error('Failed to save progress:', error);
        }
    }
    
    setupEventListeners() {
        // Listen for tutorial events
        document.addEventListener('tutorial-started', (e) => {
            this.startTutorial(e.detail.tutorialId);
        });
        
        document.addEventListener('tutorial-completed', (e) => {
            this.completeTutorial(e.detail.tutorialId);
        });
        
        document.addEventListener('lesson-completed', (e) => {
            this.completeLesson(e.detail.tutorialId, e.detail.lessonId);
        });
        
        // Save progress periodically
        setInterval(() => {
            this.saveProgress();
        }, 30000); // Every 30 seconds
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.saveProgress();
        });
    }
    
    startTutorial(tutorialId) {
        if (!this.progress.tutorials.has(tutorialId)) {
            this.progress.tutorials.set(tutorialId, {
                id: tutorialId,
                startedAt: new Date().toISOString(),
                completedAt: null,
                lessonsCompleted: [],
                timeSpent: 0,
                progress: 0,
                lastAccessed: new Date().toISOString()
            });
        } else {
            // Update last accessed
            const tutorial = this.progress.tutorials.get(tutorialId);
            tutorial.lastAccessed = new Date().toISOString();
        }
        
        this.updateLastActivity();
        this.saveProgress();
        this.updateDisplay();
    }
    
    completeTutorial(tutorialId) {
        const tutorial = this.progress.tutorials.get(tutorialId);
        if (tutorial && !tutorial.completedAt) {
            tutorial.completedAt = new Date().toISOString();
            tutorial.progress = 100;
            
            // Award achievements
            this.checkAchievements();
            
            // Update streak
            this.updateStreak();
            
            this.updateLastActivity();
            this.saveProgress();
            this.updateDisplay();
            
            // Show completion notification
            this.showCompletionNotification(tutorialId);
        }
    }
    
    completeLesson(tutorialId, lessonId) {
        const tutorial = this.progress.tutorials.get(tutorialId);
        if (tutorial) {
            if (!tutorial.lessonsCompleted.includes(lessonId)) {
                tutorial.lessonsCompleted.push(lessonId);
                
                // Calculate progress based on lessons completed
                const totalLessons = this.getTotalLessons(tutorialId);
                tutorial.progress = Math.round((tutorial.lessonsCompleted.length / totalLessons) * 100);
                
                this.updateLastActivity();
                this.saveProgress();
                this.updateDisplay();
                
                // Check for achievements
                this.checkAchievements();
            }
        }
    }
    
    getTotalLessons(tutorialId) {
        // In a real app, this would fetch from tutorial data
        const defaultLessons = { 
            'terraform-basics': 8,
            'openstack-intro': 10,
            'terraform-modules': 12,
            'automation-cicd': 15
        };
        return defaultLessons[tutorialId] || 8;
    }
    
    updateStreak() {
        const today = new Date().toDateString();
        const lastActivity = this.progress.lastActivity ? new Date(this.progress.lastActivity).toDateString() : null;
        
        if (lastActivity === today) {
            // Already counted today
            return;
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastActivity === yesterday.toDateString()) {
            // Consecutive day
            this.progress.streak++;
        } else if (lastActivity !== today) {
            // Streak broken or first day
            this.progress.streak = 1;
        }
    }
    
    updateLastActivity() {
        this.progress.lastActivity = new Date().toISOString();
    }
    
    checkAchievements() {
        const newAchievements = [];
        
        // First Tutorial Achievement
        if (this.getCompletedTutorials().length === 1 && !this.hasAchievement('first-tutorial')) {
            newAchievements.push({
                id: 'first-tutorial',
                title: 'First Steps',
                description: 'Completed your first tutorial',
                icon: '🎯',
                unlockedAt: new Date().toISOString()
            });
        }
        
        // Fast Learner Achievement
        if (this.progress.streak >= 7 && !this.hasAchievement('week-streak')) {
            newAchievements.push({
                id: 'week-streak',
                title: 'Week Warrior',
                description: 'Learned for 7 consecutive days',
                icon: '🔥',
                unlockedAt: new Date().toISOString()
            });
        }
        
        // Tutorial Master Achievement
        const completedCount = this.getCompletedTutorials().length;
        if (completedCount >= 5 && !this.hasAchievement('tutorial-master')) {
            newAchievements.push({
                id: 'tutorial-master',
                title: 'Tutorial Master',
                description: 'Completed 5 tutorials',
                icon: '🏆',
                unlockedAt: new Date().toISOString()
            });
        }
        
        // Terraform Expert Achievement
        const terraformTutorials = this.getCompletedTutorials().filter(t => t.category === 'terraform');
        if (terraformTutorials.length >= 3 && !this.hasAchievement('terraform-expert')) {
            newAchievements.push({
                id: 'terraform-expert',
                title: 'Terraform Expert',
                description: 'Mastered Terraform concepts',
                icon: '⚡',
                unlockedAt: new Date().toISOString()
            });
        }
        
        // Add new achievements
        newAchievements.forEach(achievement => {
            this.progress.achievements.push(achievement);
            this.showAchievementNotification(achievement);
        });
    }
    
    hasAchievement(achievementId) {
        return this.progress.achievements.some(a => a.id === achievementId);
    }
    
    getCompletedTutorials() {
        return Array.from(this.progress.tutorials.values()).filter(t => t.completedAt);
    }
    
    updateDisplay() {
        this.updateOverallProgress();
        this.updateStreakDisplay();
        this.updateAchievementsDisplay();
        this.updateRecentActivity();
        this.updateProgressCharts();
    }
    
    updateOverallProgress() {
        const totalTutorials = 4; // Update based on actual tutorial count
        const completedTutorials = this.getCompletedTutorials().length;
        const progressPercentage = Math.round((completedTutorials / totalTutorials) * 100);
        
        // Update progress bar
        const progressBar = document.querySelector('.overall-progress .progress-fill');
        if (progressBar) {
            progressBar.style.width = `${progressPercentage}%`;
        }
        
        // Update progress text
        const progressText = document.querySelector('.overall-progress .progress-text');
        if (progressText) {
            progressText.textContent = `${completedTutorials} / ${totalTutorials} tutorials completed`;
        }
        
        // Update percentage
        const progressPercentageEl = document.querySelector('.overall-progress .progress-percentage');
        if (progressPercentageEl) {
            progressPercentageEl.textContent = `${progressPercentage}%`;
        }
    }
    
    updateStreakDisplay() {
        const streakElement = document.querySelector('.streak-counter');
        if (streakElement) {
            streakElement.innerHTML = `
                <div class="streak-number">${this.progress.streak}</div>
                <div class="streak-label">Day Streak</div>
                <div class="streak-icon">${this.progress.streak >= 7 ? '🔥' : '📅'}</div>
            `;
        }
    }
    
    updateAchievementsDisplay() {
        const achievementsContainer = document.querySelector('.achievements-grid');
        if (!achievementsContainer) return;
        
        achievementsContainer.innerHTML = '';
        
        // Show recent achievements
        const recentAchievements = this.progress.achievements
            .sort((a, b) => new Date(b.unlockedAt) - new Date(a.unlockedAt))
            .slice(0, 6);
        
        recentAchievements.forEach(achievement => {
            const achievementEl = document.createElement('div');
            achievementEl.className = 'achievement-card unlocked';
            achievementEl.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-content">
                    <h4 class="achievement-title">${achievement.title}</h4>
                    <p class="achievement-description">${achievement.description}</p>
                    <span class="achievement-date">
                        ${new Date(achievement.unlockedAt).toLocaleDateString()}
                    </span>
                </div>
            `;
            achievementsContainer.appendChild(achievementEl);
        });
        
        // Add placeholder achievements if needed
        const placeholderAchievements = [
            { id: 'speed-learner', title: 'Speed Learner', description: 'Complete a tutorial in under 30 minutes', icon: '⚡' },
            { id: 'perfect-score', title: 'Perfect Score', description: 'Score 100% on all lessons in a tutorial', icon: '💯' },
            { id: 'helping-hand', title: 'Helping Hand', description: 'Share a tutorial with someone', icon: '🤝' }
        ];
        
        placeholderAchievements.forEach(achievement => {
            if (!this.hasAchievement(achievement.id) && achievementsContainer.children.length < 6) {
                const achievementEl = document.createElement('div');
                achievementEl.className = 'achievement-card locked';
                achievementEl.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-content">
                        <h4 class="achievement-title">${achievement.title}</h4>
                        <p class="achievement-description">${achievement.description}</p>
                        <span class="achievement-status">🔒 Locked</span>
                    </div>
                `;
                achievementsContainer.appendChild(achievementEl);
            }
        });
    }
    
    updateRecentActivity() {
        const activityContainer = document.querySelector('.recent-activity');
        if (!activityContainer) return;
        
        const activities = [];
        
        // Add tutorial activities
        Array.from(this.progress.tutorials.values()).forEach(tutorial => {
            if (tutorial.completedAt) {
                activities.push({
                    type: 'completed',
                    tutorialId: tutorial.id,
                    date: new Date(tutorial.completedAt),
                    text: `Completed tutorial: ${tutorial.id}`
                });
            } else if (tutorial.startedAt) {
                activities.push({
                    type: 'started',
                    tutorialId: tutorial.id,
                    date: new Date(tutorial.startedAt),
                    text: `Started tutorial: ${tutorial.id}`
                });
            }
        });
        
        // Add achievement activities
        this.progress.achievements.forEach(achievement => {
            activities.push({
                type: 'achievement',
                date: new Date(achievement.unlockedAt),
                text: `Unlocked achievement: ${achievement.title}`
            });
        });
        
        // Sort by date (most recent first)
        activities.sort((a, b) => b.date - a.date);
        
        // Display recent activities
        activityContainer.innerHTML = activities.slice(0, 5).map(activity => `
            <div class="activity-item ${activity.type}">
                <div class="activity-icon">
                    ${activity.type === 'completed' ? '✅' : 
                      activity.type === 'started' ? '▶️' : '🏆'}
                </div>
                <div class="activity-content">
                    <span class="activity-text">${activity.text}</span>
                    <span class="activity-date">${this.formatRelativeDate(activity.date)}</span>
                </div>
            </div>
        `).join('');
    }
    
    updateProgressCharts() {
        // Create simple progress visualization
        const chartContainer = document.querySelector('.progress-chart');
        if (!chartContainer) return;
        
        const tutorials = Array.from(this.progress.tutorials.values());
        
        chartContainer.innerHTML = `
            <h4>Tutorial Progress</h4>
            <div class="chart-bars">
                ${tutorials.map(tutorial => `
                    <div class="chart-bar">
                        <div class="bar-fill" style="height: ${tutorial.progress}%"></div>
                        <div class="bar-label">${tutorial.id.split('-')[0]}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    formatRelativeDate(date) {
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor(diff / (1000 * 60));
        
        if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
        if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        return 'Just now';
    }
    
    showCompletionNotification(tutorialId) {
        document.dispatchEvent(new CustomEvent('show-notification', {
            detail: {
                message: `🎉 Tutorial completed: ${tutorialId}`,
                type: 'success',
                duration: 5000
            }
        }));
    }
    
    showAchievementNotification(achievement) {
        document.dispatchEvent(new CustomEvent('show-notification', {
            detail: {
                message: `${achievement.icon} Achievement unlocked: ${achievement.title}`,
                type: 'achievement',
                duration: 6000
            }
        }));
    }
    
    resetProgress() {
        this.progress = {
            tutorials: new Map(),
            achievements: [],
            streak: 0,
            totalTime: 0,
            lastActivity: null
        };
        this.saveProgress();
        this.updateDisplay();
    }
    
    exportProgress() {
        const data = {
            ...this.progress,
            tutorials: Array.from(this.progress.tutorials.entries()),
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `learning-progress-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    importProgress(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    this.progress = {
                        ...data,
                        tutorials: new Map(data.tutorials || [])
                    };
                    this.saveProgress();
                    this.updateDisplay();
                    resolve(data);
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }
    
    getStats() {
        const completedTutorials = this.getCompletedTutorials();
        const totalLessons = Array.from(this.progress.tutorials.values())
            .reduce((sum, tutorial) => sum + tutorial.lessonsCompleted.length, 0);
        
        return {
            tutorialsCompleted: completedTutorials.length,
            lessonsCompleted: totalLessons,
            currentStreak: this.progress.streak,
            achievementsUnlocked: this.progress.achievements.length,
            totalTimeSpent: this.progress.totalTime,
            lastActivity: this.progress.lastActivity
        };
    }
}