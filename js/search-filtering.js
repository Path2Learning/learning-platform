// Search and Filtering System for Path2Learning Platform
// Provides content search, filtering, bookmarking, and recommendation features

class SearchAndFiltering {
    constructor(progressTracker) {
        this.progressTracker = progressTracker;
        this.searchIndex = {};
        this.bookmarks = [];
        this.searchHistory = [];
        this.recommendations = [];
        this.filters = {
            difficulty: [],
            category: [],
            duration: [],
            status: []
        };
        
        this.loadBookmarks();
        this.loadSearchHistory();
        this.createSearchInterface();
        this.buildSearchIndex();
        this.generateRecommendations();
    }

    createSearchInterface() {
        const searchHTML = `
            <div id="search-panel" class="search-panel" style="display: none;">
                <div class="search-overlay" onclick="searchSystem.closeSearch()"></div>
                <div class="search-container">
                    <div class="search-header">
                        <div class="search-input-container">
                            <input type="text" id="global-search" placeholder="🔍 Search tutorials, labs, resources..." autocomplete="off">
                            <button class="search-close" onclick="searchSystem.closeSearch()">×</button>
                        </div>
                        
                        <div class="search-filters">
                            <div class="filter-group">
                                <label>📈 Difficulty</label>
                                <select id="difficulty-filter" multiple>
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label>📚 Category</label>
                                <select id="category-filter" multiple>
                                    <option value="tutorial">Tutorials</option>
                                    <option value="lab">Labs</option>
                                    <option value="resource">Resources</option>
                                    <option value="documentation">Documentation</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label>⏱️ Duration</label>
                                <select id="duration-filter" multiple>
                                    <option value="short">< 30 min</option>
                                    <option value="medium">30-60 min</option>
                                    <option value="long">> 60 min</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label>📊 Status</label>
                                <select id="status-filter" multiple>
                                    <option value="not-started">Not Started</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                    <option value="bookmarked">Bookmarked</option>
                                </select>
                            </div>
                            
                            <button id="clear-filters" class="btn btn-secondary">Clear Filters</button>
                        </div>
                    </div>
                    
                    <div class="search-body">
                        <div class="search-sidebar">
                            <div class="search-section">
                                <h3>🔖 Bookmarks</h3>
                                <div id="bookmarks-list" class="bookmarks-list">
                                    <!-- Bookmarks will be populated here -->
                                </div>
                            </div>
                            
                            <div class="search-section">
                                <h3>📈 Recent Searches</h3>
                                <div id="search-history" class="search-history">
                                    <!-- Search history will be populated here -->
                                </div>
                            </div>
                            
                            <div class="search-section">
                                <h3>💡 Recommended</h3>
                                <div id="recommendations" class="recommendations">
                                    <!-- Recommendations will be populated here -->
                                </div>
                            </div>
                        </div>
                        
                        <div class="search-results">
                            <div class="results-header">
                                <span id="results-count">Search to find content...</span>
                                <div class="sort-options">
                                    <label>Sort by:</label>
                                    <select id="sort-by">
                                        <option value="relevance">Relevance</option>
                                        <option value="difficulty">Difficulty</option>
                                        <option value="duration">Duration</option>
                                        <option value="recent">Recently Added</option>
                                        <option value="popular">Most Popular</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div id="search-results-list" class="results-list">
                                <!-- Search results will be populated here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', searchHTML);
        this.addSearchStyles();
        this.setupSearchEventListeners();
    }

    buildSearchIndex() {
        this.searchIndex = {
            tutorials: [
                {
                    id: 'terraform-basics',
                    title: 'Terraform Basics',
                    description: 'Learn the fundamentals of Infrastructure as Code with Terraform',
                    keywords: ['terraform', 'infrastructure', 'code', 'basics', 'fundamentals', 'iac'],
                    category: 'tutorial',
                    difficulty: 'beginner',
                    duration: 30,
                    status: 'available',
                    tags: ['terraform', 'beginner', 'iac'],
                    content: 'Introduction to Terraform syntax, providers, resources, and basic configurations'
                },
                {
                    id: 'terraform-state',
                    title: 'Terraform State Management',
                    description: 'Understanding and managing Terraform state files',
                    keywords: ['terraform', 'state', 'management', 'backend', 'remote'],
                    category: 'tutorial',
                    difficulty: 'intermediate',
                    duration: 45,
                    status: 'available',
                    tags: ['terraform', 'state', 'backend'],
                    content: 'State file management, remote backends, state locking, and best practices'
                },
                {
                    id: 'terraform-modules',
                    title: 'Terraform Modules',
                    description: 'Creating reusable infrastructure components with modules',
                    keywords: ['terraform', 'modules', 'reusable', 'components', 'organization'],
                    category: 'tutorial',
                    difficulty: 'intermediate',
                    duration: 60,
                    status: 'available',
                    tags: ['terraform', 'modules', 'organization'],
                    content: 'Module structure, input/output variables, module versioning, and registry'
                }
            ],
            
            labs: [
                {
                    id: 'basic-infrastructure',
                    title: 'Basic Infrastructure Deployment',
                    description: 'Deploy a complete web application infrastructure with compute, networking, and storage',
                    keywords: ['infrastructure', 'deployment', 'openstack', 'compute', 'network', 'storage'],
                    category: 'lab',
                    difficulty: 'beginner',
                    duration: 60,
                    status: 'available',
                    tags: ['infrastructure', 'openstack', 'beginner'],
                    content: 'Hands-on lab creating VMs, networks, security groups, and load balancers'
                },
                {
                    id: 'database-integration',
                    title: 'Database Integration Lab',
                    description: 'Set up managed database services with backup and monitoring',
                    keywords: ['database', 'integration', 'backup', 'monitoring', 'managed'],
                    category: 'lab',
                    difficulty: 'intermediate',
                    duration: 75,
                    status: 'available',
                    tags: ['database', 'backup', 'monitoring'],
                    content: 'Database deployment, security configuration, backup strategies, and monitoring'
                },
                {
                    id: 'auto-scaling',
                    title: 'Auto-scaling Infrastructure',
                    description: 'Implement auto-scaling groups and load balancing',
                    keywords: ['auto-scaling', 'load-balancing', 'elasticity', 'performance'],
                    category: 'lab',
                    difficulty: 'advanced',
                    duration: 90,
                    status: 'available',
                    tags: ['auto-scaling', 'performance', 'advanced'],
                    content: 'Auto-scaling groups, health checks, scaling policies, and performance optimization'
                }
            ],
            
            resources: [
                {
                    id: 'terraform-cheatsheet',
                    title: 'Terraform Command Cheatsheet',
                    description: 'Quick reference for commonly used Terraform commands',
                    keywords: ['terraform', 'commands', 'cheatsheet', 'reference', 'cli'],
                    category: 'resource',
                    difficulty: 'beginner',
                    duration: 10,
                    status: 'available',
                    tags: ['reference', 'commands', 'quick'],
                    content: 'Comprehensive list of Terraform CLI commands with examples'
                },
                {
                    id: 'openstack-providers',
                    title: 'OpenStack Provider Reference',
                    description: 'Complete reference for OpenStack Terraform provider',
                    keywords: ['openstack', 'provider', 'reference', 'resources', 'documentation'],
                    category: 'resource',
                    difficulty: 'intermediate',
                    duration: 20,
                    status: 'available',
                    tags: ['openstack', 'provider', 'reference'],
                    content: 'Detailed documentation of OpenStack provider resources and data sources'
                },
                {
                    id: 'best-practices',
                    title: 'Terraform Best Practices',
                    description: 'Industry best practices for Terraform development',
                    keywords: ['best', 'practices', 'standards', 'guidelines', 'development'],
                    category: 'resource',
                    difficulty: 'intermediate',
                    duration: 30,
                    status: 'available',
                    tags: ['best-practices', 'guidelines', 'standards'],
                    content: 'Code organization, naming conventions, security, and workflow best practices'
                }
            ]
        };
    }

    search(query, filters = {}) {
        if (!query && Object.keys(filters).length === 0) {
            return [];
        }
        
        // Add to search history
        if (query) {
            this.addToSearchHistory(query);
        }
        
        const allItems = [
            ...this.searchIndex.tutorials,
            ...this.searchIndex.labs,
            ...this.searchIndex.resources
        ];
        
        let results = allItems;
        
        // Apply text search
        if (query) {
            const queryLower = query.toLowerCase();
            results = results.filter(item => {
                const searchText = [
                    item.title,
                    item.description,
                    item.content,
                    ...item.keywords,
                    ...item.tags
                ].join(' ').toLowerCase();
                
                return searchText.includes(queryLower);
            });
        }
        
        // Apply filters
        if (filters.difficulty && filters.difficulty.length > 0) {
            results = results.filter(item => filters.difficulty.includes(item.difficulty));
        }
        
        if (filters.category && filters.category.length > 0) {
            results = results.filter(item => filters.category.includes(item.category));
        }
        
        if (filters.duration && filters.duration.length > 0) {
            results = results.filter(item => {
                const duration = item.duration;
                return filters.duration.some(filter => {
                    switch (filter) {
                        case 'short': return duration < 30;
                        case 'medium': return duration >= 30 && duration <= 60;
                        case 'long': return duration > 60;
                        default: return true;
                    }
                });
            });
        }
        
        if (filters.status && filters.status.length > 0) {
            results = results.filter(item => {
                const userProgress = this.getUserProgressForItem(item.id);
                const isBookmarked = this.isBookmarked(item.id);
                
                return filters.status.some(filter => {
                    switch (filter) {
                        case 'not-started': return userProgress === 'not-started';
                        case 'in-progress': return userProgress === 'in-progress';
                        case 'completed': return userProgress === 'completed';
                        case 'bookmarked': return isBookmarked;
                        default: return true;
                    }
                });
            });
        }
        
        // Calculate relevance scores and sort
        if (query) {
            results = results.map(item => ({
                ...item,
                relevance: this.calculateRelevance(item, query)
            }));
        }
        
        return this.sortResults(results, filters.sortBy || 'relevance');
    }

    calculateRelevance(item, query) {
        const queryLower = query.toLowerCase();
        let score = 0;
        
        // Title matches get highest score
        if (item.title.toLowerCase().includes(queryLower)) {
            score += 10;
        }
        
        // Description matches
        if (item.description.toLowerCase().includes(queryLower)) {
            score += 5;
        }
        
        // Keyword matches
        item.keywords.forEach(keyword => {
            if (keyword.toLowerCase().includes(queryLower)) {
                score += 3;
            }
        });
        
        // Tag matches
        item.tags.forEach(tag => {
            if (tag.toLowerCase().includes(queryLower)) {
                score += 2;
            }
        });
        
        // Content matches
        if (item.content.toLowerCase().includes(queryLower)) {
            score += 1;
        }
        
        return score;
    }

    sortResults(results, sortBy) {
        switch (sortBy) {
            case 'relevance':
                return results.sort((a, b) => (b.relevance || 0) - (a.relevance || 0));
            
            case 'difficulty':
                const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
                return results.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
            
            case 'duration':
                return results.sort((a, b) => a.duration - b.duration);
            
            case 'recent':
                // For now, sort by alphabetical since we don't have creation dates
                return results.sort((a, b) => a.title.localeCompare(b.title));
            
            case 'popular':
                // Sort by category priority for now (tutorials first, then labs, then resources)
                const categoryOrder = { tutorial: 1, lab: 2, resource: 3 };
                return results.sort((a, b) => categoryOrder[a.category] - categoryOrder[b.category]);
            
            default:
                return results;
        }
    }

    displayResults(results) {
        const resultsContainer = document.getElementById('search-results-list');
        const resultsCount = document.getElementById('results-count');
        
        resultsCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} found`;
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <div class="no-results-icon">🔍</div>
                    <h3>No results found</h3>
                    <p>Try adjusting your search terms or filters</p>
                    <div class="search-suggestions">
                        <h4>Suggestions:</h4>
                        <ul>
                            <li>Check your spelling</li>
                            <li>Use broader search terms</li>
                            <li>Remove some filters</li>
                            <li>Try searching for related topics</li>
                        </ul>
                    </div>
                </div>
            `;
            return;
        }
        
        resultsContainer.innerHTML = results.map(item => {
            const userProgress = this.getUserProgressForItem(item.id);
            const isBookmarked = this.isBookmarked(item.id);
            const progressIcon = this.getProgressIcon(userProgress);
            const difficultyColor = this.getDifficultyColor(item.difficulty);
            
            return `
                <div class="search-result-item" data-item-id="${item.id}">
                    <div class="result-header">
                        <div class="result-title-section">
                            <h4 class="result-title">${item.title}</h4>
                            <div class="result-meta">
                                <span class="result-category">${this.getCategoryIcon(item.category)} ${item.category}</span>
                                <span class="result-difficulty" style="color: ${difficultyColor}">
                                    📈 ${item.difficulty}
                                </span>
                                <span class="result-duration">⏱️ ${item.duration} min</span>
                                <span class="result-status">${progressIcon}</span>
                            </div>
                        </div>
                        
                        <div class="result-actions">
                            <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                                    onclick="searchSystem.toggleBookmark('${item.id}', event)">
                                ${isBookmarked ? '🔖' : '📖'}
                            </button>
                        </div>
                    </div>
                    
                    <div class="result-description">
                        ${item.description}
                    </div>
                    
                    <div class="result-tags">
                        ${item.tags.map(tag => `<span class="result-tag">#${tag}</span>`).join('')}
                    </div>
                    
                    <div class="result-footer">
                        <button class="btn btn-primary result-action" onclick="searchSystem.openItem('${item.id}', '${item.category}')">
                            ${this.getActionText(item.category)}
                        </button>
                        <button class="btn btn-secondary" onclick="searchSystem.viewDetails('${item.id}')">
                            View Details
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    openItem(itemId, category) {
        switch (category) {
            case 'tutorial':
                if (window.tutorialEngine) {
                    window.tutorialEngine.startTutorial(itemId);
                }
                break;
            case 'lab':
                if (window.labEnvironment) {
                    window.labEnvironment.startLab(itemId);
                }
                break;
            case 'resource':
                this.openResource(itemId);
                break;
        }
        this.closeSearch();
    }

    openResource(resourceId) {
        // Create resource viewer modal
        const modal = document.createElement('div');
        modal.className = 'resource-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h2>📚 Resource Viewer</h2>
                    <button class="modal-close" onclick="this.closest('.resource-modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div id="resource-content">Loading resource...</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        this.loadResourceContent(resourceId, document.getElementById('resource-content'));
    }

    loadResourceContent(resourceId, container) {
        const resourceContent = {
            'terraform-cheatsheet': `
                <h3>🔧 Terraform Command Cheatsheet</h3>
                <div class="cheatsheet-section">
                    <h4>Basic Commands</h4>
                    <code>terraform init</code> - Initialize working directory<br>
                    <code>terraform plan</code> - Show execution plan<br>
                    <code>terraform apply</code> - Apply changes<br>
                    <code>terraform destroy</code> - Destroy infrastructure<br>
                </div>
                <div class="cheatsheet-section">
                    <h4>State Management</h4>
                    <code>terraform state list</code> - List resources in state<br>
                    <code>terraform state show [resource]</code> - Show resource details<br>
                    <code>terraform refresh</code> - Update state from real infrastructure<br>
                </div>
                <div class="cheatsheet-section">
                    <h4>Workspace Commands</h4>
                    <code>terraform workspace list</code> - List workspaces<br>
                    <code>terraform workspace new [name]</code> - Create workspace<br>
                    <code>terraform workspace select [name]</code> - Switch workspace<br>
                </div>
            `,
            'openstack-providers': `
                <h3>☁️ OpenStack Provider Reference</h3>
                <div class="provider-section">
                    <h4>Compute Resources</h4>
                    <ul>
                        <li><code>openstack_compute_instance_v2</code> - Virtual machine instances</li>
                        <li><code>openstack_compute_keypair_v2</code> - SSH key pairs</li>
                        <li><code>openstack_compute_flavor_v2</code> - Instance flavors</li>
                    </ul>
                </div>
                <div class="provider-section">
                    <h4>Networking Resources</h4>
                    <ul>
                        <li><code>openstack_networking_network_v2</code> - Virtual networks</li>
                        <li><code>openstack_networking_subnet_v2</code> - Network subnets</li>
                        <li><code>openstack_networking_router_v2</code> - Virtual routers</li>
                        <li><code>openstack_networking_secgroup_v2</code> - Security groups</li>
                    </ul>
                </div>
            `,
            'best-practices': `
                <h3>⭐ Terraform Best Practices</h3>
                <div class="practices-section">
                    <h4>Code Organization</h4>
                    <ul>
                        <li>Use consistent naming conventions</li>
                        <li>Organize code into logical modules</li>
                        <li>Separate environments using workspaces</li>
                        <li>Use version control for all configurations</li>
                    </ul>
                </div>
                <div class="practices-section">
                    <h4>State Management</h4>
                    <ul>
                        <li>Use remote state backends</li>
                        <li>Enable state locking</li>
                        <li>Never commit state files to version control</li>
                        <li>Backup state files regularly</li>
                    </ul>
                </div>
                <div class="practices-section">
                    <h4>Security</h4>
                    <ul>
                        <li>Use variables for sensitive data</li>
                        <li>Implement least privilege access</li>
                        <li>Regularly update providers</li>
                        <li>Validate configurations before applying</li>
                    </ul>
                </div>
            `
        };
        
        container.innerHTML = resourceContent[resourceId] || '<p>Resource content not found.</p>';
    }

    toggleBookmark(itemId, event) {
        event.stopPropagation();
        
        const isCurrentlyBookmarked = this.isBookmarked(itemId);
        
        if (isCurrentlyBookmarked) {
            this.removeBookmark(itemId);
        } else {
            this.addBookmark(itemId);
        }
        
        // Update button appearance
        const button = event.target;
        button.textContent = isCurrentlyBookmarked ? '📖' : '🔖';
        button.classList.toggle('bookmarked');
        
        this.updateBookmarksList();
        this.saveBookmarks();
    }

    addBookmark(itemId) {
        if (!this.isBookmarked(itemId)) {
            const item = this.findItemById(itemId);
            if (item) {
                this.bookmarks.push({
                    id: itemId,
                    title: item.title,
                    category: item.category,
                    addedAt: new Date().toISOString()
                });
            }
        }
    }

    removeBookmark(itemId) {
        this.bookmarks = this.bookmarks.filter(bookmark => bookmark.id !== itemId);
    }

    isBookmarked(itemId) {
        return this.bookmarks.some(bookmark => bookmark.id === itemId);
    }

    updateBookmarksList() {
        const bookmarksList = document.getElementById('bookmarks-list');
        
        if (this.bookmarks.length === 0) {
            bookmarksList.innerHTML = '<p class="empty-state">No bookmarks yet</p>';
            return;
        }
        
        bookmarksList.innerHTML = this.bookmarks.map(bookmark => `
            <div class="bookmark-item" onclick="searchSystem.openItem('${bookmark.id}', '${bookmark.category}')">
                <div class="bookmark-title">${bookmark.title}</div>
                <div class="bookmark-meta">${this.getCategoryIcon(bookmark.category)} ${bookmark.category}</div>
            </div>
        `).join('');
    }

    addToSearchHistory(query) {
        // Remove if already exists
        this.searchHistory = this.searchHistory.filter(item => item.query !== query);
        
        // Add to beginning
        this.searchHistory.unshift({
            query,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 10 searches
        this.searchHistory = this.searchHistory.slice(0, 10);
        
        this.updateSearchHistory();
        this.saveSearchHistory();
    }

    updateSearchHistory() {
        const historyContainer = document.getElementById('search-history');
        
        if (this.searchHistory.length === 0) {
            historyContainer.innerHTML = '<p class="empty-state">No recent searches</p>';
            return;
        }
        
        historyContainer.innerHTML = this.searchHistory.map(item => `
            <div class="history-item" onclick="searchSystem.performSearch('${item.query}')">
                <div class="history-query">${item.query}</div>
                <div class="history-time">${this.formatTimeAgo(item.timestamp)}</div>
            </div>
        `).join('');
    }

    generateRecommendations() {
        if (!this.progressTracker) {
            this.recommendations = [
                { id: 'terraform-basics', reason: 'Great starting point' },
                { id: 'basic-infrastructure', reason: 'Popular hands-on lab' }
            ];
            return;
        }
        
        const profile = this.progressTracker.getUserProfile();
        const completedItems = Object.keys(profile.progress);
        const userLevel = profile.level;
        
        // Recommend based on progress and level
        this.recommendations = [];
        
        if (completedItems.length === 0) {
            // New user recommendations
            this.recommendations.push(
                { id: 'terraform-basics', reason: 'Perfect for beginners' },
                { id: 'terraform-cheatsheet', reason: 'Handy reference' }
            );
        } else {
            // Personalized recommendations based on completed content
            if (completedItems.includes('terraform-basics')) {
                this.recommendations.push(
                    { id: 'basic-infrastructure', reason: 'Next step: hands-on practice' },
                    { id: 'terraform-state', reason: 'Essential knowledge' }
                );
            }
            
            if (userLevel >= 3) {
                this.recommendations.push(
                    { id: 'terraform-modules', reason: 'Advanced organization' },
                    { id: 'auto-scaling', reason: 'Advanced lab challenge' }
                );
            }
        }
        
        this.updateRecommendations();
    }

    updateRecommendations() {
        const recommendationsContainer = document.getElementById('recommendations');
        
        if (this.recommendations.length === 0) {
            recommendationsContainer.innerHTML = '<p class="empty-state">No recommendations available</p>';
            return;
        }
        
        recommendationsContainer.innerHTML = this.recommendations.map(rec => {
            const item = this.findItemById(rec.id);
            return item ? `
                <div class="recommendation-item" onclick="searchSystem.openItem('${rec.id}', '${item.category}')">
                    <div class="recommendation-title">${item.title}</div>
                    <div class="recommendation-reason">${rec.reason}</div>
                    <div class="recommendation-meta">${this.getCategoryIcon(item.category)} ${item.category}</div>
                </div>
            ` : '';
        }).filter(Boolean).join('');
    }

    performSearch(query) {
        const searchInput = document.getElementById('global-search');
        searchInput.value = query;
        this.executeSearch();
    }

    executeSearch() {
        const query = document.getElementById('global-search').value.trim();
        const filters = this.getActiveFilters();
        
        const results = this.search(query, filters);
        this.displayResults(results);
    }

    getActiveFilters() {
        return {
            difficulty: this.getSelectedOptions('difficulty-filter'),
            category: this.getSelectedOptions('category-filter'),
            duration: this.getSelectedOptions('duration-filter'),
            status: this.getSelectedOptions('status-filter'),
            sortBy: document.getElementById('sort-by').value
        };
    }

    getSelectedOptions(selectId) {
        const select = document.getElementById(selectId);
        return Array.from(select.selectedOptions).map(option => option.value);
    }

    clearFilters() {
        ['difficulty-filter', 'category-filter', 'duration-filter', 'status-filter'].forEach(id => {
            const select = document.getElementById(id);
            Array.from(select.options).forEach(option => option.selected = false);
        });
        
        document.getElementById('sort-by').value = 'relevance';
        this.executeSearch();
    }

    setupSearchEventListeners() {
        const searchInput = document.getElementById('global-search');
        
        // Search input events
        searchInput.addEventListener('input', () => {
            this.executeSearch();
        });
        
        searchInput.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                this.closeSearch();
            }
        });
        
        // Filter events
        ['difficulty-filter', 'category-filter', 'duration-filter', 'status-filter'].forEach(id => {
            document.getElementById(id).addEventListener('change', () => {
                this.executeSearch();
            });
        });
        
        document.getElementById('sort-by').addEventListener('change', () => {
            this.executeSearch();
        });
        
        document.getElementById('clear-filters').addEventListener('click', () => {
            this.clearFilters();
        });
    }

