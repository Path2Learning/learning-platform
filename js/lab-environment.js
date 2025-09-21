// Lab Environment System for Path2Learning Platform
// Provides realistic hands-on lab scenarios with sandboxed environments and validation

class LabEnvironment {
    constructor(progressTracker) {
        this.progressTracker = progressTracker;
        this.currentLab = null;
        this.labContainer = null;
        this.labData = {};
        this.labState = {};
        this.startTime = null;
        this.submissions = [];
        this.labEditor = null;
        
        this.loadLabData();
        this.createLabInterface();
    }

    loadLabData() {
        this.labData = {
            'basic-infrastructure': {
                title: '🏗️ Basic Infrastructure Deployment',
                description: 'Deploy a complete web application infrastructure with compute, networking, and storage',
                difficulty: 'beginner',
                estimatedTime: 60,
                prerequisites: ['terraform-basics'],
                scenario: 'Deploy a scalable web application infrastructure for a startup company',
                objectives: [
                    'Create a secure network infrastructure',
                    'Deploy compute instances with proper configuration',
                    'Set up load balancing and auto-scaling',
                    'Configure monitoring and logging'
                ],
                resources: {
                    compute_instances: 2,
                    networks: 1,
                    security_groups: 2,
                    load_balancers: 1,
                    storage_volumes: 2
                },
                tasks: [
                    {
                        id: 'network-setup',
                        title: 'Network Infrastructure',
                        description: 'Create a private network with proper CIDR allocation and security groups',
                        points: 25,
                        validation: {
                            type: 'terraform',
                            checks: [
                                {
                                    resource: 'openstack_networking_network_v2',
                                    count: 1,
                                    properties: ['name', 'admin_state_up']
                                },
                                {
                                    resource: 'openstack_networking_subnet_v2',
                                    count: 1,
                                    properties: ['cidr', 'ip_version']
                                },
                                {
                                    resource: 'openstack_networking_secgroup_v2',
                                    count: 2,
                                    properties: ['name', 'description']
                                }
                            ]
                        },
                        hints: [
                            'Create a network with CIDR 192.168.1.0/24',
                            'Add security groups for web and database tiers',
                            'Enable admin_state_up for network resources'
                        ]
                    },
                    {
                        id: 'compute-deployment',
                        title: 'Compute Instances',
                        description: 'Deploy web servers with proper configuration and user data',
                        points: 30,
                        validation: {
                            type: 'terraform',
                            checks: [
                                {
                                    resource: 'openstack_compute_instance_v2',
                                    count: 2,
                                    properties: ['name', 'image_name', 'flavor_name', 'user_data']
                                },
                                {
                                    resource: 'openstack_networking_floatingip_v2',
                                    count: 1,
                                    properties: ['pool']
                                }
                            ]
                        },
                        hints: [
                            'Use count parameter for multiple instances',
                            'Include user_data for automatic configuration',
                            'Assign floating IP for external access'
                        ]
                    },
                    {
                        id: 'load-balancer',
                        title: 'Load Balancer Setup',
                        description: 'Configure load balancer with health checks and member pools',
                        points: 25,
                        validation: {
                            type: 'terraform',
                            checks: [
                                {
                                    resource: 'openstack_lb_loadbalancer_v2',
                                    count: 1,
                                    properties: ['name', 'vip_subnet_id']
                                },
                                {
                                    resource: 'openstack_lb_pool_v2',
                                    count: 1,
                                    properties: ['protocol', 'lb_method']
                                },
                                {
                                    resource: 'openstack_lb_monitor_v2',
                                    count: 1,
                                    properties: ['type', 'delay', 'timeout']
                                }
                            ]
                        },
                        hints: [
                            'Use ROUND_ROBIN for lb_method',
                            'Set up HTTP health monitoring',
                            'Configure proper timeouts and delays'
                        ]
                    },
                    {
                        id: 'storage-configuration',
                        title: 'Storage Configuration',
                        description: 'Attach persistent storage volumes to instances',
                        points: 20,
                        validation: {
                            type: 'terraform',
                            checks: [
                                {
                                    resource: 'openstack_blockstorage_volume_v3',
                                    count: 2,
                                    properties: ['name', 'size', 'volume_type']
                                },
                                {
                                    resource: 'openstack_compute_volume_attach_v2',
                                    count: 2,
                                    properties: ['instance_id', 'volume_id']
                                }
                            ]
                        },
                        hints: [
                            'Create volumes with appropriate size',
                            'Attach volumes to instances',
                            'Use consistent naming convention'
                        ]
                    }
                ],
                starterCode: `# Basic Infrastructure Lab
# Complete the configuration to deploy a scalable web application

terraform {
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 1.48.0"
    }
  }
}

provider "openstack" {
  # Configuration from environment
}

# Variables
variable "project_name" {
  description = "Project name for resource naming"
  type        = string
  default     = "webapp"
}

variable "environment" {
  description = "Environment (dev, staging, prod)"
  type        = string
  default     = "dev"
}

# TODO: Create network infrastructure
# Hint: You need network, subnet, and security groups

# TODO: Deploy compute instances
# Hint: Create 2 web server instances with user data

# TODO: Set up load balancer
# Hint: Include loadbalancer, pool, and health monitor

# TODO: Configure storage
# Hint: Create volumes and attach to instances

# Outputs
output "load_balancer_ip" {
  description = "Load balancer public IP"
  value       = # TODO: Add load balancer floating IP
}

output "instance_ips" {
  description = "Instance private IPs"
  value       = # TODO: Add instance IPs
}`,
                solutionCode: `# Basic Infrastructure Lab - Complete Solution
terraform {
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 1.48.0"
    }
  }
}

provider "openstack" {
  # Configuration from environment
}

# Variables
variable "project_name" {
  description = "Project name for resource naming"
  type        = string
  default     = "webapp"
}

variable "environment" {
  description = "Environment (dev, staging, prod)"
  type        = string
  default     = "dev"
}

# Network Infrastructure
resource "openstack_networking_network_v2" "private_network" {
  name           = "\${var.project_name}-\${var.environment}-network"
  admin_state_up = "true"
}

resource "openstack_networking_subnet_v2" "private_subnet" {
  name       = "\${var.project_name}-\${var.environment}-subnet"
  network_id = openstack_networking_network_v2.private_network.id
  cidr       = "192.168.1.0/24"
  ip_version = 4
  
  allocation_pool {
    start = "192.168.1.10"
    end   = "192.168.1.200"
  }
  
  dns_nameservers = ["8.8.8.8", "1.1.1.1"]
}

# Security Groups
resource "openstack_networking_secgroup_v2" "web_sg" {
  name        = "\${var.project_name}-web-sg"
  description = "Security group for web servers"
}

resource "openstack_networking_secgroup_v2" "db_sg" {
  name        = "\${var.project_name}-db-sg"
  description = "Security group for database servers"
}

# Security Group Rules
resource "openstack_networking_secgroup_rule_v2" "web_http" {
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = 80
  port_range_max    = 80
  remote_ip_prefix  = "0.0.0.0/0"
  security_group_id = openstack_networking_secgroup_v2.web_sg.id
}

resource "openstack_networking_secgroup_rule_v2" "web_https" {
  direction         = "ingress"
  ethertype         = "IPv4"
  protocol          = "tcp"
  port_range_min    = 443
  port_range_max    = 443
  remote_ip_prefix  = "0.0.0.0/0"
  security_group_id = openstack_networking_secgroup_v2.web_sg.id
}

# Compute Instances
resource "openstack_compute_instance_v2" "web_servers" {
  count           = 2
  name            = "\${var.project_name}-web-\${count.index + 1}"
  image_name      = "Ubuntu 22.04 LTS"
  flavor_name     = "m1.small"
  security_groups = [openstack_networking_secgroup_v2.web_sg.name]
  
  network {
    uuid = openstack_networking_network_v2.private_network.id
  }
  
  user_data = base64encode(<<-EOF
    #!/bin/bash
    apt-get update
    apt-get install -y nginx
    systemctl start nginx
    systemctl enable nginx
    echo "<h1>Web Server \${count.index + 1}</h1>" > /var/www/html/index.html
  EOF
  )
}

# Load Balancer
resource "openstack_lb_loadbalancer_v2" "web_lb" {
  name          = "\${var.project_name}-loadbalancer"
  vip_subnet_id = openstack_networking_subnet_v2.private_subnet.id
}

resource "openstack_lb_listener_v2" "web_listener" {
  name                     = "\${var.project_name}-listener"
  protocol                 = "HTTP"
  protocol_port            = 80
  loadbalancer_id          = openstack_lb_loadbalancer_v2.web_lb.id
}

resource "openstack_lb_pool_v2" "web_pool" {
  name        = "\${var.project_name}-pool"
  protocol    = "HTTP"
  lb_method   = "ROUND_ROBIN"
  listener_id = openstack_lb_listener_v2.web_listener.id
}

resource "openstack_lb_monitor_v2" "web_monitor" {
  name           = "\${var.project_name}-monitor"
  pool_id        = openstack_lb_pool_v2.web_pool.id
  type           = "HTTP"
  delay          = 30
  timeout        = 10
  max_retries    = 3
  url_path       = "/"
  http_method    = "GET"
  expected_codes = "200"
}

resource "openstack_lb_member_v2" "web_members" {
  count         = 2
  name          = "\${var.project_name}-member-\${count.index + 1}"
  address       = openstack_compute_instance_v2.web_servers[count.index].access_ip_v4
  protocol_port = 80
  pool_id       = openstack_lb_pool_v2.web_pool.id
  subnet_id     = openstack_networking_subnet_v2.private_subnet.id
}

# Storage Volumes
resource "openstack_blockstorage_volume_v3" "web_volumes" {
  count       = 2
  name        = "\${var.project_name}-volume-\${count.index + 1}"
  size        = 10
  volume_type = "standard"
}

resource "openstack_compute_volume_attach_v2" "web_attachments" {
  count       = 2
  instance_id = openstack_compute_instance_v2.web_servers[count.index].id
  volume_id   = openstack_blockstorage_volume_v3.web_volumes[count.index].id
}

# Floating IP for Load Balancer
resource "openstack_networking_floatingip_v2" "lb_fip" {
  pool = "public"
}

resource "openstack_networking_floatingip_associate_v2" "lb_fip_assoc" {
  floating_ip = openstack_networking_floatingip_v2.lb_fip.address
  port_id     = openstack_lb_loadbalancer_v2.web_lb.vip_port_id
}

# Outputs
output "load_balancer_ip" {
  description = "Load balancer public IP"
  value       = openstack_networking_floatingip_v2.lb_fip.address
}

output "instance_ips" {
  description = "Instance private IPs"
  value       = openstack_compute_instance_v2.web_servers[*].access_ip_v4
}`
            },
            
            'database-integration': {
                title: '🗄️ Database Integration Lab',
                description: 'Set up managed database services with backup and monitoring',
                difficulty: 'intermediate',
                estimatedTime: 75,
                prerequisites: ['basic-infrastructure'],
                scenario: 'Add database layer to your web application with HA and backup strategies',
                objectives: [
                    'Deploy managed database service',
                    'Configure database security and access',
                    'Set up automated backups',
                    'Implement database monitoring'
                ],
                resources: {
                    databases: 1,
                    database_users: 2,
                    security_groups: 1,
                    backup_configs: 1
                },
                starterCode: `# Database Integration Lab
# Add database layer to your infrastructure

# TODO: Add database instance
# TODO: Configure database security
# TODO: Set up database users
# TODO: Configure backup strategy`,
                tasks: [
                    {
                        id: 'database-instance',
                        title: 'Database Deployment',
                        description: 'Create managed database instance with proper configuration',
                        points: 40
                    },
                    {
                        id: 'database-security',
                        title: 'Security Configuration',
                        description: 'Set up database security groups and access controls',
                        points: 30
                    },
                    {
                        id: 'backup-strategy',
                        title: 'Backup Configuration',
                        description: 'Configure automated backups and retention policies',
                        points: 30
                    }
                ]
            }
        };
    }

