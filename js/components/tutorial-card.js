// Tutorial Card Web Component
export class TutorialCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._data = null;
    }
    
    static get observedAttributes() {
        return ['data'];
    }
    
    set data(value) {
        this._data = value;
        this.render();
    }
    
    get data() {
        return this._data;
    }
    
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'data' && oldValue !== newValue) {
            try {
                this.data = JSON.parse(newValue);
            } catch (e) {
                console.warn('Invalid JSON data for tutorial card:', e);
            }
        }
    }
    
    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }
    
    render() {
        if (!this._data) return;
        
        const { title, description, category, difficulty, duration, progress, lessons, tags, code } = this._data;
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    --card-border-radius: 12px;
                    --transition-speed: 0.3s;
                }
                
                .tutorial-card {
                    background: var(--card-bg);
                    border: 1px solid var(--border-color);
                    border-radius: var(--card-border-radius);
                    padding: 1.5rem;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    transition: all var(--transition-speed) ease;
                    position: relative;
                    overflow: hidden;
                }
                
                .tutorial-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
                    border-color: var(--primary-color);
                }
                
                .tutorial-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: var(--gradient-primary);
                    opacity: 0;
                    transition: opacity var(--transition-speed) ease;
                }
                
                .tutorial-card:hover::before {
                    opacity: 1;
                }
                
                .card-header {
                    margin-bottom: 1rem;
                }
                
                .tutorial-title {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: var(--text-primary);
                    margin: 0 0 0.5rem 0;
                    line-height: 1.3;
                }
                
                .tutorial-description {
                    color: var(--text-secondary);
                    line-height: 1.5;
                    margin: 0;
                    font-size: 0.95rem;
                }
                
                .card-meta {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                    margin: 1rem 0;
                    padding: 0.75rem 0;
                    border-top: 1px solid var(--border-light);
                    border-bottom: 1px solid var(--border-light);
                }
                
                .meta-item {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                }
                
                .difficulty-badge {
                    display: inline-flex;
                    align-items: center;
                    padding: 0.25rem 0.75rem;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                
                .difficulty-beginner {
                    background: rgba(34, 197, 94, 0.1);
                    color: #059669;
                }
                
                .difficulty-intermediate {
                    background: rgba(251, 191, 36, 0.1);
                    color: #d97706;
                }
                
                .difficulty-advanced {
                    background: rgba(239, 68, 68, 0.1);
                    color: #dc2626;
                }
                
                .category-badge {
                    background: var(--accent-light);
                    color: var(--accent-color);
                    padding: 0.25rem 0.5rem;
                    border-radius: 6px;
                    font-size: 0.75rem;
                    font-weight: 500;
                    text-transform: capitalize;
                }
                
                .progress-section {
                    margin: 1rem 0;
                }
                
                .progress-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 0.5rem;
                }
                
                .progress-label {
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                }
                
                .progress-percentage {
                    font-size: 0.85rem;
                    color: var(--primary-color);
                    font-weight: 600;
                }
                
                .progress-bar {
                    width: 100%;
                    height: 6px;
                    background: var(--bg-secondary);
                    border-radius: 3px;
                    overflow: hidden;
                }
                
                .progress-fill {
                    height: 100%;
                    background: var(--gradient-primary);
                    transition: width 0.6s ease;
                    border-radius: 3px;
                }
                
                .tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                    margin: 1rem 0;
                }
                
                .tag {
                    background: var(--bg-secondary);
                    color: var(--text-secondary);
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    font-weight: 500;
                }
                
                .card-actions {
                    display: flex;
                    gap: 0.75rem;
                    margin-top: auto;
                    padding-top: 1rem;
                }
                
                .btn {
                    flex: 1;
                    padding: 0.75rem 1rem;
                    border: none;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all var(--transition-speed) ease;
                    font-size: 0.9rem;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                }
                
                .btn-primary {
                    background: var(--gradient-primary);
                    color: white;
                }
                
                .btn-primary:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
                }
                
                .btn-secondary {
                    background: var(--bg-secondary);
                    color: var(--text-primary);
                    border: 1px solid var(--border-color);
                }
                
                .btn-secondary:hover {
                    background: var(--border-color);
                }
                
                .code-preview {
                    background: var(--bg-code);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 0.75rem;
                    margin: 1rem 0;
                    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                    font-size: 0.8rem;
                    line-height: 1.4;
                    color: var(--text-code);
                    overflow-x: auto;
                    max-height: 120px;
                    overflow-y: auto;
                    position: relative;
                }
                
                .code-preview::before {
                    content: 'Preview';
                    position: absolute;
                    top: 0.5rem;
                    right: 0.5rem;
                    background: var(--primary-color);
                    color: white;
                    padding: 0.125rem 0.5rem;
                    border-radius: 4px;
                    font-size: 0.7rem;
                    font-weight: 500;
                }
                
                .lessons-info {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                }
                
                @media (max-width: 768px) {
                    .tutorial-card {
                        padding: 1rem;
                    }
                    
                    .card-actions {
                        flex-direction: column;
                    }
                    
                    .btn {
                        padding: 0.875rem 1rem;
                    }
                }
                
                /* Dark mode adjustments */
                @media (prefers-color-scheme: dark) {
                    .code-preview {
                        background: #1e293b;
                        border-color: #334155;
                    }
                }
            </style>
            
            <div class="tutorial-card">
                <div class="card-header">
                    <h3 class="tutorial-title">${title}</h3>
                    <p class="tutorial-description">${description}</p>
                </div>
                
                <div class="card-meta">
                    <span class="meta-item">
                        <span>📚</span>
                        <span class="category-badge">${category}</span>
                    </span>
                    <span class="meta-item">
                        <span>🎯</span>
                        <span class="difficulty-badge difficulty-${difficulty}">${difficulty}</span>
                    </span>
                    <span class="meta-item">
                        <span>⏱️</span>
                        <span>${duration}</span>
                    </span>
                    <span class="lessons-info">
                        <span>📝</span>
                        <span>${lessons} lessons</span>
                    </span>
                </div>
                
                ${progress > 0 ? `
                    <div class="progress-section">
                        <div class="progress-header">
                            <span class="progress-label">Progress</span>
                            <span class="progress-percentage">${progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                    </div>
                ` : ''}
                
                ${tags && tags.length > 0 ? `
                    <div class="tags">
                        ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
                
                ${code ? `
                    <div class="code-preview">${this.escapeHtml(code)}</div>
                ` : ''}
                
                <div class="card-actions">
                    <button class="btn btn-primary start-btn">
                        ${progress > 0 ? 'Continue' : 'Start'} Tutorial
                        <span>${progress > 0 ? '▶️' : '🚀'}</span>
                    </button>
                    <button class="btn btn-secondary preview-btn">
                        Preview
                        <span>👀</span>
                    </button>
                </div>
            </div>
        `;
    }
    
    setupEventListeners() {
        const startBtn = this.shadowRoot.querySelector('.start-btn');
        const previewBtn = this.shadowRoot.querySelector('.preview-btn');
        
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.dispatchEvent(new CustomEvent('start-tutorial', {
                    detail: this._data,
                    bubbles: true
                }));
            });
        }
        
        if (previewBtn) {
            previewBtn.addEventListener('click', () => {
                this.dispatchEvent(new CustomEvent('preview-tutorial', {
                    detail: this._data,
                    bubbles: true
                }));
            });
        }
    }
    
    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}