    showSearch() {
        document.getElementById('search-panel').style.display = 'flex';
        document.getElementById('global-search').focus();
        document.body.style.overflow = 'hidden';
        
        // Update displays
        this.updateBookmarksList();
        this.updateSearchHistory();
        this.updateRecommendations();
    }

    closeSearch() {
        document.getElementById('search-panel').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Utility methods
    findItemById(itemId) {
        const allItems = [
            ...this.searchIndex.tutorials,
            ...this.searchIndex.labs,
            ...this.searchIndex.resources
        ];
        return allItems.find(item => item.id === itemId);
    }

    getUserProgressForItem(itemId) {
        if (!this.progressTracker) return 'not-started';
        
        const profile = this.progressTracker.getUserProfile();
        return profile.progress[itemId]?.status || 'not-started';
    }

    getCategoryIcon(category) {
        const icons = {
            tutorial: '📚',
            lab: '🧪',
            resource: '📄',
            documentation: '📖'
        };
        return icons[category] || '📄';
    }

    getProgressIcon(status) {
        const icons = {
            'not-started': '⚪',
            'in-progress': '🟡',
            'completed': '✅'
        };
        return icons[status] || '⚪';
    }

    getDifficultyColor(difficulty) {
        const colors = {
            beginner: '#10b981',
            intermediate: '#f59e0b',
            advanced: '#ef4444'
        };
        return colors[difficulty] || '#64748b';
    }

    getActionText(category) {
        const actions = {
            tutorial: '📚 Start Tutorial',
            lab: '🧪 Start Lab',
            resource: '📄 View Resource'
        };
        return actions[category] || 'Open';
    }

    formatTimeAgo(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);
        
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    }