    createLabInterface() {
        const labHTML = `
            <div id="lab-environment" class="lab-environment" style="display: none;">
                <div class="lab-overlay" onclick="labEnvironment.closeLab()"></div>
                <div class="lab-container">
                    <div class="lab-header">
                        <div class="lab-info">
                            <h2 id="lab-title">Lab Title</h2>
                            <div class="lab-meta">
                                <span id="lab-difficulty">📈 Intermediate</span>
                                <span id="lab-time">⏱️ 0 min</span>
                                <span id="lab-score">🎯 0/100</span>
                            </div>
                        </div>
                        <button class="close-lab" onclick="labEnvironment.closeLab()">×</button>
                    </div>
                    
                    <div class="lab-body">
                        <div class="lab-sidebar">
                            <div class="lab-scenario">
                                <h3>📋 Scenario</h3>
                                <p id="lab-scenario-text">Lab scenario description</p>
                            </div>
                            
                            <div class="lab-objectives">
                                <h3>🎯 Objectives</h3>
                                <ul id="lab-objectives-list">
                                    <!-- Objectives will be populated here -->
                                </ul>
                            </div>
                            
                            <div class="lab-tasks">
                                <h3>📝 Tasks</h3>
                                <div id="lab-tasks-list">
                                    <!-- Tasks will be populated here -->
                                </div>
                            </div>
                            
                            <div class="lab-resources">
                                <h3>📊 Resources</h3>
                                <div id="lab-resources-list">
                                    <!-- Resource tracking -->
                                </div>
                            </div>
                        </div>
                        
                        <div class="lab-workspace">
                            <div class="lab-editor-section">
                                <div class="lab-editor-header">
                                    <h3>💻 Infrastructure Code</h3>
                                    <div class="lab-editor-actions">
                                        <button id="validate-lab" class="btn btn-primary">✅ Validate</button>
                                        <button id="deploy-lab" class="btn btn-success">🚀 Deploy</button>
                                        <button id="destroy-lab" class="btn btn-danger">💥 Destroy</button>
                                        <button id="reset-lab" class="btn btn-secondary">🔄 Reset</button>
                                    </div>
                                </div>
                                <div id="lab-editor" style="height: 400px; border: 1px solid #e2e8f0; border-radius: 8px;"></div>
                            </div>
                            
                            <div class="lab-output-section">
                                <div class="lab-tabs">
                                    <button class="lab-tab active" data-tab="console">🖥️ Console</button>
                                    <button class="lab-tab" data-tab="validation">✅ Validation</button>
                                    <button class="lab-tab" data-tab="topology">🔗 Topology</button>
                                    <button class="lab-tab" data-tab="monitoring">📊 Monitoring</button>
                                </div>
                                
                                <div class="lab-tab-content">
                                    <div id="lab-console" class="lab-tab-panel active">
                                        <div class="console-output" id="console-output">
                                            <div class="console-line">🚀 Lab environment ready...</div>
                                        </div>
                                    </div>
                                    
                                    <div id="lab-validation" class="lab-tab-panel">
                                        <div id="validation-results">
                                            <p>Run validation to see results...</p>
                                        </div>
                                    </div>
                                    
                                    <div id="lab-topology" class="lab-tab-panel">
                                        <div id="topology-diagram">
                                            <p>Deploy infrastructure to see topology...</p>
                                        </div>
                                    </div>
                                    
                                    <div id="lab-monitoring" class="lab-tab-panel">
                                        <div id="monitoring-dashboard">
                                            <p>Monitoring data will appear after deployment...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="lab-footer">
                        <div class="lab-progress">
                            <span>Progress: <span id="lab-progress-percent">0</span>% Complete</span>
                            <div class="lab-progress-bar">
                                <div id="lab-progress-fill" class="lab-progress-fill" style="width: 0%"></div>
                            </div>
                        </div>
                        
                        <div class="lab-actions">
                            <button id="submit-lab" class="btn btn-success" onclick="labEnvironment.submitLab()">
                                🎉 Submit Lab
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', labHTML);
        this.labContainer = document.getElementById('lab-environment');
        
        this.addLabStyles();
        this.setupLabEventListeners();
    }

    startLab(labId) {
        const lab = this.labData[labId];
        if (!lab) {
            console.error('Lab not found:', labId);
            return;
        }
        
        this.currentLab = labId;
        this.startTime = Date.now();
        this.submissions = [];
        this.labState = {
            deployed: false,
            validated: false,
            score: 0,
            completedTasks: [],
            resources: {}
        };
        
        this.setupLab(lab);
        this.showLab();
        this.initializeLabEditor(lab);
    }

    setupLab(lab) {
        // Update header
        document.getElementById('lab-title').textContent = lab.title;
        document.getElementById('lab-difficulty').textContent = `📈 ${lab.difficulty}`;
        
        // Setup scenario
        document.getElementById('lab-scenario-text').textContent = lab.scenario;
        
        // Setup objectives
        const objectivesList = document.getElementById('lab-objectives-list');
        objectivesList.innerHTML = lab.objectives.map(obj => `
            <li class="lab-objective">
                <span class="objective-status">⏳</span>
                <span class="objective-text">${obj}</span>
            </li>
        `).join('');
        
        // Setup tasks
        const tasksList = document.getElementById('lab-tasks-list');
        tasksList.innerHTML = lab.tasks.map(task => `
            <div class="lab-task" data-task-id="${task.id}">
                <div class="task-header">
                    <span class="task-status">⏳</span>
                    <span class="task-title">${task.title}</span>
                    <span class="task-points">${task.points}pts</span>
                </div>
                <div class="task-description">${task.description}</div>
            </div>
        `).join('');
        
        // Setup resources
        const resourcesList = document.getElementById('lab-resources-list');
        resourcesList.innerHTML = Object.entries(lab.resources).map(([resource, count]) => `
            <div class="resource-item">
                <span class="resource-name">${resource.replace('_', ' ')}</span>
                <span class="resource-count">0/${count}</span>
            </div>
        `).join('');
        
        this.updateLabProgress();
    }

    initializeLabEditor(lab) {
        if (this.labEditor) {
            this.labEditor.dispose();
        }
        
        this.labEditor = monaco.editor.create(document.getElementById('lab-editor'), {
            value: lab.starterCode || '# Lab code goes here...',
            language: 'hcl',
            theme: document.body.getAttribute('data-theme') === 'dark' ? 'vs-dark' : 'vs-light',
            automaticLayout: true,
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            wordWrap: 'on'
        });
    }

    validateLab() {
        const lab = this.labData[this.currentLab];
        const code = this.labEditor.getValue();
        
        this.addConsoleOutput('🔍 Validating infrastructure configuration...');
        
        // Simulate validation process
        setTimeout(() => {
            const results = this.performValidation(lab, code);
            this.displayValidationResults(results);
            this.updateTaskStatuses(results);
            this.updateLabProgress();
        }, 2000);
    }

    performValidation(lab, code) {
        const results = {
            passed: 0,
            total: 0,
            tasks: {},
            score: 0
        };
        
        lab.tasks.forEach(task => {
            const taskResult = this.validateTask(task, code);
            results.tasks[task.id] = taskResult;
            results.total += task.points;
            if (taskResult.passed) {
                results.passed += task.points;
                this.labState.completedTasks.push(task.id);
            }
        });
        
        results.score = Math.round((results.passed / results.total) * 100);
        this.labState.score = results.score;
        this.labState.validated = true;
        
        return results;
    }

    validateTask(task, code) {
        const result = {
            passed: false,
            errors: [],
            warnings: []
        };
        
        if (task.validation && task.validation.type === 'terraform') {
            for (const check of task.validation.checks) {
                const resourceRegex = new RegExp(`resource\\s+"${check.resource}"\\s+"\\w+"\\s*{[^}]*}`, 'g');
                const matches = code.match(resourceRegex) || [];
                
                if (matches.length < check.count) {
                    result.errors.push(`Expected ${check.count} ${check.resource} resources, found ${matches.length}`);
                } else {
                    // Check properties
                    for (const match of matches.slice(0, check.count)) {
                        for (const prop of check.properties || []) {
                            if (!match.includes(prop)) {
                                result.warnings.push(`Missing property '${prop}' in ${check.resource}`);
                            }
                        }
                    }
                }
            }
        }
        
        result.passed = result.errors.length === 0;
        return result;
    }

    displayValidationResults(results) {
        const validationPanel = document.getElementById('validation-results');
        
        let html = `
            <div class="validation-summary">
                <h3>📊 Validation Results</h3>
                <div class="score-display">
                    <span class="score-value">${results.score}/100</span>
                    <span class="score-label">Overall Score</span>
                </div>
            </div>
            
