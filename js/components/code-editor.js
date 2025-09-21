// Code Editor Component with syntax highlighting and execution
export class CodeEditor {
    constructor() {
        this.editor = null;
        this.currentTutorial = null;
        this.executionResults = new Map();
        this.themes = {
            light: 'vs',
            dark: 'vs-dark',
            auto: 'vs-dark'
        };
        this.languages = {
            terraform: 'hcl',
            shell: 'shell',
            yaml: 'yaml',
            json: 'json',
            python: 'python'
        };
    }
    
    async init() {
        // Load Monaco Editor if not already loaded
        if (!window.monaco) {
            await this.loadMonacoEditor();
        }
        
        this.setupEditor();
        this.setupEventListeners();
    }
    
    async loadMonacoEditor() {
        return new Promise((resolve, reject) => {
            // Create script element for Monaco loader
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs/loader.js';
            script.onload = () => {
                window.require.config({ paths: { 'vs': 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs' }});
                window.require(['vs/editor/editor.main'], () => {
                    this.configureMonaco();
                    resolve();
                });
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }
    
    configureMonaco() {
        // Configure Terraform language support
        monaco.languages.register({ id: 'hcl' });
        monaco.languages.setMonarchTokensProvider('hcl', {
            tokenizer: {
                root: [
                    [/[a-z_$][\w$]*/, { cases: {
                        'resource|data|variable|output|provider|terraform|module|locals': 'keyword',
                        '@default': 'identifier'
                    }}],
                    [/".*?"/, 'string'],
                    [/'.*?'/, 'string'],
                    [/\d+/, 'number'],
                    [/#.*$/, 'comment'],
                    [/\/\*/, 'comment', '@comment'],
                    [/[{}()\[\]]/, '@brackets'],
                    [/[<>]=?/, 'operator'],
                    [/[=!]=/, 'operator'],
                    [/&&|\|\|/, 'operator'],
                    [/[+\-*\/]/, 'operator']
                ],
                comment: [
                    [/[^\/*]+/, 'comment'],
                    [/\*\//, 'comment', '@pop'],
                    [/[\/*]/, 'comment']
                ]
            }
        });
        
        // Configure completion provider for Terraform
        monaco.languages.registerCompletionItemProvider('hcl', {
            provideCompletionItems: (model, position) => {
                const suggestions = [
                    {
                        label: 'resource',
                        kind: monaco.languages.CompletionItemKind.Keyword,
                        insertText: 'resource "${1:type}" "${2:name}" {\n  $3\n}',
                        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                        documentation: 'Define a resource'
                    },
                    {
                        label: 'variable',
                        kind: monaco.languages.CompletionItemKind.Keyword,
                        insertText: 'variable "${1:name}" {\n  description = "${2:description}"\n  type        = ${3:string}\n  default     = ${4:null}\n}',
                        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                        documentation: 'Define a variable'
                    },
                    {
                        label: 'output',
                        kind: monaco.languages.CompletionItemKind.Keyword,
                        insertText: 'output "${1:name}" {\n  description = "${2:description}"\n  value       = ${3:value}\n}',
                        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                        documentation: 'Define an output'
                    }
                ];
                return { suggestions };
            }
        });
    }
    
    setupEditor() {
        const editorContainer = document.getElementById('code-editor-container');
        if (!editorContainer) return;
        
        // Create editor instance
        this.editor = monaco.editor.create(editorContainer, {
            value: '# Welcome to the interactive code editor!\n# Start a tutorial to begin coding.',
            language: 'hcl',
            theme: this.getCurrentTheme(),
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: false,
            cursorStyle: 'line',
            wordWrap: 'on',
            lineHeight: 20,
            letterSpacing: 0.5,
            folding: true,
            foldingHighlight: true,
            showFoldingControls: 'always',
            matchBrackets: 'always',
            autoIndent: 'full',
            formatOnPaste: true,
            formatOnType: true,
            suggest: {
                showKeywords: true,
                showSnippets: true,
                showFunctions: true
            },
            quickSuggestions: {
                other: true,
                comments: false,
                strings: false
            }
        });
        
        // Add custom actions
        this.addEditorActions();
        
        // Handle editor events
        this.editor.onDidChangeModelContent(() => {
            this.onCodeChange();
        });
    }
    
    addEditorActions() {
        // Run code action
        this.editor.addAction({
            id: 'run-code',
            label: 'Run Code',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
            contextMenuGroupId: 'execution',
            contextMenuOrder: 1.5,
            run: () => {
                this.executeCode();
            }
        });
        
        // Format code action
        this.editor.addAction({
            id: 'format-code',
            label: 'Format Code',
            keybindings: [monaco.KeyMod.Alt | monaco.KeyMod.Shift | monaco.KeyCode.KeyF],
            contextMenuGroupId: 'formatting',
            contextMenuOrder: 1.5,
            run: () => {
                this.formatCode();
            }
        });
        
        // Validate code action
        this.editor.addAction({
            id: 'validate-code',
            label: 'Validate Code',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyV],
            contextMenuGroupId: 'validation',
            contextMenuOrder: 1.5,
            run: () => {
                this.validateCode();
            }
        });
    }
    
    setupEventListeners() {
        // Theme change listener
        document.addEventListener('theme-changed', (e) => {
            if (this.editor) {
                monaco.editor.setTheme(this.themes[e.detail.theme] || 'vs-dark');
            }
        });
        
        // Resize listener
        window.addEventListener('resize', () => {
            if (this.editor) {
                this.editor.layout();
            }
        });
        
        // Toolbar buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-editor-action]')) {
                const action = e.target.dataset.editorAction;
                this.handleToolbarAction(action);
            }
        });
    }
    
    handleToolbarAction(action) {
        switch (action) {
            case 'run':
                this.executeCode();
                break;
            case 'format':
                this.formatCode();
                break;
            case 'validate':
                this.validateCode();
                break;
            case 'reset':
                this.resetCode();
                break;
            case 'save':
                this.saveCode();
                break;
            case 'share':
                this.shareCode();
                break;
            case 'fullscreen':
                this.toggleFullscreen();
                break;
        }
    }
    
    openTutorial(tutorial) {
        this.currentTutorial = tutorial;
        
        if (this.editor && tutorial.code) {
            // Set appropriate language
            const language = this.detectLanguage(tutorial.code);
            monaco.editor.setModelLanguage(this.editor.getModel(), language);
            
            // Set code content
            this.editor.setValue(tutorial.code);
            
            // Update editor title
            this.updateEditorTitle(tutorial.title);
            
            // Show relevant toolbar buttons
            this.updateToolbar(tutorial);
            
            // Focus editor
            this.editor.focus();
        }
    }
    
    detectLanguage(code) {
        if (code.includes('resource ') || code.includes('variable ') || code.includes('terraform {')) {
            return 'hcl';
        } else if (code.includes('#!/bin/bash') || code.includes('openstack ')) {
            return 'shell';
        } else if (code.includes('apiVersion:') || code.includes('kind:')) {
            return 'yaml';
        } else if (code.startsWith('{') || code.startsWith('[')) {
            return 'json';
        } else if (code.includes('def ') || code.includes('import ')) {
            return 'python';
        }
        return 'plaintext';
    }
    
    updateEditorTitle(title) {
        const titleElement = document.getElementById('editor-title');
        if (titleElement) {
            titleElement.textContent = title;
        }
    }
    
    updateToolbar(tutorial) {
        const toolbar = document.querySelector('.editor-toolbar');
        if (!toolbar) return;
        
        // Show/hide buttons based on tutorial type
        const runButton = toolbar.querySelector('[data-editor-action="run"]');
        const validateButton = toolbar.querySelector('[data-editor-action="validate"]');
        
        if (runButton) {
            runButton.style.display = tutorial.category === 'terraform' ? 'inline-flex' : 'none';
        }
        
        if (validateButton) {
            validateButton.style.display = tutorial.category === 'terraform' ? 'inline-flex' : 'none';
        }
    }
    
    async executeCode() {
        if (!this.editor) return;
        
        const code = this.editor.getValue();
        const language = this.editor.getModel().getLanguageId();
        
        this.showExecutionIndicator(true);
        
        try {
            let result;
            
            switch (language) {
                case 'hcl':
                    result = await this.executeTerraform(code);
                    break;
                case 'shell':
                    result = await this.executeShell(code);
                    break;
                case 'python':
                    result = await this.executePython(code);
                    break;
                default:
                    result = { success: false, message: 'Execution not supported for this language' };
            }
            
            this.displayExecutionResult(result);
            
        } catch (error) {
            this.displayExecutionResult({
                success: false,
                message: error.message,
                details: error.stack
            });
        } finally {
            this.showExecutionIndicator(false);
        }
    }
    
    async executeTerraform(code) {
        // Simulate Terraform execution
        return new Promise(resolve => {
            setTimeout(() => {
                // Basic validation
                const hasResource = code.includes('resource ');
                const hasProvider = code.includes('provider ') || code.includes('terraform {');
                
                if (!hasProvider) {
                    resolve({
                        success: false,
                        message: 'Missing provider configuration',
                        suggestion: 'Add a terraform block with required providers'
                    });
                    return;
                }
                
                if (!hasResource) {
                    resolve({
                        success: false,
                        message: 'No resources defined',
                        suggestion: 'Add at least one resource block'
                    });
                    return;
                }
                
                resolve({
                    success: true,
                    message: 'Terraform configuration is valid',
                    output: `Terraform will perform the following actions:

  # openstack_compute_instance_v2.example will be created
  + resource "openstack_compute_instance_v2" "example" {
      + name        = "my-first-instance"
      + image_name  = "Ubuntu 22.04"
      + flavor_name = "m1.small"
    }

Plan: 1 to add, 0 to change, 0 to destroy.`
                });
            }, 1500);
        });
    }
    
    async executeShell(code) {
        // Simulate shell execution
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Shell script executed successfully',
                    output: '$ ' + code.split('\n')[0] + '\n[Simulated output - actual execution would require server-side processing]'
                });
            }, 800);
        });
    }
    
    async executePython(code) {
        // Simulate Python execution
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Python code executed successfully',
                    output: '[Simulated output - actual execution would require server-side processing]'
                });
            }, 1000);
        });
    }
    
    formatCode() {
        if (!this.editor) return;
        
        this.editor.getAction('editor.action.formatDocument').run();
    }
    
    async validateCode() {
        if (!this.editor) return;
        
        const code = this.editor.getValue();
        const language = this.editor.getModel().getLanguageId();
        
        // Clear existing markers
        monaco.editor.setModelMarkers(this.editor.getModel(), 'validation', []);
        
        const markers = [];
        
        if (language === 'hcl') {
            // Basic Terraform validation
            const lines = code.split('\n');
            
            lines.forEach((line, index) => {
                if (line.includes('password') && line.includes('=') && !line.includes('var.')) {
                    markers.push({
                        startLineNumber: index + 1,
                        startColumn: 1,
                        endLineNumber: index + 1,
                        endColumn: line.length + 1,
                        message: 'Hardcoded password detected. Use variables instead.',
                        severity: monaco.MarkerSeverity.Error
                    });
                }
                
                if (line.includes('0.0.0.0/0') && line.includes('cidr')) {
                    markers.push({
                        startLineNumber: index + 1,
                        startColumn: 1,
                        endLineNumber: index + 1,
                        endColumn: line.length + 1,
                        message: 'Overly permissive CIDR block. Consider restricting access.',
                        severity: monaco.MarkerSeverity.Warning
                    });
                }
            });
        }
        
        monaco.editor.setModelMarkers(this.editor.getModel(), 'validation', markers);
        
        const resultContainer = document.getElementById('validation-results');
        if (resultContainer) {
            resultContainer.innerHTML = markers.length === 0 
                ? '<div class="validation-success">✅ No issues found</div>'
                : `<div class="validation-issues">⚠️ Found ${markers.length} issue(s)</div>`;
        }
    }
    
    resetCode() {
        if (this.editor && this.currentTutorial) {
            this.editor.setValue(this.currentTutorial.code);
        }
    }
    
    saveCode() {
        if (!this.editor) return;
        
        const code = this.editor.getValue();
        const filename = `tutorial-${Date.now()}.${this.getFileExtension()}`;
        
        // Create and trigger download
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    shareCode() {
        if (!this.editor) return;
        
        const code = this.editor.getValue();
        const encoded = btoa(unescape(encodeURIComponent(code)));
        const shareUrl = `${window.location.origin}${window.location.pathname}?code=${encoded}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Shared Code from Path2Learning',
                url: shareUrl
            });
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                this.showNotification('Share URL copied to clipboard!', 'success');
            });
        }
    }
    
    toggleFullscreen() {
        const editorContainer = document.getElementById('code-editor-container');
        if (!editorContainer) return;
        
        if (!document.fullscreenElement) {
            editorContainer.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
    
    getFileExtension() {
        const language = this.editor?.getModel()?.getLanguageId();
        const extensions = {
            hcl: 'tf',
            shell: 'sh',
            python: 'py',
            yaml: 'yml',
            json: 'json'
        };
        return extensions[language] || 'txt';
    }
    
    getCurrentTheme() {
        const theme = document.documentElement.getAttribute('data-theme') || 'auto';
        return this.themes[theme] || 'vs-dark';
    }
    
    showExecutionIndicator(show) {
        const indicator = document.getElementById('execution-indicator');
        if (indicator) {
            indicator.style.display = show ? 'block' : 'none';
        }
    }
    
    displayExecutionResult(result) {
        const resultContainer = document.getElementById('execution-results');
        if (!resultContainer) return;
        
        resultContainer.innerHTML = `
            <div class="execution-result ${result.success ? 'success' : 'error'}">
                <div class="result-header">
                    <span class="result-icon">${result.success ? '✅' : '❌'}</span>
                    <span class="result-message">${result.message}</span>
                </div>
                ${result.output ? `
                    <div class="result-output">
                        <pre><code>${result.output}</code></pre>
                    </div>
                ` : ''}
                ${result.suggestion ? `
                    <div class="result-suggestion">
                        💡 ${result.suggestion}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    showNotification(message, type = 'info') {
        // Dispatch custom event for notification
        document.dispatchEvent(new CustomEvent('show-notification', {
            detail: { message, type }
        }));
    }
    
    onCodeChange() {
        // Auto-save to localStorage
        if (this.currentTutorial && this.editor) {
            const code = this.editor.getValue();
            localStorage.setItem(`tutorial-${this.currentTutorial.id}`, code);
        }
    }
}