    saveBookmarks() {
        localStorage.setItem('learning-platform-bookmarks', JSON.stringify(this.bookmarks));
    }

    loadBookmarks() {
        try {
            const saved = localStorage.getItem('learning-platform-bookmarks');
            this.bookmarks = saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Failed to load bookmarks:', error);
            this.bookmarks = [];
        }
    }

    saveSearchHistory() {
        localStorage.setItem('learning-platform-search-history', JSON.stringify(this.searchHistory));
    }

    loadSearchHistory() {
        try {
            const saved = localStorage.getItem('learning-platform-search-history');
            this.searchHistory = saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Failed to load search history:', error);
            this.searchHistory = [];
        }
    }

    addSearchStyles() {
        if (document.getElementById('search-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'search-styles';
        styles.textContent = `
            .search-panel {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            
            .search-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
            }
            
            .search-container {
                position: relative;
                background: white;
                border-radius: 16px;
                width: 95%;
                max-width: 1400px;
                height: 90vh;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .search-header {
                padding: 2rem;
                border-bottom: 1px solid #e2e8f0;
                background: #f8fafc;
            }
            
            .search-input-container {
                position: relative;
                margin-bottom: 1.5rem;
            }
            
            #global-search {
                width: 100%;
                padding: 1rem 1.5rem;
                border: 2px solid #e2e8f0;
                border-radius: 12px;
                font-size: 1.1rem;
                outline: none;
                transition: border-color 0.2s;
            }
            
            #global-search:focus {
                border-color: #2563eb;
            }
            
            .search-close {
                position: absolute;
                right: 1rem;
                top: 50%;
                transform: translateY(-50%);
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #64748b;
                padding: 0;
                line-height: 1;
            }
            
            .search-filters {
                display: flex;
                gap: 1.5rem;
                align-items: end;
                flex-wrap: wrap;
            }
            
            .filter-group {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                min-width: 150px;
            }
            
            .filter-group label {
                font-weight: 600;
                color: #374151;
                font-size: 0.9rem;
            }
            
            .filter-group select {
                padding: 0.5rem;
                border: 1px solid #d1d5db;
                border-radius: 6px;
                background: white;
                min-height: 38px;
            }
            
            .search-body {
                flex: 1;
                display: flex;
                overflow: hidden;
            }
            
            .search-sidebar {
                width: 300px;
                background: #f8fafc;
                border-right: 1px solid #e2e8f0;
                overflow-y: auto;
                padding: 1.5rem;
            }
            
            .search-section {
                margin-bottom: 2rem;
            }
            
            .search-section h3 {
                margin: 0 0 1rem 0;
                font-size: 1rem;
                color: #374151;
                border-bottom: 1px solid #e2e8f0;
                padding-bottom: 0.5rem;
            }
            
            .bookmarks-list, .search-history, .recommendations {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .bookmark-item, .history-item, .recommendation-item {
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                padding: 0.75rem;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .bookmark-item:hover, .history-item:hover, .recommendation-item:hover {
                background: #f1f5f9;
                border-color: #2563eb;
            }
            
            .bookmark-title, .history-query, .recommendation-title {
                font-weight: 600;
                color: #374151;
                font-size: 0.9rem;
                margin-bottom: 0.25rem;
            }
            
            .bookmark-meta, .history-time, .recommendation-meta {
                font-size: 0.8rem;
                color: #64748b;
            }
            
            .recommendation-reason {
                font-size: 0.8rem;
                color: #2563eb;
                margin-bottom: 0.25rem;
                font-style: italic;
            }
            
            .empty-state {
                text-align: center;
                color: #64748b;
                font-style: italic;
                font-size: 0.9rem;
            }
            
            .search-results {
                flex: 1;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            
            .results-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #e2e8f0;
                background: #f8fafc;
            }
            
            #results-count {
                font-weight: 600;
                color: #374151;
            }
            
            .sort-options {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-size: 0.9rem;
            }
            
            .sort-options select {
                padding: 0.5rem;
                border: 1px solid #d1d5db;
                border-radius: 6px;
                background: white;
            }
            
            .results-list {
                flex: 1;
                overflow-y: auto;
                padding: 1.5rem;
            }
            
            .search-result-item {
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                padding: 1.5rem;
                margin-bottom: 1rem;
                transition: all 0.2s;
            }
            
            .search-result-item:hover {
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                border-color: #2563eb;
            }
            
            .result-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 1rem;
            }
            
            .result-title {
                margin: 0 0 0.5rem 0;
                color: #1e293b;
                font-size: 1.2rem;
            }
            
            .result-meta {
                display: flex;
                gap: 1rem;
                font-size: 0.9rem;
                color: #64748b;
            }
            
            .result-actions {
                display: flex;
                gap: 0.5rem;
            }
            
            .bookmark-btn {
                background: none;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                padding: 0.5rem;
                cursor: pointer;
                font-size: 1.2rem;
                transition: all 0.2s;
            }
            
            .bookmark-btn:hover {
                background: #f1f5f9;
                border-color: #2563eb;
            }
            
            .bookmark-btn.bookmarked {
                background: #fef3c7;
                border-color: #f59e0b;
            }
            
            .result-description {
                color: #64748b;
                line-height: 1.6;
                margin-bottom: 1rem;
            }
            
            .result-tags {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 1rem;
                flex-wrap: wrap;
            }
            
            .result-tag {
                background: #f1f5f9;
                color: #2563eb;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                font-weight: 500;
            }
            
            .result-footer {
                display: flex;
                gap: 0.75rem;
            }
            
            .result-action {
                background: #2563eb;
                color: white;
                border: none;
                padding: 0.75rem 1.5rem;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.2s;
            }
            
            .result-action:hover {
                background: #1d4ed8;
            }
            
            .btn {
                padding: 0.5rem 1rem;
                border: 1px solid #d1d5db;
                border-radius: 6px;
                background: white;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.2s;
            }
            
            .btn:hover {
                background: #f1f5f9;
                border-color: #2563eb;
            }
            
            .btn-secondary {
                background: #f8fafc;
                color: #475569;
            }
            
            .no-results {
                text-align: center;
                padding: 3rem;
                color: #64748b;
            }
            
            .no-results-icon {
                font-size: 4rem;
                margin-bottom: 1rem;
            }
            
            .no-results h3 {
                margin: 0 0 1rem 0;
                color: #374151;
            }
            
            .search-suggestions {
                background: #f8fafc;
                border-radius: 8px;
                padding: 1.5rem;
                margin-top: 2rem;
                text-align: left;
                display: inline-block;
            }
            
            .search-suggestions h4 {
                margin: 0 0 1rem 0;
                color: #374151;
            }
            
            .search-suggestions ul {
                margin: 0;
                padding-left: 1.5rem;
            }
            
            .search-suggestions li {
                margin-bottom: 0.5rem;
            }
            
            .resource-modal {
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
            }
            
            .modal-content {
                position: relative;
                background: white;
                border-radius: 12px;
                max-width: 800px;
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
            
            .cheatsheet-section, .provider-section, .practices-section {
                margin-bottom: 2rem;
                padding: 1rem;
                background: #f8fafc;
                border-radius: 8px;
            }
            
            .cheatsheet-section h4, .provider-section h4, .practices-section h4 {
                margin: 0 0 1rem 0;
                color: #374151;
            }
            
            .cheatsheet-section code {
                background: #1e293b;
                color: #e2e8f0;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-family: monospace;
                display: inline-block;
                margin-right: 1rem;
                min-width: 200px;
            }
            
            /* Dark theme support */
            [data-theme="dark"] .search-container {
                background: #1e293b;
                color: #e2e8f0;
            }
            
            [data-theme="dark"] .search-header {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .search-sidebar {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .results-header {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .search-result-item {
                background: #334155;
                border-color: #475569;
            }
            
            [data-theme="dark"] .bookmark-item,
            [data-theme="dark"] .history-item,
            [data-theme="dark"] .recommendation-item {
                background: #475569;
                border-color: #64748b;
            }
            
            /* Responsive */
            @media (max-width: 1024px) {
                .search-body {
                    flex-direction: column;
                }
                
                .search-sidebar {
                    width: 100%;
                    height: 200px;
                }
                
                .search-filters {
                    gap: 1rem;
                }
                
                .filter-group {
                    min-width: 120px;
                }
            }
            
            @media (max-width: 768px) {
                .search-container {
                    width: 95%;
                    height: 95vh;
                }
                
                .search-header {
                    padding: 1rem;
                }
                
                .search-filters {
                    flex-direction: column;
                    gap: 0.75rem;
                }
                
                .filter-group {
                    min-width: auto;
                }
                
                .result-meta {
                    flex-direction: column;
                    gap: 0.25rem;
                }
                
                .result-footer {
                    flex-direction: column;
                    gap: 0.5rem;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Export for use
window.SearchAndFiltering = SearchAndFiltering;