            <div class="task-results">
        `;
        
        Object.entries(results.tasks).forEach(([taskId, result]) => {
            const task = this.labData[this.currentLab].tasks.find(t => t.id === taskId);
            html += `
                <div class="task-result ${result.passed ? 'passed' : 'failed'}">
                    <div class="task-result-header">
                        <span class="result-icon">${result.passed ? '✅' : '❌'}</span>
                        <span class="task-name">${task.title}</span>
                        <span class="task-score">${result.passed ? task.points : 0}/${task.points}pts</span>
                    </div>
                    
                    ${result.errors.length > 0 ? `
                        <div class="result-errors">
                            <strong>Errors:</strong>
                            <ul>
                                ${result.errors.map(error => `<li>${error}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    
                    ${result.warnings.length > 0 ? `
                        <div class="result-warnings">
                            <strong>Warnings:</strong>
                            <ul>
                                ${result.warnings.map(warning => `<li>${warning}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        validationPanel.innerHTML = html;
        
        // Switch to validation tab
        this.switchLabTab('validation');
    }

    deployLab() {
        if (!this.labState.validated) {
            this.addConsoleOutput('❌ Please validate your configuration first');
            return;
        }
        
        if (this.labState.score < 70) {
            this.addConsoleOutput('⚠️ Score too low for deployment. Fix validation errors first.');
            return;
        }
        
        this.addConsoleOutput('🚀 Starting infrastructure deployment...');
        this.labState.deployed = false;
        
        // Simulate deployment process
        const deploymentSteps = [
            'Initializing Terraform...',
            'Planning infrastructure changes...',
            'Creating network resources...',
            'Deploying compute instances...',
            'Configuring load balancer...',
            'Setting up monitoring...',
            'Deployment complete!'
        ];
        
        deploymentSteps.forEach((step, index) => {
            setTimeout(() => {
                this.addConsoleOutput(`⏳ ${step}`);
                if (index === deploymentSteps.length - 1) {
                    this.labState.deployed = true;
                    this.addConsoleOutput('✅ Infrastructure deployed successfully!');
                    this.generateTopologyDiagram();
                    this.startMonitoring();
                }
            }, (index + 1) * 1500);
        });
    }

    destroyLab() {
        if (!this.labState.deployed) {
            this.addConsoleOutput('⚠️ No infrastructure to destroy');
            return;
        }
        
        this.addConsoleOutput('💥 Destroying infrastructure...');
        
        setTimeout(() => {
            this.labState.deployed = false;
            this.addConsoleOutput('✅ Infrastructure destroyed successfully');
            document.getElementById('topology-diagram').innerHTML = '<p>Deploy infrastructure to see topology...</p>';
            document.getElementById('monitoring-dashboard').innerHTML = '<p>Monitoring data will appear after deployment...</p>';
        }, 3000);
    }

    resetLab() {
        const lab = this.labData[this.currentLab];
        this.labEditor.setValue(lab.starterCode || '');
        this.labState = {
            deployed: false,
            validated: false,
            score: 0,
            completedTasks: [],
            resources: {}
        };
        
        document.getElementById('console-output').innerHTML = '<div class="console-line">🚀 Lab environment reset...</div>';
        this.updateLabProgress();
        this.addConsoleOutput('🔄 Lab environment reset');
    }

    generateTopologyDiagram() {
        const topologyPanel = document.getElementById('topology-diagram');
        
        // Simple ASCII-style topology
        topologyPanel.innerHTML = `
            <div class="topology-container">
                <h4>🔗 Infrastructure Topology</h4>
                <div class="topology-diagram">
                    <div class="topology-layer">
                        <div class="topology-component load-balancer">
                            <span class="component-icon">⚖️</span>
                            <span class="component-label">Load Balancer</span>
                            <span class="component-status">✅ Active</span>
                        </div>
                    </div>
                    
                    <div class="topology-layer">
                        <div class="topology-component web-server">
                            <span class="component-icon">🖥️</span>
                            <span class="component-label">Web Server 1</span>
                            <span class="component-status">✅ Running</span>
                        </div>
                        <div class="topology-component web-server">
                            <span class="component-icon">🖥️</span>
                            <span class="component-label">Web Server 2</span>
                            <span class="component-status">✅ Running</span>
                        </div>
                    </div>
                    
                    <div class="topology-layer">
                        <div class="topology-component network">
                            <span class="component-icon">🌐</span>
                            <span class="component-label">Private Network</span>
                            <span class="component-status">✅ Connected</span>
                        </div>
                    </div>
                    
                    <div class="topology-layer">
                        <div class="topology-component storage">
                            <span class="component-icon">💾</span>
                            <span class="component-label">Storage Volumes</span>
                            <span class="component-status">✅ Attached</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.switchLabTab('topology');
    }

    startMonitoring() {
        const monitoringPanel = document.getElementById('monitoring-dashboard');
        
        monitoringPanel.innerHTML = `
            <div class="monitoring-container">
                <h4>📊 Live Monitoring</h4>
                
                <div class="metrics-grid">
                    <div class="metric-card">
                        <div class="metric-icon">🚀</div>
                        <div class="metric-info">
                            <div class="metric-value">99.9%</div>
                            <div class="metric-label">Uptime</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">⚡</div>
                        <div class="metric-info">
                            <div class="metric-value">45ms</div>
                            <div class="metric-label">Response Time</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">📈</div>
                        <div class="metric-info">
                            <div class="metric-value">1,247</div>
                            <div class="metric-label">Requests/min</div>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <div class="metric-icon">💾</div>
                        <div class="metric-info">
                            <div class="metric-value">23%</div>
                            <div class="metric-label">CPU Usage</div>
                        </div>
                    </div>
                </div>
                
                <div class="monitoring-logs">
                    <h5>Recent Events</h5>
                    <div class="log-entries">
                        <div class="log-entry">✅ Load balancer health check passed</div>
                        <div class="log-entry">📊 Metrics collected successfully</div>
                        <div class="log-entry">🔄 Auto-scaling evaluation completed</div>
                        <div class="log-entry">✅ Backup process started</div>
                    </div>
                </div>
            </div>
        `;
        
        this.switchLabTab('monitoring');
    }

    updateTaskStatuses(results) {
        Object.entries(results.tasks).forEach(([taskId, result]) => {
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskElement) {
                const statusElement = taskElement.querySelector('.task-status');
                statusElement.textContent = result.passed ? '✅' : '❌';
                taskElement.classList.toggle('completed', result.passed);
            }
        });
    }

    updateLabProgress() {
        const lab = this.labData[this.currentLab];
        const totalTasks = lab.tasks.length;
        const completedTasks = this.labState.completedTasks.length;
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
        
        document.getElementById('lab-progress-percent').textContent = progress;
        document.getElementById('lab-progress-fill').style.width = `${progress}%`;
        document.getElementById('lab-score').textContent = `🎯 ${this.labState.score}/100`;
        
        // Update time
        if (this.startTime) {
            const elapsed = Math.round((Date.now() - this.startTime) / 60000);
            document.getElementById('lab-time').textContent = `⏱️ ${elapsed} min`;
        }
    }

    submitLab() {
        if (!this.labState.validated) {
            this.addConsoleOutput('❌ Please validate your lab first');
            return;
        }
        
        if (this.labState.score < 70) {
            this.addConsoleOutput('❌ Minimum score of 70% required for submission');
            return;
        }
        
        const timeSpent = Date.now() - this.startTime;
        const submission = {
            labId: this.currentLab,
            score: this.labState.score,
            timeSpent,
            completedTasks: this.labState.completedTasks,
            submittedAt: new Date().toISOString()
        };
        
        this.submissions.push(submission);
        
        // Notify progress tracker
        if (this.progressTracker) {
            const event = new CustomEvent('lab:complete', {
                detail: {
                    labId: this.currentLab,
                    timeSpent,
                    score: this.labState.score
                }
            });
            document.dispatchEvent(event);
        }
        
        this.showLabCompletion(submission);
    }

    showLabCompletion(submission) {
        const modal = document.createElement('div');
        modal.className = 'lab-completion-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content">
                <div class="completion-header">
                    <h2>🎉 Lab Completed!</h2>
                </div>
                
                <div class="completion-stats">
                    <div class="stat-item">
                        <div class="stat-value">${submission.score}</div>
                        <div class="stat-label">Final Score</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${Math.round(submission.timeSpent / 60000)}</div>
                        <div class="stat-label">Minutes</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${submission.completedTasks.length}</div>
                        <div class="stat-label">Tasks Complete</div>
                    </div>
                </div>
                
                <div class="completion-feedback">
                    ${submission.score >= 90 ? 
                        '<p>🌟 Excellent work! You have mastered this lab.</p>' :
                        submission.score >= 80 ?
                        '<p>👍 Great job! You completed the lab successfully.</p>' :
                        '<p>✅ Good work! Consider reviewing areas for improvement.</p>'
                    }
                </div>
                
                <div class="completion-actions">
                    <button class="btn btn-primary" onclick="this.closest('.lab-completion-modal').remove()">
                        Continue Learning
                    </button>
                    <button class="btn btn-secondary" onclick="labEnvironment.resetLab(); this.closest('.lab-completion-modal').remove();">
                        Try Again
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        this.addConsoleOutput(`🎉 Lab submitted! Score: ${submission.score}/100`);
    }

    addConsoleOutput(message) {
        const consoleOutput = document.getElementById('console-output');
        const timestamp = new Date().toLocaleTimeString();
        const line = document.createElement('div');
        line.className = 'console-line';
        line.innerHTML = `<span class="console-timestamp">[${timestamp}]</span> ${message}`;
        consoleOutput.appendChild(line);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    switchLabTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.lab-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        
        // Update tab panels
        document.querySelectorAll('.lab-tab-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `lab-${tabName}`);
        });
    }

    setupLabEventListeners() {
        // Tab switching
        document.querySelectorAll('.lab-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchLabTab(tab.dataset.tab);
            });
        });
        
        // Lab actions
        document.getElementById('validate-lab').addEventListener('click', () => this.validateLab());
        document.getElementById('deploy-lab').addEventListener('click', () => this.deployLab());
        document.getElementById('destroy-lab').addEventListener('click', () => this.destroyLab());
        document.getElementById('reset-lab').addEventListener('click', () => this.resetLab());
    }

    showLab() {
        this.labContainer.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeLab() {
        this.labContainer.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        if (this.labEditor) {
            this.labEditor.dispose();
            this.labEditor = null;
        }
        
        this.currentLab = null;
    }

    addLabStyles() {
        if (document.getElementById('lab-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'lab-styles';
        styles.textContent = `
            .lab-environment {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 9997;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .lab-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .lab-container {
                position: relative;
                background: white;
                border-radius: 16px;
                width: 98%;
                max-width: 1600px;
                height: 95vh;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .lab-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 2rem;
                background: linear-gradient(135deg, #059669, #10b981);
                color: white;
            }
            
            .lab-info h2 {
                margin: 0 0 0.5rem 0;
                font-size: 1.5rem;
            }
            
            .lab-meta {
                display: flex;
                gap: 2rem;
                font-size: 0.9rem;
                opacity: 0.9;
            }
            
            .close-lab {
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
            
            .close-lab:hover {
                opacity: 1;
            }
            
            .lab-body {
                display: flex;
                flex: 1;
                overflow: hidden;
            }
            
            .lab-sidebar {
                width: 350px;
                background: #f8fafc;
                border-right: 1px solid #e2e8f0;
                overflow-y: auto;
                padding: 1.5rem;
            }
            
            .lab-sidebar h3 {
                margin: 0 0 1rem 0;
                font-size: 1.1rem;
                color: #374151;
            }
            
            .lab-sidebar > div {
                margin-bottom: 2rem;
            }
            
            .lab-objective {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 0;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .objective-status {
                font-size: 1.1rem;
            }
            
            .lab-task {
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1rem;
                transition: all 0.2s;
            }
            
            .lab-task.completed {
                background: #f0fdf4;
                border-color: #22c55e;
            }
            
            .task-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
            }
            
            .task-title {
                font-weight: 600;
                color: #374151;
            }
            
            .task-points {
                background: #2563eb;
                color: white;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                font-weight: 600;
            }
            
            .task-description {
                font-size: 0.9rem;
                color: #64748b;
            }
            
            .resource-item {
                display: flex;
                justify-content: space-between;
                padding: 0.5rem 0;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .resource-name {
                text-transform: capitalize;
                color: #374151;
            }
            
            .resource-count {
                font-weight: 600;
                color: #2563eb;
            }
            
            .lab-workspace {
                flex: 1;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .lab-editor-section {
                flex: 1;
                display: flex;
                flex-direction: column;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .lab-editor-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem 1.5rem;
                background: #f8fafc;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .lab-editor-header h3 {
                margin: 0;
                color: #374151;
            }
            
            .lab-editor-actions {
                display: flex;
                gap: 0.5rem;
            }
            
            .lab-output-section {
                height: 300px;
                display: flex;
                flex-direction: column;
            }
            
            .lab-tabs {
                display: flex;
                background: #f8fafc;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .lab-tab {
                padding: 0.75rem 1.5rem;
                border: none;
                background: none;
                cursor: pointer;
                font-weight: 500;
                color: #64748b;
                border-bottom: 2px solid transparent;
                transition: all 0.2s;
            }
            
            .lab-tab.active {
                color: #2563eb;
                border-bottom-color: #2563eb;
                background: white;
            }
            
            .lab-tab-content {
                flex: 1;
                position: relative;
                overflow: hidden;
            }
            
            .lab-tab-panel {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                padding: 1.5rem;
                overflow-y: auto;
                display: none;
            }
            
            .lab-tab-panel.active {
                display: block;
            }
            
            .console-output {
                background: #1e293b;
                color: #e2e8f0;
                padding: 1rem;
                border-radius: 8px;
                height: 200px;
                overflow-y: auto;
                font-family: 'JetBrains Mono', monospace;
                font-size: 0.9rem;
            }
            
            .console-line {
                margin-bottom: 0.5rem;
                line-height: 1.4;
            }
            
            .console-timestamp {
                color: #64748b;
                font-size: 0.8rem;
            }
            
            .validation-summary {
                text-align: center;
                margin-bottom: 2rem;
            }
            
            .score-display {
                display: inline-block;
                background: #f0f9ff;
                border: 2px solid #2563eb;
                border-radius: 12px;
                padding: 1.5rem;
                margin: 1rem 0;
            }
            
            .score-value {
                display: block;
                font-size: 2rem;
                font-weight: 700;
                color: #2563eb;
            }
            
            .score-label {
                font-size: 0.9rem;
                color: #64748b;
            }
            
            .task-result {
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1rem;
            }
            
            .task-result.passed {
                background: #f0fdf4;
                border-color: #22c55e;
            }
            
            .task-result.failed {
                background: #fef2f2;
                border-color: #ef4444;
            }
            
            .task-result-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
            }
            
            .result-errors, .result-warnings {
                margin-top: 1rem;
                font-size: 0.9rem;
            }
            
            .result-errors ul, .result-warnings ul {
                margin: 0.5rem 0 0 1rem;
                padding: 0;
            }
            
            .topology-container, .monitoring-container {
                text-align: center;
            }
            
            .topology-diagram {
                display: flex;
                flex-direction: column;
                gap: 2rem;
                margin: 2rem 0;
            }
            
            .topology-layer {
                display: flex;
                justify-content: center;
                gap: 2rem;
            }
            
            .topology-component {
                background: white;
                border: 2px solid #e2e8f0;
                border-radius: 12px;
                padding: 1rem;
                text-align: center;
                min-width: 150px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }
            
            .component-icon {
                display: block;
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }
            
            .component-label {
                display: block;
                font-weight: 600;
                margin-bottom: 0.25rem;
            }
            
            .component-status {
                display: block;
                font-size: 0.8rem;
                color: #10b981;
            }
            
            .metrics-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
                margin: 2rem 0;
            }
            
            .metric-card {
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 1.5rem;
                text-align: center;
            }
            
            .metric-icon {
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }
            
            .metric-value {
                font-size: 1.5rem;
                font-weight: 700;
                color: #2563eb;
            }
            
            .metric-label {
                font-size: 0.9rem;
                color: #64748b;
            }
            
            .monitoring-logs {
                background: #f8fafc;
                border-radius: 8px;
                padding: 1rem;
                text-align: left;
            }
            
            .log-entries {
                font-family: monospace;
                font-size: 0.9rem;
            }
            
            .log-entry {
                padding: 0.25rem 0;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .lab-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem 2rem;
                background: #f8fafc;
                border-top: 1px solid #e2e8f0;
            }
            
            .lab-progress {
                flex: 1;
            }
            
            .lab-progress-bar {
                background: #e2e8f0;
                height: 8px;
                border-radius: 4px;
                overflow: hidden;
                margin-top: 0.5rem;
                width: 300px;
            }
            
            .lab-progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #10b981, #059669);
                transition: width 0.3s ease;
            }
            
            .lab-completion-modal {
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
            
            .completion-header {
                text-align: center;
                padding: 2rem;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                border-radius: 12px 12px 0 0;
            }
            
            .completion-stats {
                display: flex;
                justify-content: space-around;
                padding: 2rem;
                background: #f8fafc;
            }
            
            .stat-item {
                text-align: center;
            }
            
            .stat-value {
                display: block;
                font-size: 2rem;
                font-weight: 700;
                color: #10b981;
            }
            
            .stat-label {
                font-size: 0.9rem;
                color: #64748b;
                margin-top: 0.25rem;
            }
            
            .completion-feedback {
                padding: 1.5rem 2rem;
                text-align: center;
                font-size: 1.1rem;
            }
            
            .completion-actions {
                display: flex;
                gap: 1rem;
                padding: 1.5rem 2rem;
                justify-content: center;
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
            
            .btn-secondary {
                background: #e2e8f0;
                color: #475569;
            }
            
            .btn-success {
                background: #10b981;
                color: white;
            }
            
            .btn-danger {
                background: #ef4444;
                color: white;
            }
            
            .btn:hover {
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            }
            
            /* Dark theme support */
            [data-theme="dark"] .lab-container {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .lab-sidebar {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .lab-task {
                background: #475569;
                border-color: #64748b;
            }
            
            [data-theme="dark"] .lab-editor-header {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .lab-tabs {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .lab-footer {
                background: #334155;
                border-color: #475569;
            }
            
            /* Responsive */
            @media (max-width: 1200px) {
                .lab-sidebar {
                    width: 300px;
                }
                
                .metrics-grid {
                    grid-template-columns: 1fr;
                }
            }
            
            @media (max-width: 768px) {
                .lab-container {
                    width: 98%;
                    height: 98vh;
                }
                
                .lab-body {
                    flex-direction: column;
                }
                
                .lab-sidebar {
                    width: 100%;
                    height: 250px;
                    padding: 1rem;
                }
                
                .lab-footer {
                    flex-direction: column;
                    gap: 1rem;
                    padding: 1rem;
                }
                
                .lab-progress-bar {
                    width: 100%;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Export for use
window.LabEnvironment = LabEnvironment;