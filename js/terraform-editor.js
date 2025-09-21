// Monaco Code Editor Component for Path2Learning Platform
// Provides syntax highlighting, auto-completion, and validation for Terraform

class TerraformEditor {
    constructor(containerId, options = {}) {
        this.containerId = containerId;
        this.options = {
            language: 'hcl', // HashiCorp Configuration Language (Terraform)
            theme: 'vs-dark',
            automaticLayout: true,
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            wordWrap: 'on',
            tabSize: 2,
            insertSpaces: true,
            formatOnPaste: true,
            formatOnType: true,
            ...options
        };
        this.editor = null;
        this.isLoaded = false;
    }

    async initialize() {
        try {
            // Load Monaco Editor from CDN
            await this.loadMonaco();
            
            // Configure Terraform language support
            this.configureTerraformLanguage();
            
            // Create the editor instance
            this.createEditor();
            
            // Setup validation and features
            this.setupValidation();
            this.setupAutoCompletion();
            
            this.isLoaded = true;
            this.emit('ready');
            
            return this.editor;
        } catch (error) {
            console.error('Failed to initialize Terraform editor:', error);
            this.showFallbackEditor();
        }
    }

    async loadMonaco() {
        return new Promise((resolve, reject) => {
            // Check if Monaco is already loaded
            if (window.monaco) {
                resolve();
                return;
            }

            // Create script tag for Monaco loader
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs/loader.js';
            script.onload = () => {
                require.config({ 
                    paths: { 
                        vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs' 
                    } 
                });
                require(['vs/editor/editor.main'], () => {
                    resolve();
                });
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    configureTerraformLanguage() {
        // Register Terraform language if not already registered
        if (!monaco.languages.getLanguages().find(lang => lang.id === 'hcl')) {
            monaco.languages.register({ id: 'hcl' });

            // Define Terraform syntax highlighting
            monaco.languages.setMonarchTokensProvider('hcl', {
                tokenizer: {
                    root: [
                        // Comments
                        [/#.*$/, 'comment'],
                        [/\/\*.*?\*\//, 'comment'],
                        
                        // Strings
                        [/".*?"/, 'string'],
                        [/'.*?'/, 'string'],
                        
                        // Numbers
                        [/\d+\.?\d*/, 'number'],
                        
                        // Keywords
                        [/\b(resource|data|variable|output|locals|module|terraform|provider|provisioner)\b/, 'keyword'],
                        
                        // Built-in functions
                        [/\b(count|for_each|length|keys|values|lookup|merge|concat|join|split|replace|regex|substr|format|jsonencode|jsondecode|base64encode|base64decode|file|templatefile|timestamp|uuid)\b/, 'predefined'],
                        
                        // Resource types
                        [/\b(aws_|azurerm_|google_|openstack_)[a-zA-Z_]+/, 'type'],
                        
                        // Operators
                        [/[=!<>]+/, 'operator'],
                        [/[{}[\]()]/, 'delimiter'],
                        
                        // Identifiers
                        [/[a-zA-Z_][a-zA-Z0-9_]*/, 'identifier']
                    ]
                }
            });

            // Configure auto-completion
            monaco.languages.registerCompletionItemProvider('hcl', {
                provideCompletionItems: (model, position) => {
                    const suggestions = this.getTerraformSuggestions();
                    return { suggestions };
                }
            });
        }
    }

    getTerraformSuggestions() {
        return [
            // Resource blocks
            {
                label: 'resource',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'resource "${1:type}" "${2:name}" {\n  $0\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Define a resource block'
            },
            
            // Data blocks
            {
                label: 'data',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'data "${1:type}" "${2:name}" {\n  $0\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Define a data source block'
            },
            
            // Variable blocks
            {
                label: 'variable',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'variable "${1:name}" {\n  description = "${2:description}"\n  type        = ${3:string}\n  default     = "${4:default_value}"\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Define a variable'
            },
            
            // Output blocks
            {
                label: 'output',
                kind: monaco.languages.CompletionItemKind.Keyword,
                insertText: 'output "${1:name}" {\n  description = "${2:description}"\n  value       = ${3:value}\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Define an output'
            },
            
            // OpenStack resources
            {
                label: 'openstack_compute_instance_v2',
                kind: monaco.languages.CompletionItemKind.Class,
                insertText: 'openstack_compute_instance_v2 "${1:name}" {\n  name            = "${2:instance_name}"\n  image_name      = "${3:image_name}"\n  flavor_name     = "${4:flavor_name}"\n  security_groups = [${5:security_groups}]\n  network {\n    name = "${6:network_name}"\n  }\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'OpenStack compute instance resource'
            },
            
            // Common functions
            {
                label: 'var',
                kind: monaco.languages.CompletionItemKind.Function,
                insertText: 'var.${1:variable_name}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Reference a variable'
            },
            
            {
                label: 'local',
                kind: monaco.languages.CompletionItemKind.Function,
                insertText: 'local.${1:local_name}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                documentation: 'Reference a local value'
            }
        ];
    }

    createEditor() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            throw new Error(`Container element with id '${this.containerId}' not found`);
        }

        this.editor = monaco.editor.create(container, this.options);

        // Set default Terraform content
        const defaultContent = `# Welcome to the Terraform Editor
# This is where you'll write and test your Terraform configurations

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
  # Configuration will be taken from environment variables
  # or clouds.yaml file
}

# Example: Create a compute instance
resource "openstack_compute_instance_v2" "web_server" {
  name            = "web-server-01"
  image_name      = "Ubuntu 22.04"
  flavor_name     = "m1.small"
  security_groups = ["default"]
  
  network {
    name = "private_network"
  }
}

# Example: Output the instance IP
output "instance_ip" {
  description = "The IP address of the web server"
  value       = openstack_compute_instance_v2.web_server.access_ip_v4
}`;

        this.editor.setValue(defaultContent);

        // Add event listeners
        this.editor.onDidChangeModelContent(() => {
            this.emit('contentChanged', this.editor.getValue());
        });

        // Setup resize handling
        window.addEventListener('resize', () => {
            this.editor.layout();
        });
    }

    setupValidation() {
        // Basic Terraform validation
        monaco.languages.registerDocumentFormattingEditProvider('hcl', {
            provideDocumentFormattingEdits: (model) => {
                // Basic formatting - in a real implementation, this would use terraform fmt
                return [];
            }
        });

        // Setup linting
        this.editor.onDidChangeModelContent(() => {
            this.validateContent();
        });
    }

    validateContent() {
        const content = this.editor.getValue();
        const model = this.editor.getModel();
        const markers = [];

        // Basic validation rules
        const lines = content.split('\n');
        lines.forEach((line, index) => {
            // Check for common issues
            if (line.trim() && !line.trim().startsWith('#')) {
                // Check for missing quotes around strings
                const stringCheck = /=\s*[a-zA-Z_][a-zA-Z0-9_]*\s*$/;
                if (stringCheck.test(line) && !line.includes('var.') && !line.includes('local.')) {
                    markers.push({
                        severity: monaco.MarkerSeverity.Warning,
                        startLineNumber: index + 1,
                        startColumn: 1,
                        endLineNumber: index + 1,
                        endColumn: line.length + 1,
                        message: 'String values should be quoted'
                    });
                }
            }
        });

        monaco.editor.setModelMarkers(model, 'terraform', markers);
    }

    setupAutoCompletion() {
        // Additional auto-completion features can be added here
        this.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_S, () => {
            this.save();
        });

        this.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_F, () => {
            this.format();
        });
    }

    // Public methods
    getValue() {
        return this.editor ? this.editor.getValue() : '';
    }

    setValue(content) {
        if (this.editor) {
            this.editor.setValue(content);
        }
    }

    format() {
        if (this.editor) {
            this.editor.getAction('editor.action.formatDocument').run();
        }
    }

    save() {
        const content = this.getValue();
        this.emit('save', content);
        
        // Show save confirmation
        this.showNotification('Configuration saved!', 'success');
    }

    showFallbackEditor() {
        const container = document.getElementById(this.containerId);
        container.innerHTML = `
            <div class="fallback-editor">
                <div class="editor-header">
                    <h3>Code Editor</h3>
                    <p>Monaco Editor failed to load. Using fallback text editor.</p>
                </div>
                <textarea 
                    id="${this.containerId}-fallback" 
                    placeholder="Enter your Terraform configuration here..."
                    style="width: 100%; height: 400px; font-family: monospace; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 8px;"
                ></textarea>
                <div class="editor-actions">
                    <button onclick="window.editor.saveFallback()" class="btn btn-primary">Save</button>
                    <button onclick="window.editor.formatFallback()" class="btn btn-secondary">Format</button>
                </div>
            </div>
        `;
    }

    saveFallback() {
        const textarea = document.getElementById(`${this.containerId}-fallback`);
        this.emit('save', textarea.value);
        this.showNotification('Configuration saved!', 'success');
    }

    formatFallback() {
        this.showNotification('Auto-formatting not available in fallback mode', 'info');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Event system
    emit(event, data) {
        const customEvent = new CustomEvent(`editor:${event}`, { detail: data });
        document.dispatchEvent(customEvent);
    }

    on(event, callback) {
        document.addEventListener(`editor:${event}`, callback);
    }

    // Cleanup
    dispose() {
        if (this.editor) {
            this.editor.dispose();
        }
    }
}

// CSS styles for the editor
const editorStyles = `
<style>
.terraform-editor-container {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.editor-header {
    background: #f8fafc;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.editor-header h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: #334155;
}

.editor-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
}

.editor-actions button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 6px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-primary {
    background: #2563eb;
    color: white;
}

.btn-primary:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
}

.btn-secondary {
    background: #e2e8f0;
    color: #475569;
}

.btn-secondary:hover {
    background: #cbd5e1;
    transform: translateY(-1px);
}

.fallback-editor {
    padding: 1.5rem;
}

.fallback-editor p {
    color: #64748b;
    margin: 0.5rem 0 1rem 0;
}

@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

.monaco-editor {
    min-height: 400px;
}

/* Dark theme support */
[data-theme="dark"] .terraform-editor-container {
    background: #1e293b;
    border-color: #334155;
}

[data-theme="dark"] .editor-header {
    background: #334155;
    border-color: #475569;
}

[data-theme="dark"] .editor-header h3 {
    color: #e2e8f0;
}
</style>
`;

// Add styles to document
document.head.insertAdjacentHTML('beforeend', editorStyles);

// Export for use
window.TerraformEditor = TerraformEditor;