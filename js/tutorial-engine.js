// Interactive Tutorial Engine for Path2Learning Platform
// Provides step-by-step guided learning with validation, hints, and adaptive paths

class TutorialEngine {
    constructor(progressTracker) {
        this.progressTracker = progressTracker;
        this.currentTutorial = null;
        this.currentStep = 0;
        this.tutorialContainer = null;
        this.tutorialData = {};
        this.userAnswers = {};
        this.startTime = null;
        this.stepStartTime = null;
        this.hintsUsed = 0;
        
        this.loadTutorialData();
        this.createTutorialInterface();
    }

    loadTutorialData() {
        this.tutorialData = {
            'terraform-basics': {
                title: '🌱 Terraform Basics',
                description: 'Learn the fundamentals of Infrastructure as Code with Terraform',
                difficulty: 'beginner',
                estimatedTime: 45,
                prerequisites: [],
                learningObjectives: [
                    'Understand Infrastructure as Code concepts',
                    'Write basic Terraform configurations',
                    'Use variables and outputs',
                    'Manage resource state'
                ],
                steps: [
                    {
                        id: 'intro',
                        title: 'Introduction to Terraform',
                        type: 'lesson',
                        content: `
                            <h3>🚀 Welcome to Terraform!</h3>
                            <p>Terraform is an Infrastructure as Code (IaC) tool that allows you to define and provision infrastructure using declarative configuration files.</p>
                            
                            <h4>Key Concepts:</h4>
                            <ul>
                                <li><strong>Declarative:</strong> Describe what you want, not how to get it</li>
                                <li><strong>State Management:</strong> Tracks current infrastructure state</li>
                                <li><strong>Plan & Apply:</strong> Preview changes before applying</li>
                                <li><strong>Provider System:</strong> Supports multiple cloud platforms</li>
                            </ul>
                            
                            <div class="concept-box">
                                <h4>💡 Why use Terraform?</h4>
                                <p>Terraform enables consistent, repeatable infrastructure deployments while providing version control and team collaboration capabilities.</p>
                            </div>
                        `,
                        validation: null,
                        hints: [
                            'Read through the concepts carefully',
                            'Infrastructure as Code means treating infrastructure like software',
                            'Terraform helps eliminate manual configuration drift'
                        ]
                    },
                    {
                        id: 'basic-syntax',
                        title: 'Basic Terraform Syntax',
                        type: 'lesson',
                        content: `
                            <h3>📝 Terraform Configuration Language (HCL)</h3>
                            <p>Terraform uses HashiCorp Configuration Language (HCL) for defining infrastructure. Let's learn the basic syntax:</p>
                            
                            <h4>Block Structure:</h4>
                            <pre><code>resource "resource_type" "resource_name" {
  # Block body
  argument_name = argument_value
  
  # Optional nested blocks
  nested_block {
    nested_argument = "value"
  }
}</code></pre>
                            
                            <h4>Common Block Types:</h4>
                            <ul>
                                <li><code>terraform</code> - Configuration settings</li>
                                <li><code>provider</code> - Provider configurations</li>
                                <li><code>resource</code> - Infrastructure resources</li>
                                <li><code>variable</code> - Input variables</li>
                                <li><code>output</code> - Output values</li>
                            </ul>
                            
                            <div class="code-example">
                                <h4>Real-World Example - Creating an OpenStack Instance:</h4>
                                <pre><code># Configure Terraform requirements
terraform {
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 1.48.0"
    }
  }
}

# Configure the OpenStack Provider
provider "openstack" {
  cloud = "openstack" # from clouds.yaml
}

# Create a compute instance
resource "openstack_compute_instance_v2" "web_server" {
  name        = "web-server-01"
  image_name  = "Ubuntu 22.04 LTS"
  flavor_name = "m1.small"
  
  network {
    name = "default-network"
  }
  
  tags = ["web", "terraform"]
}</code></pre>
                            </div>
                            
                            <div class="syntax-guide">
                                <h4>🔍 Syntax Breakdown:</h4>
                                <ul>
                                    <li><strong>terraform {}</strong> - Configuration block for Terraform settings</li>
                                    <li><strong>provider {}</strong> - Configures the cloud provider (OpenStack)</li>
                                    <li><strong>resource {}</strong> - Defines infrastructure resources to create</li>
                                    <li><strong>"openstack_compute_instance_v2"</strong> - Resource type</li>
                                    <li><strong>"web_server"</strong> - Resource name (local reference)</li>
                                    <li><strong>name, image_name, etc.</strong> - Resource arguments</li>
                                </ul>
                            </div>
                        `,
                        validation: null,
                        hints: [
                            'HCL syntax is similar to JSON but more human-readable',
                            'Block labels are usually the resource type and name',
                            'Arguments define the properties of resources'
                        ]
                    },
                    {
                        id: 'first-config',
                        title: 'Your First Configuration',
                        type: 'coding',
                        content: `
                            <h3>✍️ Write Your First Terraform Configuration</h3>
                            <p>Let's create a basic Terraform configuration for an OpenStack compute instance.</p>
                            
                            <div class="task-requirements">
                                <h4>📋 Your Task:</h4>
                                <p><strong>Complete the configuration below with these requirements:</strong></p>
                                <ol>
                                    <li><strong>Provider version:</strong> Use "~> 1.48.0" for OpenStack provider</li>
                                    <li><strong>Provider block:</strong> Add a simple provider "openstack" block (can be empty)</li>
                                    <li><strong>Resource:</strong> Create an "openstack_compute_instance_v2" resource</li>
                                    <li><strong>Resource name:</strong> Call it "my_first_instance" (the local name)</li>
                                    <li><strong>Instance name:</strong> Set name = "my_first_instance"</li>
                                    <li><strong>Image:</strong> Use image_name = "Ubuntu 22.04 LTS"</li>
                                    <li><strong>Flavor:</strong> Use flavor_name = "m1.small"</li>
                                    <li><strong>Tags:</strong> Add metadata with Name = "Tutorial Instance"</li>
                                </ol>
                            </div>
                            
                            <div class="help-tip">
                                <strong>💡 Need help?</strong> 
                                <ul>
                                    <li>Click <strong>"Show Reference"</strong> in the code editor for syntax examples</li>
                                    <li>Use the <strong>"Hint"</strong> button for step-by-step guidance</li>
                                    <li>Click on <strong>"Basic Terraform Syntax"</strong> in the sidebar to review</li>
                                    <li>Collapse the sidebar with <strong>◀</strong> for more space</li>
                                </ul>
                            </div>
                        `,
                        initialCode: `terraform {
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "# TODO: Add version constraint"
    }
  }
}

# TODO: Add provider block

# TODO: Create compute instance resource`,
                        expectedSolution: `terraform {
  required_providers {
    openstack = {
      source  = "terraform-provider-openstack/openstack"
      version = "~> 1.48.0"
    }
  }
}

provider "openstack" {
  # Configuration will be taken from environment
}

resource "openstack_compute_instance_v2" "my_first_instance" {
  name        = "my_first_instance"
  image_name  = "Ubuntu 22.04 LTS"
  flavor_name = "m1.small"
  
  metadata = {
    Name = "Tutorial Instance"
  }
}`,
                        validation: {
                            checks: [
                                {
                                    type: 'contains',
                                    value: 'version = "~> 1.48.0"',
                                    message: 'Provider version should be "~> 1.48.0"'
                                },
                                {
                                    type: 'contains',
                                    value: 'provider "openstack"',
                                    message: 'Missing provider "openstack" block'
                                },
                                {
                                    type: 'contains',
                                    value: 'resource "openstack_compute_instance_v2"',
                                    message: 'Missing compute instance resource'
                                },
                                {
                                    type: 'contains',
                                    value: 'name        = "my_first_instance"',
                                    message: 'Instance name should be "my_first_instance"'
                                },
                                {
                                    type: 'contains',
                                    value: 'Ubuntu 22.04 LTS',
                                    message: 'Should use "Ubuntu 22.04 LTS" image'
                                },
                                {
                                    type: 'contains',
                                    value: 'm1.small',
                                    message: 'Should use "m1.small" flavor'
                                }
                            ]
                        },
                        hints: [
                            'Step 1: Replace "# TODO: Add version constraint" with version = "~> 1.48.0"',
                            'Step 2: Add a provider block: provider "openstack" { } (it can be empty)',
                            'Step 3: Create a resource block starting with: resource "openstack_compute_instance_v2" "my_first_instance" {',
                            'Step 4: Inside the resource, add: name = "my_first_instance"',
                            'Step 5: Add image_name = "Ubuntu 22.04 LTS" and flavor_name = "m1.small"',
                            'Step 6: Add metadata block with: metadata = { Name = "Tutorial Instance" }',
                            'Remember: Strings need quotes, and each line should end with proper spacing!',
                            'Check the syntax reference above if you need to see the basic block structure'
                        ]
                    },
                    {
                        id: 'variables',
                        title: 'Working with Variables',
                        type: 'coding',
                        content: `
                            <h3>🔧 Terraform Variables</h3>
                            <p>Variables make your Terraform configurations flexible and reusable. Let's learn how to use them!</p>
                            
                            <h4>Variable Types:</h4>
                            <ul>
                                <li><strong>string</strong> - Text values</li>
                                <li><strong>number</strong> - Numeric values</li>
                                <li><strong>bool</strong> - true/false values</li>
                                <li><strong>list</strong> - Ordered sequences</li>
                                <li><strong>map</strong> - Key-value pairs</li>
                            </ul>
                            
                            <h4>Task:</h4>
                            <p>Create variables for the instance configuration and use them in the resource:</p>
                        `,
                        initialCode: `# TODO: Create variable for instance name with default "web-server"
variable "instance_name" {
  # Add description, type, and default
}

# TODO: Create variable for instance flavor with default "m1.small"

# TODO: Create variable for security groups as a list with default ["default"]

# Use the variables in your resource
resource "openstack_compute_instance_v2" "web" {
  name            = # TODO: Use instance_name variable
  image_name      = "Ubuntu 22.04 LTS"
  flavor_name     = # TODO: Use flavor variable
  security_groups = # TODO: Use security_groups variable
}`,
                        expectedSolution: `variable "instance_name" {
  description = "Name of the compute instance"
  type        = string
  default     = "web-server"
}

variable "flavor_name" {
  description = "Flavor for the compute instance"
  type        = string
  default     = "m1.small"
}

variable "security_groups" {
  description = "List of security groups"
  type        = list(string)
  default     = ["default"]
}

resource "openstack_compute_instance_v2" "web" {
  name            = var.instance_name
  image_name      = "Ubuntu 22.04 LTS"
  flavor_name     = var.flavor_name
  security_groups = var.security_groups
}`,
                        validation: {
                            checks: [
                                {
                                    type: 'contains',
                                    value: 'variable "instance_name"',
                                    message: 'Missing instance_name variable'
                                },
                                {
                                    type: 'contains',
                                    value: 'type        = string',
                                    message: 'Variable should have type specified'
                                },
                                {
                                    type: 'contains',
                                    value: 'default     = "web-server"',
                                    message: 'instance_name should default to "web-server"'
                                },
                                {
                                    type: 'contains',
                                    value: 'var.instance_name',
                                    message: 'Use var.instance_name to reference the variable'
                                },
                                {
                                    type: 'contains',
                                    value: 'list(string)',
                                    message: 'Security groups should be list(string) type'
                                }
                            ]
                        },
                        hints: [
                            'Use var.variable_name to reference variables',
                            'Add description, type, and default for each variable',
                            'Security groups should be a list type',
                            'Variables make configurations more flexible'
                        ]
                    },
                    {
                        id: 'outputs',
                        title: 'Output Values',
                        type: 'coding',
                        content: `
                            <h3>📤 Terraform Outputs</h3>
                            <p>Output values let you export information about your infrastructure for use by other configurations or external systems.</p>
                            
                            <h4>Use Cases:</h4>
                            <ul>
                                <li>Display important information after deployment</li>
                                <li>Pass data between Terraform configurations</li>
                                <li>Integration with external systems</li>
                            </ul>
                            
                            <h4>Task:</h4>
                            <p>Add output values to display instance information:</p>
                        `,
                        initialCode: `resource "openstack_compute_instance_v2" "web" {
  name            = "web-server"
  image_name      = "Ubuntu 22.04 LTS"
  flavor_name     = "m1.small"
  security_groups = ["default"]
}

# TODO: Create output for instance ID
output "instance_id" {
  # Add description and value
}

# TODO: Create output for instance IP address

# TODO: Create output for instance name with sensitive = false`,
                        expectedSolution: `resource "openstack_compute_instance_v2" "web" {
  name            = "web-server"
  image_name      = "Ubuntu 22.04 LTS"
  flavor_name     = "m1.small"
  security_groups = ["default"]
}

output "instance_id" {
  description = "ID of the created instance"
  value       = openstack_compute_instance_v2.web.id
}

output "instance_ip" {
  description = "IP address of the instance"
  value       = openstack_compute_instance_v2.web.access_ip_v4
}

output "instance_name" {
  description = "Name of the instance"
  value       = openstack_compute_instance_v2.web.name
  sensitive   = false
}`,
                        validation: {
                            checks: [
                                {
                                    type: 'contains',
                                    value: 'output "instance_id"',
                                    message: 'Missing instance_id output'
                                },
                                {
                                    type: 'contains',
                                    value: 'openstack_compute_instance_v2.web.id',
                                    message: 'Output should reference the instance ID'
                                },
                                {
                                    type: 'contains',
                                    value: 'output "instance_ip"',
                                    message: 'Missing instance_ip output'
                                },
                                {
                                    type: 'contains',
                                    value: 'access_ip_v4',
                                    message: 'Use access_ip_v4 for the IP address'
                                },
                                {
                                    type: 'contains',
                                    value: 'sensitive   = false',
                                    message: 'Set sensitive = false for instance_name output'
                                }
                            ]
                        },
                        hints: [
                            'Reference resource attributes with resource_type.resource_name.attribute',
                            'Use access_ip_v4 for the instance IP address',
                            'Add descriptions to make outputs more useful',
                            'The sensitive parameter controls whether output is hidden'
                        ]
                    },
                    {
                        id: 'completion',
                        title: 'Tutorial Complete!',
                        type: 'completion',
                        content: `
                            <h3>🎉 Congratulations!</h3>
                            <p>You've successfully completed the Terraform Basics tutorial!</p>
                            
                            <h4>What you learned:</h4>
                            <ul>
                                <li>✅ Terraform fundamentals and HCL syntax</li>
                                <li>✅ Writing basic resource configurations</li>
                                <li>✅ Using variables for flexibility</li>
                                <li>✅ Creating outputs for information export</li>
                            </ul>
                            
                            <h4>Next Steps:</h4>
                            <ul>
                                <li>🔄 Try the <strong>Terraform Modules</strong> tutorial</li>
                                <li>🧪 Practice with hands-on labs</li>
                                <li>📚 Explore OpenStack fundamentals</li>
                            </ul>
                            
                            <div class="completion-stats">
                                <h4>📊 Your Progress:</h4>
                                <p><strong>Steps Completed:</strong> <span id="steps-completed">0</span> / <span id="total-steps">0</span></p>
                                <p><strong>Hints Used:</strong> <span id="hints-used">0</span></p>
                                <p><strong>Time Taken:</strong> <span id="time-taken">0</span> minutes</p>
                                <p><strong>Accuracy:</strong> <span id="accuracy">0</span>%</p>
                            </div>
                        `,
                        validation: null,
                        hints: []
                    }
                ]
            },
            
            'openstack-basics': {
                title: '☁️ OpenStack Fundamentals',
                description: 'Master OpenStack cloud services and infrastructure management',
                difficulty: 'beginner',
                estimatedTime: 60,
                prerequisites: [],
                learningObjectives: [
                    'Understand OpenStack architecture',
                    'Learn core services and components',
                    'Practice resource management',
                    'Configure networking and security'
                ],
                steps: [
                    {
                        id: 'intro',
                        title: 'What is OpenStack?',
                        type: 'lesson',
                        content: `
                            <h3>☁️ Welcome to OpenStack!</h3>
                            <p>OpenStack is an open-source cloud computing platform that provides Infrastructure as a Service (IaaS) capabilities.</p>
                            
                            <h4>Core Services:</h4>
                            <ul>
                                <li><strong>Nova (Compute):</strong> Virtual machine management</li>
                                <li><strong>Neutron (Networking):</strong> Network connectivity</li>
                                <li><strong>Glance (Image):</strong> Virtual machine images</li>
                                <li><strong>Cinder (Block Storage):</strong> Persistent storage</li>
                                <li><strong>Keystone (Identity):</strong> Authentication and authorization</li>
                            </ul>
                            
                            <div class="concept-box">
                                <h4>💡 Why OpenStack?</h4>
                                <p>OpenStack provides cloud independence, cost control, and the flexibility to build private, public, or hybrid clouds.</p>
                            </div>
                        `,
                        validation: null,
                        hints: [
                            'OpenStack is modular - each service has a specific purpose',
                            'Services work together to provide complete cloud functionality',
                            'OpenStack is vendor-neutral and open source'
                        ]
                    }
                    // More steps would be added here...
                ]
            }
        };
    }

