// Main Application - app.js
import { TutorialCard } from './components/tutorial-card.js';
import { CodeEditor } from './components/code-editor.js';
import { ProgressTracker } from './components/progress-tracker.js';
import { ThemeManager } from './utils/theme-manager.js';
import { NavigationManager } from './utils/navigation-manager.js';
import { NotificationManager } from './utils/notification-manager.js';

class LearningPlatformApp {
    constructor() {
        this.tutorials = [];
        this.labs = [];
        this.currentSection = 'home';
        this.initialized = false;
        
        // Initialize managers
        this.themeManager = new ThemeManager();
        this.navigationManager = new NavigationManager();
        this.notificationManager = new NotificationManager();
        this.progressTracker = new ProgressTracker();
        this.codeEditor = new CodeEditor();
        
        this.init();
    }
    
    async init() {
        try {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.setupApp());
            } else {
                this.setupApp();
            }
        } catch (error) {
            console.error('Failed to initialize app:', error);
            this.showErrorState();
        }
    }
    
    async setupApp() {
        try {
            // Initialize components
            await this.initializeComponents();
            
            // Load data
            await this.loadData();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize navigation
            this.navigationManager.init();
            
            // Hide loading screen and show app
            this.hideLoadingScreen();
            
            // Show notification
            this.notificationManager.show('Welcome to Path2Learning! 🚀', 'success');
            
            this.initialized = true;
        } catch (error) {
            console.error('Setup failed:', error);
            this.showErrorState();
        }
    }
    
    async initializeComponents() {
        // Register custom elements
        if (!customElements.get('tutorial-card')) {
            customElements.define('tutorial-card', TutorialCard);
        }
        
        // Initialize theme
        this.themeManager.init();
        
        // Initialize progress tracker
        this.progressTracker.init();
        
        // Initialize code editor
        this.codeEditor.init();
    }
    
    async loadData() {
        try {
            // Load tutorials data
            this.tutorials = await this.loadTutorials();
            
            // Load labs data
            this.labs = await this.loadLabs();
            
            // Render tutorials
            this.renderTutorials();
            
            // Render labs
            this.renderLabs();
            
            // Update progress
            this.updateProgress();
            
        } catch (error) {
            console.error('Failed to load data:', error);
            // Use fallback data if loading fails
            this.loadFallbackData();
        }
    }
    
    async loadTutorials() {
        // Simulate API call - in real app, this would fetch from a server
        return new Promise(resolve => {
            setTimeout(() => {
                resolve([
                    {
                        id: 'terraform-basics',
                        title: 'Terraform Basics',
                        description: 'Learn the fundamentals of Infrastructure as Code with Terraform',
                        category: 'terraform',
                        difficulty: 'beginner',
                        duration: '45 min',
                        progress: 0,
                        lessons: 8,
                        tags: ['IaC', 'Infrastructure', 'Beginner'],
                        code: `# Your first Terraform configuration
terraform {
  required_version = ">= 1.6.0"
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "1.53.0"
    }
  }
}

# Define a simple resource
resource "openstack_compute_instance_v2" "example" {
  name        = "my-first-instance"
  image_name  = "Ubuntu 22.04"
  flavor_name = "m1.small"
}`
                    },
                    {
                        id: 'openstack-intro',
                        title: 'OpenStack Introduction',
                        description: 'Understanding OpenStack cloud platform and its services',
                        category: 'openstack',
                        difficulty: 'beginner',
                        duration: '60 min',
                        progress: 25,
                        lessons: 10,
                        tags: ['Cloud', 'OpenStack', 'Services'],
                        code: `# OpenStack CLI examples
# List available images
openstack image list

# Create a new instance
openstack server create \\
  --image "Ubuntu 22.04" \\
  --flavor m1.small \\
  --network internal \\
  my-server

# Show instance details
openstack server show my-server`
                    },
                    {
                        id: 'terraform-modules',
                        title: 'Terraform Modules',
                        description: 'Create reusable infrastructure components with Terraform modules',
                        category: 'terraform',
                        difficulty: 'intermediate',
                        duration: '90 min',
                        progress: 0,
                        lessons: 12,
                        tags: ['Modules', 'Reusability', 'Best Practices'],
                        code: `# modules/vpc/main.tf
variable "vpc_cidr" {
  description = "CIDR block for VPC"
  type        = string
  default     = "10.0.0.0/16"
}

resource "openstack_networking_network_v2" "vpc" {
  name           = var.vpc_name
  admin_state_up = true
}

output "network_id" {
  value = openstack_networking_network_v2.vpc.id
}`
                    },
                    {
                        id: 'automation-cicd',
                        title: 'CI/CD Automation',
                        description: 'Implement continuous integration and deployment pipelines',
                        category: 'automation',
                        difficulty: 'advanced',
                        duration: '120 min',
                        progress: 0,
                        lessons: 15,
                        tags: ['CI/CD', 'GitHub Actions', 'Automation'],
                        code: `# .github/workflows/terraform.yml
name: Terraform CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  terraform:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Terraform
      uses: hashicorp/setup-terraform@v3
      
    - name: Terraform Format
      run: terraform fmt -check
      
    - name: Terraform Validate
      run: terraform validate`
                    }
                ]);
            }, 1000);
        });
    }
    
    async loadLabs() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve([
                    {
                        id: 'wordpress-deployment',
                        title: 'WordPress Deployment Lab',
                        description: 'Deploy a complete WordPress application with MariaDB backend',
                        difficulty: 'intermediate',
                        duration: '2 hours',
                        environment: 'realistic',
                        objectives: [
                            'Deploy MariaDB database server',
                            'Configure WordPress application',
                            'Set up networking and security',
                            'Configure floating IP access'
                        ],
                        completed: false
                    },
                    {
                        id: 'infrastructure-scaling',
                        title: 'Infrastructure Scaling',
                        description: 'Learn to scale infrastructure dynamically based on demand',
                        difficulty: 'advanced',
                        duration: '3 hours',
                        environment: 'realistic',
                        objectives: [
                            'Implement auto-scaling groups',
                            'Configure load balancers',
                            'Set up monitoring and alerts',
                            'Optimize resource utilization'
                        ],
                        completed: false
                    },
                    {
                        id: 'security-hardening',
                        title: 'Security Hardening',
                        description: 'Implement security best practices in cloud infrastructure',
                        difficulty: 'advanced',
                        duration: '2.5 hours',
                        environment: 'sandbox',
                        objectives: [
                            'Configure security groups',
                            'Implement network segmentation',
                            'Set up key management',
                            'Enable audit logging'
                        ],
                        completed: false
                    }
                ]);
            }, 1200);
        });
    }
    
    loadFallbackData() {
        this.tutorials = [];
        this.labs = [];
        this.renderTutorials();
        this.renderLabs();
        this.notificationManager.show('Using offline mode', 'warning');
    }
    
    renderTutorials() {
        const tutorialsGrid = document.getElementById('tutorials-grid');
        if (!tutorialsGrid) return;
        
        tutorialsGrid.innerHTML = '';
        
        this.tutorials.forEach(tutorial => {
            const tutorialElement = document.createElement('tutorial-card');
            tutorialElement.data = tutorial;
            tutorialElement.addEventListener('start-tutorial', (e) => {
                this.startTutorial(e.detail);
            });
            tutorialsGrid.appendChild(tutorialElement);
        });
    }
    
    renderLabs() {
        const labsGrid = document.getElementById('labs-grid');
        if (!labsGrid) return;
        
        labsGrid.innerHTML = '';
        
        this.labs.forEach(lab => {
            const labCard = this.createLabCard(lab);
            labsGrid.appendChild(labCard);
        });
    }
    
    createLabCard(lab) {
        const card = document.createElement('div');
        card.className = 'lab-card';
        card.dataset.labId = lab.id;
        
        card.innerHTML = `
            <div class="lab-header">
                <h3 class="lab-title">${lab.title}</h3>
                <span class="lab-difficulty">${lab.difficulty}</span>
            </div>
            <div class="lab-content">
                <p>${lab.description}</p>
                <div class="lab-objectives">
                    <h4>Learning Objectives:</h4>
                    <ul class="objectives-list">
                        ${lab.objectives.map(obj => `<li>${obj}</li>`).join('')}
                    </ul>
                </div>
                <div class="lab-meta">
                    <span class="meta-item">⏱️ ${lab.duration}</span>
                    <span class="meta-item">🌍 ${lab.environment}</span>
                </div>
                <button class="btn btn-primary" data-action="start-lab" data-lab-id="${lab.id}">
                    ${lab.completed ? 'Review Lab' : 'Start Lab'}
                </button>
            </div>
        `;
        
        return card;
    }
    
    setupEventListeners() {
        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-section]')) {
                e.preventDefault();
                this.navigateToSection(e.target.dataset.section);
            }
            
            if (e.target.matches('[data-action="start-learning"]')) {
                this.navigateToSection('tutorials');
            }
            
            if (e.target.matches('[data-action="view-labs"]')) {
                this.navigateToSection('labs');
            }
            
            if (e.target.matches('[data-action="start-lab"]')) {
                this.startLab(e.target.dataset.labId);
            }
            
            if (e.target.matches('[data-path]')) {
                this.startLearningPath(e.target.dataset.path);
            }
        });
        
        // Tutorial filters
        document.addEventListener('click', (e) => {
            if (e.target.matches('.filter-btn')) {
                this.filterTutorials(e.target.dataset.filter);
                
                // Update active state
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                e.target.classList.add('active');
            }
        });
        
        // Environment selection
        document.addEventListener('click', (e) => {
            if (e.target.matches('.env-card')) {
                this.selectEnvironment(e.target.dataset.env);
                
                // Update active state
                document.querySelectorAll('.env-card').forEach(card => {
                    card.classList.remove('active');
                });
                e.target.classList.add('active');
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case '1':
                        e.preventDefault();
                        this.navigateToSection('home');
                        break;
                    case '2':
                        e.preventDefault();
                        this.navigateToSection('tutorials');
                        break;
                    case '3':
                        e.preventDefault();
                        this.navigateToSection('labs');
                        break;
                    case '4':
                        e.preventDefault();
                        this.navigateToSection('progress');
                        break;
                }
            }
        });
        
        // Performance monitoring
        this.setupPerformanceMonitoring();
    }
    
    navigateToSection(sectionName) {
        this.navigationManager.navigateTo(sectionName);
        this.currentSection = sectionName;
        
        // Update progress if needed
        if (sectionName === 'progress') {
            this.updateProgress();
        }
    }
    
    startTutorial(tutorial) {
        this.codeEditor.openTutorial(tutorial);
        this.progressTracker.startTutorial(tutorial.id);
        this.notificationManager.show(`Started tutorial: ${tutorial.title}`, 'success');
    }
    
    startLab(labId) {
        const lab = this.labs.find(l => l.id === labId);
        if (lab) {
            this.notificationManager.show(`Starting lab: ${lab.title}`, 'info');
            // In a real app, this would navigate to the lab environment
            console.log('Starting lab:', lab);
        }
    }
    
    startLearningPath(pathType) {
        const pathTutorials = this.tutorials.filter(t => {
            switch (pathType) {
                case 'beginner':
                    return t.difficulty === 'beginner';
                case 'intermediate':
                    return t.difficulty === 'intermediate';
                case 'advanced':
                    return t.difficulty === 'advanced';
                default:
                    return false;
            }
        });
        
        this.navigateToSection('tutorials');
        this.filterTutorials(pathType);
        this.notificationManager.show(`Started ${pathType} learning path`, 'success');
    }
    
    filterTutorials(filter) {
        const tutorialCards = document.querySelectorAll('tutorial-card');
        
        tutorialCards.forEach(card => {
            const tutorial = card.data;
            const shouldShow = filter === 'all' || 
                              tutorial.category === filter ||
                              tutorial.difficulty === filter;
            
            card.style.display = shouldShow ? 'block' : 'none';
        });
    }
    
    selectEnvironment(environment) {
        this.currentEnvironment = environment;
        // Filter labs based on environment if needed
        console.log('Selected environment:', environment);
    }
    
    updateProgress() {
        this.progressTracker.updateDisplay();
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        
        if (loadingScreen && app) {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    app.style.display = 'block';
                    
                    // Trigger entrance animations
                    app.style.opacity = '0';
                    app.style.transform = 'translateY(20px)';
                    
                    requestAnimationFrame(() => {
                        app.style.transition = 'all 0.5s ease';
                        app.style.opacity = '1';
                        app.style.transform = 'translateY(0)';
                    });
                }, 300);
            }, 500);
        }
    }
    
    showErrorState() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.innerHTML = `
                <div class="error-state">
                    <h2>⚠️ Something went wrong</h2>
                    <p>Please refresh the page to try again.</p>
                    <button class="btn btn-primary" onclick="location.reload()">
                        Refresh Page
                    </button>
                </div>
            `;
        }
    }
    
    setupPerformanceMonitoring() {
        // Monitor Core Web Vitals
        if ('web-vital' in window) {
            import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
                getCLS(console.log);
                getFID(console.log);
                getFCP(console.log);
                getLCP(console.log);
                getTTFB(console.log);
            });
        }
        
        // Monitor memory usage
        if ('memory' in performance) {
            setInterval(() => {
                const memory = performance.memory;
                if (memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
                    console.warn('High memory usage detected');
                }
            }, 30000);
        }
    }
}

// Initialize app when module loads
const app = new LearningPlatformApp();

// Export for debugging
window.app = app;

export default LearningPlatformApp;