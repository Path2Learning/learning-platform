// Progress Tracking System for Path2Learning Platform
// Manages user progress, achievements, analytics, and learning analytics

class ProgressTracker {
    constructor() {
        this.storageKey = 'path2learning-progress';
        this.achievementsKey = 'path2learning-achievements';
        this.analyticsKey = 'path2learning-analytics';
        this.userProfile = this.loadUserProfile();
        this.achievements = this.loadAchievements();
        this.analytics = this.loadAnalytics();
        this.sessionStartTime = Date.now();
        this.currentSession = {
            startTime: this.sessionStartTime,
            activitiesCompleted: 0,
            timeSpent: 0,
            codeExecutions: 0,
            tutorialsStarted: 0,
            labsCompleted: 0
        };
        
        this.initializeEventListeners();
        this.startSessionTracking();
    }

    // User Profile Management
    loadUserProfile() {
        const defaultProfile = {
            userId: this.generateUserId(),
            createdAt: new Date().toISOString(),
            lastActive: new Date().toISOString(),
            level: 1,
            totalXP: 0,
            streak: 0,
            lastVisit: new Date().toISOString(),
            preferences: {
                theme: 'light',
                notifications: true,
                autoSave: true,
                difficulty: 'beginner'
            },
            stats: {
                totalTimeSpent: 0,
                tutorialsCompleted: 0,
                labsCompleted: 0,
                codeExecutions: 0,
                achievementsUnlocked: 0,
                currentStreak: 0,
                longestStreak: 0
            },
            progress: {
                terraform: {
                    basics: { completed: false, progress: 0, timeSpent: 0 },
                    modules: { completed: false, progress: 0, timeSpent: 0 },
                    advanced: { completed: false, progress: 0, timeSpent: 0 }
                },
                openstack: {
                    fundamentals: { completed: false, progress: 0, timeSpent: 0 },
                    networking: { completed: false, progress: 0, timeSpent: 0 },
                    compute: { completed: false, progress: 0, timeSpent: 0 }
                },
                cicd: {
                    github_actions: { completed: false, progress: 0, timeSpent: 0 },
                    automation: { completed: false, progress: 0, timeSpent: 0 }
                }
            }
        };
        
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const profile = JSON.parse(stored);
                // Merge with defaults to ensure all properties exist
                return { ...defaultProfile, ...profile };
            }
        } catch (error) {
            console.error('Error loading user profile:', error);
        }
        
        return defaultProfile;
    }

    saveUserProfile() {
        try {
            this.userProfile.lastActive = new Date().toISOString();
            localStorage.setItem(this.storageKey, JSON.stringify(this.userProfile));
        } catch (error) {
            console.error('Error saving user profile:', error);
        }
    }

    generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }

    // Achievements System
    loadAchievements() {
        const defaultAchievements = {
            // Learning Achievements
            first_steps: { unlocked: false, unlockedAt: null, title: "First Steps", description: "Complete your first tutorial", xp: 100, icon: "🎯" },
            code_warrior: { unlocked: false, unlockedAt: null, title: "Code Warrior", description: "Execute 10 code snippets", xp: 150, icon: "⚡" },
            terraform_novice: { unlocked: false, unlockedAt: null, title: "Terraform Novice", description: "Complete Terraform basics", xp: 200, icon: "🌱" },
            openstack_explorer: { unlocked: false, unlockedAt: null, title: "OpenStack Explorer", description: "Complete OpenStack fundamentals", xp: 200, icon: "☁️" },
            
            // Progress Achievements
            dedicated_learner: { unlocked: false, unlockedAt: null, title: "Dedicated Learner", description: "Study for 5 consecutive days", xp: 300, icon: "🔥" },
            speed_demon: { unlocked: false, unlockedAt: null, title: "Speed Demon", description: "Complete a tutorial in under 30 minutes", xp: 250, icon: "⚡" },
            perfectionist: { unlocked: false, unlockedAt: null, title: "Perfectionist", description: "Complete a lab with 100% accuracy", xp: 350, icon: "💎" },
            
            // Time-based Achievements
            night_owl: { unlocked: false, unlockedAt: null, title: "Night Owl", description: "Study after 10 PM", xp: 100, icon: "🦉" },
            early_bird: { unlocked: false, unlockedAt: null, title: "Early Bird", description: "Study before 7 AM", xp: 100, icon: "🐦" },
            marathon_runner: { unlocked: false, unlockedAt: null, title: "Marathon Runner", description: "Study for 4 hours in one session", xp: 500, icon: "🏃" },
            
            // Mastery Achievements
            terraform_master: { unlocked: false, unlockedAt: null, title: "Terraform Master", description: "Complete all Terraform modules", xp: 1000, icon: "🏆" },
            openstack_guru: { unlocked: false, unlockedAt: null, title: "OpenStack Guru", description: "Complete all OpenStack modules", xp: 1000, icon: "🥇" },
            infrastructure_architect: { unlocked: false, unlockedAt: null, title: "Infrastructure Architect", description: "Complete all learning paths", xp: 2000, icon: "🏗️" }
        };
        
        try {
            const stored = localStorage.getItem(this.achievementsKey);
            if (stored) {
                const achievements = JSON.parse(stored);
                // Merge with defaults to ensure all achievements exist
                return { ...defaultAchievements, ...achievements };
            }
        } catch (error) {
            console.error('Error loading achievements:', error);
        }
        
        return defaultAchievements;
    }

    unlockAchievement(achievementId) {
        if (this.achievements[achievementId] && !this.achievements[achievementId].unlocked) {
            this.achievements[achievementId].unlocked = true;
            this.achievements[achievementId].unlockedAt = new Date().toISOString();
            
            const achievement = this.achievements[achievementId];
            this.userProfile.totalXP += achievement.xp;
            this.userProfile.stats.achievementsUnlocked++;
            
            this.saveAchievements();
            this.saveUserProfile();
            this.updateLevel();
            
            // Show achievement notification
            this.showAchievementNotification(achievement);
            
            // Trigger achievement event
            this.emit('achievementUnlocked', { id: achievementId, achievement });
            
            return true;
        }
        return false;
    }

    saveAchievements() {
        try {
            localStorage.setItem(this.achievementsKey, JSON.stringify(this.achievements));
        } catch (error) {
            console.error('Error saving achievements:', error);
        }
    }

    // Analytics System
    loadAnalytics() {
        const defaultAnalytics = {
            dailyActivity: {},
            weeklyGoals: {
                tutorialsTarget: 3,
                timeTarget: 180, // minutes
                current: { tutorials: 0, time: 0 }
            },
            learningPaths: {},
            codeExecutions: [],
            sessionHistory: [],
            performanceMetrics: {
                averageCompletionTime: 0,
                successRate: 0,
                preferredLearningTime: null
            }
        };
        
        try {
            const stored = localStorage.getItem(this.analyticsKey);
            if (stored) {
                return { ...defaultAnalytics, ...JSON.parse(stored) };
            }
        } catch (error) {
            console.error('Error loading analytics:', error);
        }
        
        return defaultAnalytics;
    }

    saveAnalytics() {
        try {
            localStorage.setItem(this.analyticsKey, JSON.stringify(this.analytics));
        } catch (error) {
            console.error('Error saving analytics:', error);
        }
    }

    // Progress Tracking
    trackTutorialStart(tutorialId) {
        this.currentSession.tutorialsStarted++;
        this.recordActivity('tutorial_start', { tutorialId, timestamp: Date.now() });
        
        // Check for first tutorial achievement
        if (this.userProfile.stats.tutorialsCompleted === 0) {
            this.checkAchievement('first_steps');
        }
    }

    trackTutorialComplete(tutorialId, timeSpent, accuracy = 100) {
        this.userProfile.stats.tutorialsCompleted++;
        this.userProfile.stats.totalTimeSpent += timeSpent;
        this.currentSession.activitiesCompleted++;
        
        // Update specific tutorial progress
        const pathProgress = this.findTutorialPath(tutorialId);
        if (pathProgress) {
            pathProgress.completed = true;
            pathProgress.timeSpent += timeSpent;
            pathProgress.progress = 100;
        }
        
        // Award XP based on performance
        const baseXP = 50;
        const timeBonus = timeSpent < 30 * 60 * 1000 ? 25 : 0; // 30 minutes
        const accuracyBonus = Math.floor(accuracy / 10) * 5;
        const totalXP = baseXP + timeBonus + accuracyBonus;
        
        this.addXP(totalXP);
        
        this.recordActivity('tutorial_complete', {
            tutorialId,
            timeSpent,
            accuracy,
            xpEarned: totalXP,
            timestamp: Date.now()
        });
        
        // Check achievements
        this.checkCompletionAchievements(tutorialId, timeSpent, accuracy);
        
        this.saveUserProfile();
        this.updateLevel();
    }

    trackCodeExecution(code, language = 'terraform') {
        this.currentSession.codeExecutions++;
        this.userProfile.stats.codeExecutions++;
        
        this.analytics.codeExecutions.push({
            timestamp: Date.now(),
            language,
            codeLength: code.length,
            sessionId: this.sessionStartTime
        });
        
        // Check code warrior achievement
        if (this.userProfile.stats.codeExecutions >= 10) {
            this.unlockAchievement('code_warrior');
        }
        
        this.saveAnalytics();
        this.saveUserProfile();
    }

    trackLabComplete(labId, timeSpent, score) {
        this.userProfile.stats.labsCompleted++;
        this.currentSession.labsCompleted++;
        
        this.recordActivity('lab_complete', {
            labId,
            timeSpent,
            score,
            timestamp: Date.now()
        });
        
        // Perfect score achievement
        if (score === 100) {
            this.unlockAchievement('perfectionist');
        }
        
        this.saveUserProfile();
    }

    // Level System
    updateLevel() {
        const xp = this.userProfile.totalXP;
        const newLevel = Math.floor(xp / 500) + 1; // 500 XP per level
        
        if (newLevel > this.userProfile.level) {
            const oldLevel = this.userProfile.level;
            this.userProfile.level = newLevel;
            
            this.showLevelUpNotification(oldLevel, newLevel);
            this.emit('levelUp', { oldLevel, newLevel, totalXP: xp });
        }
    }

    addXP(amount) {
        this.userProfile.totalXP += amount;
        this.updateLevel();
        this.saveUserProfile();
    }

    // Streak Tracking
    updateStreak() {
        const today = new Date().toDateString();
        const lastVisit = new Date(this.userProfile.lastVisit).toDateString();
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
        
        if (lastVisit === yesterday || lastVisit === today) {
            if (lastVisit === yesterday) {
                this.userProfile.stats.currentStreak++;
                this.userProfile.stats.longestStreak = Math.max(
                    this.userProfile.stats.longestStreak,
                    this.userProfile.stats.currentStreak
                );
            }
        } else if (lastVisit !== today) {
            this.userProfile.stats.currentStreak = 1;
        }
        
        // Check streak achievements
        if (this.userProfile.stats.currentStreak >= 5) {
            this.unlockAchievement('dedicated_learner');
        }
        
        this.userProfile.lastVisit = new Date().toISOString();
        this.saveUserProfile();
    }

    // Session Management
    startSessionTracking() {
        // Update streak
        this.updateStreak();
        
        // Track session start
        this.analytics.sessionHistory.push({
            start: this.sessionStartTime,
            end: null,
            activities: []
        });
        
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveSession();
        }, 30000);
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.endSession();
        });
    }

    saveSession() {
        this.currentSession.timeSpent = Date.now() - this.sessionStartTime;
        this.userProfile.stats.totalTimeSpent += 30000; // Add 30 seconds
        this.saveUserProfile();
    }

    endSession() {
        const sessionEnd = Date.now();
        const sessionDuration = sessionEnd - this.sessionStartTime;
        
        // Update analytics
        const currentSession = this.analytics.sessionHistory[this.analytics.sessionHistory.length - 1];
        currentSession.end = sessionEnd;
        currentSession.duration = sessionDuration;
        currentSession.activitiesCompleted = this.currentSession.activitiesCompleted;
        
        // Update daily activity
        const today = new Date().toDateString();
        if (!this.analytics.dailyActivity[today]) {
            this.analytics.dailyActivity[today] = { timeSpent: 0, activities: 0 };
        }
        this.analytics.dailyActivity[today].timeSpent += sessionDuration;
        this.analytics.dailyActivity[today].activities += this.currentSession.activitiesCompleted;
        
        // Check time-based achievements
        const hour = new Date().getHours();
        if (hour >= 22 || hour <= 2) {
            this.unlockAchievement('night_owl');
        }
        if (hour >= 5 && hour <= 7) {
            this.unlockAchievement('early_bird');
        }
        if (sessionDuration >= 4 * 60 * 60 * 1000) { // 4 hours
            this.unlockAchievement('marathon_runner');
        }
        
        this.saveAnalytics();
        this.saveUserProfile();
    }

    // Helper Methods
    findTutorialPath(tutorialId) {
        const paths = this.userProfile.progress;
        for (const category of Object.values(paths)) {
            if (category[tutorialId]) {
                return category[tutorialId];
            }
        }
        return null;
    }

    checkCompletionAchievements(tutorialId, timeSpent, accuracy) {
        if (timeSpent < 30 * 60 * 1000) { // 30 minutes
            this.unlockAchievement('speed_demon');
        }
        
        if (tutorialId.includes('terraform')) {
            const terraformCompleted = Object.values(this.userProfile.progress.terraform)
                .every(tutorial => tutorial.completed);
            if (terraformCompleted) {
                this.unlockAchievement('terraform_master');
            }
        }
        
        if (tutorialId.includes('openstack')) {
            const openstackCompleted = Object.values(this.userProfile.progress.openstack)
                .every(tutorial => tutorial.completed);
            if (openstackCompleted) {
                this.unlockAchievement('openstack_guru');
            }
        }
        
        // Check if all paths completed
        const allCompleted = Object.values(this.userProfile.progress)
            .every(category => Object.values(category).every(tutorial => tutorial.completed));
        if (allCompleted) {
            this.unlockAchievement('infrastructure_architect');
        }
    }

    checkAchievement(achievementId) {
        this.unlockAchievement(achievementId);
    }

    recordActivity(type, data) {
        const activity = {
            type,
            timestamp: Date.now(),
            ...data
        };
        
        const currentSession = this.analytics.sessionHistory[this.analytics.sessionHistory.length - 1];
        currentSession.activities.push(activity);
    }

    // Notifications
    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-text">
                    <div class="achievement-title">Achievement Unlocked!</div>
                    <div class="achievement-name">${achievement.title}</div>
                    <div class="achievement-desc">${achievement.description}</div>
                    <div class="achievement-xp">+${achievement.xp} XP</div>
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 1rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
            z-index: 10000;
            min-width: 300px;
            animation: achievementSlideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'achievementSlideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Play achievement sound (optional)
        this.playAchievementSound();
    }

    showLevelUpNotification(oldLevel, newLevel) {
        const notification = document.createElement('div');
        notification.className = 'level-up-notification';
        notification.innerHTML = `
            <div class="level-up-content">
                <div class="level-up-icon">🎉</div>
                <div class="level-up-text">
                    <div class="level-up-title">Level Up!</div>
                    <div class="level-up-levels">Level ${oldLevel} → ${newLevel}</div>
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #f59e0b, #d97706);
            color: white;
            padding: 1rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(245, 158, 11, 0.3);
            z-index: 10000;
            min-width: 250px;
            animation: achievementSlideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'achievementSlideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    playAchievementSound() {
        // Create achievement sound effect
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    // Event System
    initializeEventListeners() {
        // Listen for editor saves
        document.addEventListener('editor:save', (e) => {
            this.trackCodeExecution(e.detail);
        });
        
        // Listen for tutorial events
        document.addEventListener('tutorial:start', (e) => {
            this.trackTutorialStart(e.detail.tutorialId);
        });
        
        document.addEventListener('tutorial:complete', (e) => {
            const { tutorialId, timeSpent, accuracy } = e.detail;
            this.trackTutorialComplete(tutorialId, timeSpent, accuracy);
        });
        
        // Listen for lab events
        document.addEventListener('lab:complete', (e) => {
            const { labId, timeSpent, score } = e.detail;
            this.trackLabComplete(labId, timeSpent, score);
        });
    }

    emit(event, data) {
        const customEvent = new CustomEvent(`progress:${event}`, { detail: data });
        document.dispatchEvent(customEvent);
    }

    // Public API
    getProgress() {
        return this.userProfile.progress;
    }

    getStats() {
        return this.userProfile.stats;
    }

    getAchievements() {
        return this.achievements;
    }

    getAnalytics() {
        return this.analytics;
    }

    getUserProfile() {
        return this.userProfile;
    }

    exportData() {
        return {
            profile: this.userProfile,
            achievements: this.achievements,
            analytics: this.analytics,
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        try {
            if (data.profile) this.userProfile = data.profile;
            if (data.achievements) this.achievements = data.achievements;
            if (data.analytics) this.analytics = data.analytics;
            
            this.saveUserProfile();
            this.saveAchievements();
            this.saveAnalytics();
            
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    resetProgress() {
        localStorage.removeItem(this.storageKey);
        localStorage.removeItem(this.achievementsKey);
        localStorage.removeItem(this.analyticsKey);
        
        this.userProfile = this.loadUserProfile();
        this.achievements = this.loadAchievements();
        this.analytics = this.loadAnalytics();
        
        return true;
    }
}

// Add CSS for notifications
const progressStyles = `
<style>
@keyframes achievementSlideIn {
    from { transform: translateX(100%) scale(0.8); opacity: 0; }
    to { transform: translateX(0) scale(1); opacity: 1; }
}

@keyframes achievementSlideOut {
    from { transform: translateX(0) scale(1); opacity: 1; }
    to { transform: translateX(100%) scale(0.8); opacity: 0; }
}

.achievement-notification,
.level-up-notification {
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
}

.achievement-content,
.level-up-content {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.achievement-icon,
.level-up-icon {
    font-size: 2rem;
    line-height: 1;
}

.achievement-title,
.level-up-title {
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 0.25rem;
}

.achievement-name,
.level-up-levels {
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 0.25rem;
}

.achievement-desc {
    font-size: 0.9rem;
    opacity: 0.9;
    margin-bottom: 0.25rem;
}

.achievement-xp {
    font-size: 0.8rem;
    font-weight: 600;
    background: rgba(255,255,255,0.2);
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    display: inline-block;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', progressStyles);

// Export for use
window.ProgressTracker = ProgressTracker;