    createTutorialInterface() {
        const tutorialHTML = `
            <div id="tutorial-engine" class="tutorial-engine" style="display: none;">
                <div class="tutorial-overlay" onclick="tutorialEngine.closeTutorial()"></div>
                <div class="tutorial-container">
                    <div class="tutorial-header">
                        <div class="tutorial-info">
                            <button id="sidebar-toggle" class="sidebar-toggle" title="Toggle Sidebar" onclick="tutorialEngine.toggleSidebar()">
                                <span class="toggle-icon">☰</span>
                            </button>
                            <button id="content-panel-toggle" class="content-panel-toggle" title="Toggle Content Panel" onclick="tutorialEngine.toggleContentPanel()">
                                <span class="toggle-icon">📋</span>
                            </button>
                            <div class="tutorial-title-info">
                                <h2 id="tutorial-title">Tutorial Title</h2>
                                <h3 id="step-title">Step Title</h3>
                            </div>
                            <div class="tutorial-meta">
                                <span id="tutorial-progress">Step 1 of 5</span>
                                <span id="tutorial-time">⏱️ 0 min</span>
                                <span id="tutorial-difficulty">📈 Beginner</span>
                            </div>
                        </div>
                        <button class="close-tutorial" onclick="tutorialEngine.closeTutorial()">×</button>
                    </div>
                    
                    <div class="tutorial-body">
                        <!-- Left Sidebar -->
                        <div class="tutorial-sidebar" id="tutorial-sidebar">
                            <div class="tutorial-steps" id="tutorial-steps">
                                <!-- Steps will be populated here -->
                            </div>
                            
                            <div class="tutorial-actions">
                                <button id="hint-btn" class="btn btn-secondary" onclick="tutorialEngine.showHint()">
                                    💡 Hint (<span id="hint-count">3</span>)
                                </button>
                                <button id="reset-btn" class="btn btn-secondary" onclick="tutorialEngine.resetStep()">
                                    🔄 Reset
                                </button>
                            </div>
                        </div>
                        
                        <!-- Center Editor Area -->
                        <div class="tutorial-editor-area">
                            <div id="step-editor" class="step-editor">
                                <div class="editor-container">
                                    <div class="editor-header">
                                        <h4>💻 Code Editor</h4>
                                        <div class="editor-actions">
                                            <button id="toggle-reference" class="btn btn-info" onclick="tutorialEngine.toggleReference()">
                                                📖 Show Reference
                                            </button>
                                            <button id="validate-code" class="btn btn-primary">✅ Check Solution</button>
                                            <button id="run-code" class="btn btn-secondary">▶️ Run Code</button>
                                        </div>
                                    </div>
                                    <div id="tutorial-editor" style="height: 400px; border: 1px solid #e2e8f0; border-radius: 8px;"></div>
                                </div>
                            </div>
                            
                            <div class="step-navigation">
                                <button id="prev-step" class="btn btn-secondary" onclick="tutorialEngine.previousStep()">
                                    ← Previous
                                </button>
                                <button id="next-step" class="btn btn-primary" onclick="tutorialEngine.nextStep()">
                                    Next →
                                </button>
                                <button id="complete-tutorial" class="btn btn-success" onclick="tutorialEngine.completeTutorial()" style="display: none;">
                                    🎉 Complete Tutorial
                                </button>
                            </div>
                        </div>
                        
                        <!-- Right Content Panel -->
                        <div class="tutorial-content-panel" id="tutorial-content-panel">
                            <div class="step-content" id="step-content">
                                <!-- Current step content -->
                            </div>
                        </div>
                    </div>
                    
                    <!-- Floating Reference Panel -->
                    <div id="reference-panel" class="reference-panel" style="display: none;">
                        <div class="reference-header">
                            <h4>📖 Quick Reference</h4>
                            <div class="reference-controls">
                                <button onclick="tutorialEngine.minimizeReference()" class="ref-btn">−</button>
                                <button onclick="tutorialEngine.toggleReference()" class="ref-btn">×</button>
                            </div>
                        </div>
                        <div class="reference-content" id="reference-content">
                            <!-- Reference content will be moved here -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', tutorialHTML);
        this.tutorialContainer = document.getElementById('tutorial-engine');
        
        this.addTutorialStyles();
        this.setupDraggableReference();
    }

    setupDraggableReference() {
        let isDragging = false;
        let dragStartX, dragStartY, panelStartX, panelStartY;
        
        const panel = document.getElementById('reference-panel');
        const header = panel.querySelector('.reference-header');
        
        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            
            const rect = panel.getBoundingClientRect();
            panelStartX = rect.left;
            panelStartY = rect.top;
            
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
            e.preventDefault();
        });
        
        function onMouseMove(e) {
            if (!isDragging) return;
            
            const deltaX = e.clientX - dragStartX;
            const deltaY = e.clientY - dragStartY;
            
            const newX = panelStartX + deltaX;
            const newY = panelStartY + deltaY;
            
            panel.style.left = `${Math.max(0, Math.min(newX, window.innerWidth - panel.offsetWidth))}px`;
            panel.style.top = `${Math.max(0, Math.min(newY, window.innerHeight - panel.offsetHeight))}px`;
            panel.style.right = 'auto';
        }
        
        function onMouseUp() {
            isDragging = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
    }

    startTutorial(tutorialId) {
        const tutorial = this.tutorialData[tutorialId];
        if (!tutorial) {
            console.error('Tutorial not found:', tutorialId);
            return;
        }
        
        this.currentTutorial = tutorialId;
        this.currentStep = 0;
        this.userAnswers = {};
        this.startTime = Date.now();
        this.hintsUsed = 0;
        
        // Notify progress tracker
        if (this.progressTracker) {
            const event = new CustomEvent('tutorial:start', { detail: { tutorialId } });
            document.dispatchEvent(event);
        }
        
        this.setupTutorial(tutorial);
        this.showTutorial();
        this.loadStep();
    }

    setupTutorial(tutorial) {
        document.getElementById('tutorial-title').textContent = tutorial.title;
        document.getElementById('tutorial-difficulty').textContent = `📈 ${tutorial.difficulty}`;
        
        // Setup steps sidebar
        const stepsContainer = document.getElementById('tutorial-steps');
        stepsContainer.innerHTML = tutorial.steps.map((step, index) => `
            <div class="tutorial-step ${index === 0 ? 'active' : ''}" data-step="${index}" onclick="tutorialEngine.goToStep(${index})">
                <div class="step-number">${index + 1}</div>
                <div class="step-title">${step.title}</div>
                <div class="step-status">⏳</div>
            </div>
        `).join('');
        
        // Update progress display
        this.updateProgress();
    }

    loadStep() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const step = tutorial.steps[this.currentStep];
        
        this.stepStartTime = Date.now();
        
        // Update step highlight
        document.querySelectorAll('.tutorial-step').forEach((el, index) => {
            el.classList.toggle('active', index === this.currentStep);
        });
        
        // Load step content
        document.getElementById('step-content').innerHTML = step.content;
        
        // Update step title in header
        const stepTitleElement = document.getElementById('step-title');
        if (stepTitleElement) {
            stepTitleElement.textContent = step.title;
        }
        
        // Setup editor if coding step
        if (step.type === 'coding') {
            this.setupStepEditor(step);
            // Show 3-panel layout for coding steps
            document.body.classList.add('coding-layout');
        } else {
            document.getElementById('step-editor').style.display = 'none';
            // Use 2-panel layout for non-coding steps (sidebar + expanded content)
            document.body.classList.remove('coding-layout');
        }
        
        // Update navigation buttons
        this.updateNavigation();
        this.updateProgress();
        
        // Reset hint count for this step
        const hintsAvailable = step.hints ? step.hints.length : 0;
        document.getElementById('hint-count').textContent = hintsAvailable;
        document.getElementById('hint-btn').disabled = hintsAvailable === 0;
    }

    setupStepEditor(step) {
        document.getElementById('step-editor').style.display = 'block';
        
        // Create or update editor
        if (this.stepEditor) {
            this.stepEditor.dispose();
        }
        
        this.stepEditor = monaco.editor.create(document.getElementById('tutorial-editor'), {
            value: step.initialCode || '',
            language: 'hcl',
            theme: document.body.getAttribute('data-theme') === 'dark' ? 'vs-dark' : 'vs-light',
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            wordWrap: 'on'
        });
        
        // Setup validation button
        document.getElementById('validate-code').onclick = () => this.validateCode();
        document.getElementById('run-code').onclick = () => this.runCode();
    }

    validateCode() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const step = tutorial.steps[this.currentStep];
        const userCode = this.stepEditor.getValue();
        
        if (!step.validation) {
            this.showValidationResult(true, 'Code looks good!');
            return;
        }
        
        const results = [];
        let allPassed = true;
        
        for (const check of step.validation.checks) {
            let passed = false;
            
            switch (check.type) {
                case 'contains':
                    passed = userCode.includes(check.value);
                    break;
                case 'regex':
                    passed = new RegExp(check.value).test(userCode);
                    break;
                case 'function':
                    passed = check.value(userCode);
                    break;
            }
            
            results.push({ passed, message: check.message });
            if (!passed) allPassed = false;
        }
        
        this.showValidationResult(allPassed, results);
        
        if (allPassed) {
            this.markStepComplete();
        }
    }

    showValidationResult(success, results) {
        const resultContainer = document.querySelector('.validation-results') || this.createValidationContainer();
        
        if (success) {
            resultContainer.innerHTML = `
                <div class="validation-success">
                    <h4>✅ Great job!</h4>
                    <p>Your solution is correct. You can proceed to the next step.</p>
                </div>
            `;
        } else {
            const failedChecks = Array.isArray(results) ? results.filter(r => !r.passed) : [results];
            resultContainer.innerHTML = `
                <div class="validation-error">
                    <h4>❌ Not quite right</h4>
                    <ul>
                        ${failedChecks.map(check => `<li>${check.message}</li>`).join('')}
                    </ul>
                    <p>Try again or use a hint if you need help!</p>
                </div>
            `;
        }
    }

    createValidationContainer() {
        const container = document.createElement('div');
        container.className = 'validation-results';
        document.getElementById('step-editor').appendChild(container);
        return container;
    }

    runCode() {
        const code = this.stepEditor.getValue();
        
        // Simulate code execution
        this.showNotification('Code executed successfully! ✅', 'success');
        
        // Track code execution
        if (this.progressTracker) {
            this.progressTracker.trackCodeExecution(code, 'terraform');
        }
    }

    markStepComplete() {
        const stepElement = document.querySelector(`.tutorial-step[data-step="${this.currentStep}"]`);
        if (stepElement) {
            stepElement.querySelector('.step-status').textContent = '✅';
        }
        
        // Enable next button
        document.getElementById('next-step').disabled = false;
    }

    showHint() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const step = tutorial.steps[this.currentStep];
        
        if (!step.hints || step.hints.length === 0) return;
        
        // Cycle through hints
        const hintIndex = this.hintsUsed % step.hints.length;
        const hint = step.hints[hintIndex];
        
        this.showNotification(`💡 Hint: ${hint}`, 'info');
        this.hintsUsed++;
        
        // Update hint count
        const remaining = Math.max(0, step.hints.length - (this.hintsUsed % step.hints.length));
        document.getElementById('hint-count').textContent = remaining;
    }

    resetStep() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const step = tutorial.steps[this.currentStep];
        
        if (step.type === 'coding' && this.stepEditor) {
            this.stepEditor.setValue(step.initialCode || '');
        }
        
        // Clear validation results
        const validationResults = document.querySelector('.validation-results');
        if (validationResults) {
            validationResults.remove();
        }
        
        this.showNotification('Step reset! 🔄', 'info');
    }

    nextStep() {
        const tutorial = this.tutorialData[this.currentTutorial];
        
        if (this.currentStep < tutorial.steps.length - 1) {
            this.currentStep++;
            this.loadStep();
        }
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.loadStep();
        }
    }

    goToStep(stepIndex) {
        const tutorial = this.tutorialData[this.currentTutorial];
        if (stepIndex >= 0 && stepIndex < tutorial.steps.length) {
            this.currentStep = stepIndex;
            this.loadStep();
        }
    }

    toggleSidebar() {
        const sidebar = document.getElementById('tutorial-sidebar');
        const toggle = document.querySelector('.sidebar-toggle .toggle-icon');
        const isCollapsed = sidebar.classList.contains('collapsed');
        
        if (isCollapsed) {
            sidebar.classList.remove('collapsed');
            toggle.textContent = '☰';
        } else {
            sidebar.classList.add('collapsed');
            toggle.textContent = '▶';
        }
    }

    toggleContentPanel() {
        const panel = document.getElementById('tutorial-content-panel');
        const toggle = document.querySelector('.content-panel-toggle .toggle-icon');
        const isCollapsed = panel.classList.contains('collapsed');
        
        if (isCollapsed) {
            panel.classList.remove('collapsed');
            toggle.textContent = '📋';
        } else {
            panel.classList.add('collapsed');
            toggle.textContent = '◀';
        }
    }

    toggleReference() {
        const panel = document.getElementById('reference-panel');
        const button = document.getElementById('toggle-reference');
        
        if (panel.style.display === 'none' || !panel.style.display) {
            this.showReference();
            button.textContent = '📖 Hide Reference';
        } else {
            this.hideReference();
            button.textContent = '📖 Show Reference';
        }
    }

    showReference() {
        const panel = document.getElementById('reference-panel');
        const content = document.getElementById('reference-content');
        
        // Create syntax reference content
        const syntaxReference = `
            <div class="syntax-reference">
                <h4>🔍 Quick Syntax Reference:</h4>
                <div class="reference-sections">
                    <div class="ref-section">
                        <h5>Terraform Block:</h5>
                        <pre><code>terraform {
  required_providers {
    provider_name = {
      source  = "registry/provider"
      version = "~> 1.0"
    }
  }
}</code></pre>
                    </div>
                    
                    <div class="ref-section">
                        <h5>Provider Block:</h5>
                        <pre><code>provider "provider_name" {
  # Configuration options
}</code></pre>
                    </div>
                    
                    <div class="ref-section">
                        <h5>Resource Block:</h5>
                        <pre><code>resource "resource_type" "resource_name" {
  argument1 = "value1"
  argument2 = "value2"
  
  metadata = {
    key = "value"
  }
}</code></pre>
                    </div>
                </div>
            </div>
        `;
        
        if (content) {
            content.innerHTML = syntaxReference;
            panel.style.display = 'block';
            panel.classList.remove('minimized');
        }
    }

    hideReference() {
        const panel = document.getElementById('reference-panel');
        panel.style.display = 'none';
    }

    minimizeReference() {
        const panel = document.getElementById('reference-panel');
        panel.classList.toggle('minimized');
    }

    updateNavigation() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const isFirst = this.currentStep === 0;
        const isLast = this.currentStep === tutorial.steps.length - 1;
        const isCompletion = tutorial.steps[this.currentStep].type === 'completion';
        
        document.getElementById('prev-step').style.display = isFirst ? 'none' : 'inline-block';
        document.getElementById('next-step').style.display = isLast ? 'none' : 'inline-block';
        document.getElementById('complete-tutorial').style.display = isCompletion ? 'inline-block' : 'none';
        
        // Disable next for coding steps until validation passes
        if (tutorial.steps[this.currentStep].type === 'coding') {
            document.getElementById('next-step').disabled = true;
        }
    }

    updateProgress() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const progress = `Step ${this.currentStep + 1} of ${tutorial.steps.length}`;
        const timeElapsed = Math.round((Date.now() - this.startTime) / 60000);
        
        document.getElementById('tutorial-progress').textContent = progress;
        document.getElementById('tutorial-time').textContent = `⏱️ ${timeElapsed} min`;
    }

    completeTutorial() {
        const tutorial = this.tutorialData[this.currentTutorial];
        const timeSpent = Date.now() - this.startTime;
        const accuracy = this.calculateAccuracy();
        
        // Update completion stats
        document.getElementById('steps-completed').textContent = tutorial.steps.length;
        document.getElementById('total-steps').textContent = tutorial.steps.length;
        document.getElementById('hints-used').textContent = this.hintsUsed;
        document.getElementById('time-taken').textContent = Math.round(timeSpent / 60000);
        document.getElementById('accuracy').textContent = Math.round(accuracy);
        
        // Notify progress tracker
        if (this.progressTracker) {
            const event = new CustomEvent('tutorial:complete', {
                detail: {
                    tutorialId: this.currentTutorial,
                    timeSpent,
                    accuracy
                }
            });
            document.dispatchEvent(event);
        }
        
        this.showNotification('🎉 Tutorial completed! Great job!', 'success');
    }

    calculateAccuracy() {
        // Simple accuracy calculation based on hints used and time taken
        const tutorial = this.tutorialData[this.currentTutorial];
        const expectedTime = tutorial.estimatedTime * 60 * 1000; // Convert to milliseconds
        const actualTime = Date.now() - this.startTime;
        
        let accuracy = 100;
        
        // Reduce accuracy for excessive hints
        accuracy -= this.hintsUsed * 5;
        
        // Reduce accuracy if significantly over time
        if (actualTime > expectedTime * 1.5) {
            accuracy -= 10;
        }
        
        return Math.max(60, Math.min(100, accuracy)); // Keep between 60-100%
    }

    showTutorial() {
        this.tutorialContainer.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeTutorial() {
        this.tutorialContainer.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        if (this.stepEditor) {
            this.stepEditor.dispose();
            this.stepEditor = null;
        }
        
        this.currentTutorial = null;
        this.currentStep = 0;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'tutorial-notification';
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

    addTutorialStyles() {
        if (document.getElementById('tutorial-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'tutorial-styles';
        styles.textContent = `
            .tutorial-engine {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 9998;
                display: flex;
                align-items: stretch;
                justify-content: stretch;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .tutorial-overlay {
                display: none;
            }
            
            .tutorial-container {
                position: relative;
                background: white;
                border-radius: 0;
                width: 100%;
                max-width: none;
                height: 100vh;
                box-shadow: none;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .tutorial-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0.5rem 1rem;
                background: linear-gradient(135deg, #2563eb, #1d4ed8);
                color: white;
                min-height: 40px;
                flex-shrink: 0;
            }
            
            .tutorial-info {
                display: flex;
                align-items: center;
                flex-wrap: nowrap;
                flex: 1;
                min-width: 0;
            }
            
            .tutorial-info h2 {
                margin: 0 0 0.25rem 0;
                font-size: 1.25rem;
            }
            
            .tutorial-meta {
                display: flex;
                gap: 1.5rem;
                font-size: 0.8rem;
                opacity: 0.9;
            }
            
            .close-tutorial {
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
            
            .close-tutorial:hover {
                opacity: 1;
            }
            
            .tutorial-info {
                display: flex;
                align-items: center;
                flex-wrap: nowrap;
                flex: 1;
                min-width: 0;
                gap: 1rem;
            }
            
            .tutorial-title-info {
                display: flex;
                flex-direction: column;
                min-width: 0;
                flex: 1;
            }
            
            .tutorial-title-info h2 {
                margin: 0;
                font-size: 1.1rem;
                font-weight: 600;
                line-height: 1.2;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            
            .tutorial-title-info h3 {
                margin: 0;
                font-size: 0.9rem;
                font-weight: 500;
                opacity: 0.9;
                line-height: 1;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            
            .content-panel-toggle {
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                color: white;
                padding: 0.3rem 0.5rem;
                border-radius: 6px;
                cursor: pointer;
                font-size: 1rem;
                transition: all 0.2s;
                min-width: 36px;
                height: 32px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                vertical-align: middle;
                flex-shrink: 0;
            }
            
            .content-panel-toggle:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .tutorial-body {
                display: flex;
                flex: 1;
                overflow: hidden;
            }
            
            .tutorial-sidebar {
                width: 400px;
                background: #f8fafc;
                border-right: 1px solid #e2e8f0;
                display: flex;
                flex-direction: column;
                transition: all 0.3s ease;
                position: relative;
                z-index: 10;
                overflow: hidden;
            }
            
            .tutorial-sidebar.collapsed {
                width: 50px;
                min-width: 50px;
            }
            
            .tutorial-sidebar.collapsed .tutorial-steps {
                display: none;
            }
            
            .tutorial-sidebar.collapsed .tutorial-actions {
                display: none;
            }
            
            .sidebar-toggle {
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                color: white;
                padding: 0.3rem 0.5rem;
                border-radius: 6px;
                cursor: pointer;
                font-size: 1rem;
                transition: all 0.2s;
                margin-right: 0.75rem;
                min-width: 36px;
                height: 32px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                vertical-align: middle;
                flex-shrink: 0;
            }
            
            .sidebar-toggle:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .toggle-icon {
                display: inline-block;
                transition: transform 0.3s ease;
                font-size: 14px;
            }
            
            .tutorial-steps {
                flex: 1;
                padding: 1rem;
                overflow-y: auto;
            }
            
            .tutorial-step {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 0.5rem;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .tutorial-step:hover {
                background: #e2e8f0;
            }
            
            .tutorial-step.active {
                background: #2563eb;
                color: white;
            }
            
            .step-number {
                width: 2rem;
                height: 2rem;
                background: #e2e8f0;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 600;
                font-size: 0.9rem;
            }
            
            .tutorial-step.active .step-number {
                background: white;
                color: #2563eb;
            }
            
            .step-title {
                flex: 1;
                font-weight: 500;
                font-size: 0.9rem;
            }
            
            .step-status {
                font-size: 1.2rem;
            }
            
            .tutorial-actions {
                padding: 1rem;
                border-top: 1px solid #e2e8f0;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            
            /* Center Editor Area */
            .tutorial-editor-area {
                flex: 1;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                background: #ffffff;
            }
            
            /* Right Content Panel */
            .tutorial-content-panel {
                width: 30%;
                background: #f8fafc;
                border-left: 1px solid #e2e8f0;
                display: flex;
                flex-direction: column;
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }
            
            /* Non-coding layout - hide editor, expand content panel */
            body:not(.coding-layout) .tutorial-editor-area {
                display: none;
            }
            
            body:not(.coding-layout) .tutorial-content-panel {
                width: calc(100% - 400px); /* Full width minus sidebar */
                border-left: none;
            }
            
            /* When sidebar is collapsed in non-coding layout */
            body:not(.coding-layout) .tutorial-sidebar.collapsed + .tutorial-editor-area + .tutorial-content-panel {
                width: 100%;
            }
            
            .tutorial-content-panel.collapsed {
                width: 0;
                min-width: 0;
            }
            
            .step-content {
                padding: 1.5rem;
                overflow-y: auto;
                height: 100%;
                overflow-y: auto;
                font-size: 16px;
                line-height: 1.6;
                max-width: none;
                background: #ffffff;
                border-left: 1px solid #e2e8f0;
                color: #1e293b;
            }
            
            .step-content h3 {
                font-size: 1.8rem;
                margin-bottom: 1rem;
                color: #0f172a;
                font-weight: 700;
                text-shadow: none;
                margin-top: 0;
            }
            
            .step-content h4 {
                font-size: 1.2rem;
                margin: 1.5rem 0 1rem 0;
                color: #1e293b;
                font-weight: 600;
            }
            
            .step-content p {
                margin-bottom: 1rem;
                font-size: 16px;
                line-height: 1.6;
                color: #334155;
                font-weight: 400;
            }
            
            .step-content ul, .step-content ol {
                margin-bottom: 1.5rem;
                padding-left: 1.5rem;
                color: #334155;
            }
            
            .step-content li {
                margin-bottom: 0.5rem;
                line-height: 1.5;
                font-size: 16px;
                color: #334155;
                font-weight: 400;
            }
            
            .step-content strong {
                color: #0f172a;
                font-weight: 600;
            }
            }
            
            .step-content h3 {
                margin-top: 0;
                color: #1e293b;
            }
            
            .step-content h4 {
                color: #374151;
                margin-top: 1.5rem;
            }
            
            .concept-box {
                background: #f0f9ff;
                border: 1px solid #0ea5e9;
                border-radius: 8px;
                padding: 1rem;
                margin: 1rem 0;
            }
            
            .concept-box h4 {
                margin-top: 0;
                color: #0c4a6e;
            }
            
            .code-example {
                background: #f8fafc;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 1rem;
                margin: 1rem 0;
            }
            
            .code-example pre {
                background: #1e293b;
                color: #e2e8f0;
                padding: 1rem;
                border-radius: 6px;
                overflow-x: auto;
                margin: 0.5rem 0 0 0;
            }
            
            /* Syntax Reference Styling */
            .syntax-reference {
                background: linear-gradient(135deg, #eff6ff, #f0f9ff);
                border: 2px solid #3b82f6;
                border-radius: 12px;
                padding: 1.5rem;
                margin: 2rem 0;
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1);
            }
            
            .syntax-reference h4 {
                color: #1e40af;
                margin-bottom: 1rem;
                font-size: 1.2rem;
            }
            
            .reference-sections {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1rem;
            }
            
            .ref-section {
                background: white;
                border: 1px solid #e0e7ff;
                border-radius: 8px;
                padding: 1rem;
            }
            
            .ref-section h5 {
                color: #3730a3;
                margin: 0 0 0.5rem 0;
                font-size: 0.9rem;
                font-weight: 600;
            }
            
            .ref-section pre {
                background: #1e293b;
                color: #e2e8f0;
                padding: 0.75rem;
                border-radius: 4px;
                font-size: 0.8rem;
                margin: 0;
            }
            
            /* Task Requirements Styling */
            .task-requirements {
                background: #fef3c7;
                border: 2px solid #f59e0b;
                border-radius: 8px;
                padding: 1rem;
                margin: 1rem 0;
                box-shadow: 0 4px 6px rgba(245, 158, 11, 0.1);
            }
            
            .task-requirements h4 {
                color: #92400e !important;
                margin-top: 0 !important;
                margin-bottom: 0.5rem !important;
                font-size: 1.1rem !important;
                font-weight: 600 !important;
            }
            
            .task-requirements p {
                color: #92400e !important;
                font-weight: 500 !important;
                margin-bottom: 0.5rem !important;
            }
            
            .task-requirements ol {
                margin: 0.5rem 0 0 0;
                padding-left: 1.2rem;
                color: #92400e !important;
            }
            
            .task-requirements li {
                margin-bottom: 0.4rem;
                line-height: 1.4;
                color: #78350f !important;
                font-weight: 400 !important;
                font-size: 15px;
            }
            
            .task-requirements strong {
                color: #78350f !important;
                font-weight: 600 !important;
            }
            
            /* Help Tip Styling */
            .help-tip {
                background: #dcfce7;
                border: 2px solid #10b981;
                border-radius: 8px;
                padding: 1rem;
                margin: 1rem 0;
                border-left: 4px solid #10b981;
                box-shadow: 0 2px 4px rgba(16, 185, 129, 0.1);
            }
            
            .help-tip strong {
                color: #047857 !important;
                font-weight: 600 !important;
            }
            
            .help-tip ul {
                margin: 0.5rem 0 0 0;
                padding-left: 1.2rem;
                color: #047857 !important;
            }
            
            .help-tip li {
                color: #065f46 !important;
                font-weight: 400 !important;
                margin-bottom: 0.3rem;
                line-height: 1.4;
                font-size: 15px;
            }
            
            /* Note Styling */
            .note {
                background: #f0f9ff;
                border: 2px solid #0ea5e9;
                border-radius: 8px;
                padding: 1.5rem;
                margin: 1.5rem 0;
                border-left: 4px solid #0ea5e9;
                box-shadow: 0 4px 6px rgba(14, 165, 233, 0.1);
            }
            
            .note h4,
            .note h5 {
                color: #0c4a6e !important;
                margin-top: 0 !important;
                margin-bottom: 1rem !important;
                font-weight: 600 !important;
            }
            
            .note p {
                color: #0c4a6e !important;
                font-weight: 400 !important;
                margin-bottom: 1rem !important;
                line-height: 1.6;
            }
            
            .note strong {
                color: #075985 !important;
                font-weight: 600 !important;
            }
            
            .note ul {
                margin: 1rem 0;
                padding-left: 1.5rem;
                color: #0c4a6e !important;
            }
            
            .note li {
                color: #0c4a6e !important;
                margin-bottom: 0.5rem;
            }
            
            /* Code Block Styling */
            .step-content pre {
                background: #f8fafc !important;
                border: 2px solid #e2e8f0 !important;
                border-radius: 8px !important;
                padding: 1.5rem !important;
                margin: 1.5rem 0 !important;
                overflow-x: auto !important;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
            }
            
            .step-content code {
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace !important;
                font-size: 0.9rem !important;
                line-height: 1.5 !important;
                color: #1e293b !important;
                background: transparent !important;
                padding: 0 !important;
            }
            
            /* Inline code styling */
            .step-content p code, 
            .step-content li code {
                background: #f1f5f9 !important;
                color: #475569 !important;
                padding: 0.25rem 0.5rem !important;
                border-radius: 4px !important;
                font-size: 0.875rem !important;
            }
            
            /* Floating Reference Panel */
            .reference-panel {
                position: absolute;
                top: 80px;
                right: 20px;
                width: 450px;
                max-height: 70vh;
                background: white;
                border: 2px solid #3b82f6;
                border-radius: 12px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 1000;
                overflow: hidden;
                resize: both;
                min-width: 300px;
                min-height: 200px;
            }
            
            .reference-panel.minimized {
                height: 50px;
                max-height: 50px;
            }
            
            .reference-panel.minimized .reference-content {
                display: none;
            }
            
            .reference-header {
                background: linear-gradient(135deg, #3b82f6, #1d4ed8);
                color: white;
                padding: 0.75rem 1rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                cursor: move;
                user-select: none;
            }
            
            .reference-header h4 {
                margin: 0;
                font-size: 1rem;
            }
            
            .reference-controls {
                display: flex;
                gap: 0.5rem;
            }
            
            .ref-btn {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 24px;
                height: 24px;
                border-radius: 4px;
                cursor: pointer;
                font-weight: bold;
                transition: background 0.2s;
            }
            
            .ref-btn:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .reference-content {
                padding: 1rem;
                max-height: calc(70vh - 50px);
                overflow-y: auto;
            }
            
            .reference-content .syntax-reference {
                margin: 0;
                border: none;
                background: transparent;
                box-shadow: none;
            }
            
            .step-editor {
                padding: 1rem 2rem;
                border-top: 1px solid #e2e8f0;
                background: #f8fafc;
            }
            
            .editor-container {
                background: white;
                border-radius: 8px;
                overflow: hidden;
                border: 1px solid #e2e8f0;
            }
            
            .editor-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                background: #f8fafc;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .editor-header h4 {
                margin: 0;
                color: #374151;
            }
            
            .editor-actions {
                display: flex;
                gap: 0.5rem;
            }
            
            .step-navigation {
                padding: 1.5rem 2rem;
                border-top: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: #f8fafc;
            }
            
            .btn {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
                text-decoration: none;
                display: inline-block;
            }
            
            .btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                transform: none !important;
            }
            
            .btn-primary {
                background: #2563eb;
                color: white;
            }
            
            .btn-primary:hover:not(:disabled) {
                background: #1d4ed8;
                transform: translateY(-1px);
            }
            
            .btn-secondary {
                background: #e2e8f0;
                color: #475569;
            }
            
            .btn-secondary:hover:not(:disabled) {
                background: #cbd5e1;
                transform: translateY(-1px);
            }
            
            .btn-success {
                background: #10b981;
                color: white;
            }
            
            .btn-success:hover:not(:disabled) {
                background: #059669;
                transform: translateY(-1px);
            }
            
            .validation-results {
                margin-top: 1rem;
                padding: 1rem;
                border-radius: 8px;
            }
            
            .validation-success {
                background: #f0fdf4;
                border: 1px solid #22c55e;
                color: #15803d;
            }
            
            .validation-error {
                background: #fef2f2;
                border: 1px solid #ef4444;
                color: #dc2626;
            }
            
            .validation-results h4 {
                margin: 0 0 0.5rem 0;
            }
            
            .validation-results ul {
                margin: 0.5rem 0;
                padding-left: 1.5rem;
            }
            
            .completion-stats {
                background: #f0f9ff;
                border: 1px solid #0ea5e9;
                border-radius: 8px;
                padding: 1.5rem;
                margin: 1.5rem 0;
            }
            
            .completion-stats h4 {
                margin-top: 0;
                color: #0c4a6e;
            }
            
            /* Dark theme support */
            [data-theme="dark"] .tutorial-container {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .tutorial-sidebar {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .tutorial-step:hover {
                background: #475569;
            }
            
            [data-theme="dark"] .step-content h3,
            [data-theme="dark"] .step-content h4 {
                color: #f8fafc;
            }
            
            [data-theme="dark"] .step-editor {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .editor-container {
                background: #1e293b;
                border-color: #475569;
            }
            
            [data-theme="dark"] .editor-header {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .step-navigation {
                background: #334155;
                border-color: #475569;
            }
            
            /* Responsive */
            @media (max-width: 1024px) {
                .tutorial-container {
                    width: 100%;
                    height: 100vh;
                }
                
                .tutorial-sidebar {
                    width: 280px;
                }
                
                .tutorial-sidebar.collapsed {
                    width: 40px;
                }
                
                .tutorial-meta {
                    gap: 1rem;
                }
                
                .step-content {
                    padding: 2rem 2rem;
                    font-size: 16px;
                }
                
                .reference-panel {
                    width: 350px;
                    right: 10px;
                }
            }
            
            @media (max-width: 768px) {
                .tutorial-body {
                    flex-direction: column;
                }
                
                .tutorial-sidebar {
                    width: 100%;
                    height: 200px;
                }
                
                .tutorial-steps {
                    display: flex;
                    overflow-x: auto;
                    padding: 0.5rem;
                }
                
                .tutorial-step {
                    flex-shrink: 0;
                    width: 200px;
                    margin-right: 0.5rem;
                    margin-bottom: 0;
                }
                
                .step-content {
                    padding: 1rem;
                }
                
                .step-navigation {
                    padding: 1rem;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Export for use
window.TutorialEngine = TutorialEngine;