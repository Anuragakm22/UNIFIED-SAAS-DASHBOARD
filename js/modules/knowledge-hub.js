/* ================================================================
   KNOWLEDGE HUB MODULE - Week 7 Integration (Search & Filter)
   ================================================================ */

const Week7 = {
  dom: {
    searchInput: null,
    searchCount: null,
    categoryFilters: null,
    difficultyFilters: null,
    clearFiltersBtn: null,
    results: null,
    stats: {}
  },
  
  init: function() {
    this.generateDataset();
    this.cacheDom();
    this.generateCategoryFilters();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
    this.updateStats();
    this.render();
  },
  
  generateDataset: function() {
    const categories = [
      'JavaScript', 'DOM', 'CSS', 'Node.js', 'React', 'Git', 'Security',
      'Career', 'Web', 'Testing', 'TypeScript', 'Networking', 'API',
      'Tools', 'Performance', 'Accessibility', 'Design', 'Database'
    ];
    
    const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
    
    const topicSeeds = [
      'Arrays', 'Promises', 'Async/Await', 'Event Loop', 'Grid Layout',
      'Flexbox', 'State Management', 'Hooks', 'Streams', 'Testing',
      'Type Safety', 'REST', 'GraphQL', 'Caching', 'Security Best Practices',
      'Accessibility', 'Performance', 'Debugging', 'CI/CD', 'Docker',
      'Authentication', 'Authorization', 'WebSockets', 'Service Workers',
      'PWA', 'SEO', 'Animations', 'Forms', 'Validation', 'Error Handling'
    ];
    
    const tagsPool = [
      'arrays', 'map', 'filter', 'reduce', 'async', 'promises', 'dom', 'css', 'grid', 'flexbox',
      'react', 'hooks', 'node', 'streams', 'git', 'testing', 'jest', 'typescript', 'rest', 'graphql',
      'performance', 'a11y', 'security', 'pwa', 'service-worker', 'debugging', 'ci', 'docker', 'seo'
    ];
    
    const dataset = [];
    let id = 1;
    for (let i = 0; i < 140; i++) {
      const cat = categories[i % categories.length];
      const diff = difficulties[i % difficulties.length];
      const seed = topicSeeds[i % topicSeeds.length];
      const title = `${cat} — ${seed} ${Math.floor(i / topicSeeds.length) + 1}`;
      const excerpt = `A concise guide to ${seed.toLowerCase()} in ${cat}. Practical examples and best practices.`;
      const readTime = 3 + (i % 12);
      const tags = [];
      const tagCount = 2 + (i % 3);
      for (let t = 0; t < tagCount; t++) {
        tags.push(tagsPool[(i + t) % tagsPool.length]);
      }
      dataset.push({
        id: id++,
        title,
        category: cat,
        difficulty: diff,
        excerpt,
        readTime,
        tags
      });
    }
    appState.week7.articles = dataset;
  },
  
  cacheDom: function() {
    this.dom.searchInput = document.getElementById('week7-search');
    this.dom.searchCount = document.getElementById('week7-search-count');
    this.dom.categoryFilters = document.getElementById('week7-category-filters');
    this.dom.difficultyFilters = document.getElementById('week7-difficulty-filters');
    this.dom.clearFiltersBtn = document.getElementById('week7-clear-filters-btn');
    this.dom.results = document.getElementById('week7-results');
    
    this.dom.stats = {
      totalArticles: document.getElementById('week7-total-articles'),
      totalCategories: document.getElementById('week7-total-categories'),
      totalBeginner: document.getElementById('week7-total-beginner'),
      totalIntermediate: document.getElementById('week7-total-intermediate'),
      totalAdvanced: document.getElementById('week7-total-advanced')
    };
  },
  
  setupEventListeners: function() {
    // Search input with debounce
    if (this.dom.searchInput) {
      this.dom.searchInput.addEventListener('input', stringUtils.debounce((e) => {
        appState.week7.filters.searchQuery = e.target.value.toLowerCase();
        appState.week7.currentPage = 1;
        this.render();
      }, 300));
    }
    
    // Category filters
    if (this.dom.categoryFilters) {
      this.dom.categoryFilters.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
          if (e.target.checked) {
            appState.week7.filters.categories.add(e.target.value);
          } else {
            appState.week7.filters.categories.delete(e.target.value);
          }
          appState.week7.currentPage = 1;
          this.render();
        }
      });
    }
    
    // Difficulty filters
    if (this.dom.difficultyFilters) {
      this.dom.difficultyFilters.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
          if (e.target.checked) {
            appState.week7.filters.difficulties.add(e.target.value);
          } else {
            appState.week7.filters.difficulties.delete(e.target.value);
          }
          appState.week7.currentPage = 1;
          this.render();
        }
      });
    }
    
    // Clear filters
    if (this.dom.clearFiltersBtn) {
      this.dom.clearFiltersBtn.addEventListener('click', () => {
        appState.week7.filters.categories.clear();
        appState.week7.filters.difficulties.clear();
        appState.week7.filters.searchQuery = '';
        appState.week7.currentPage = 1;
        
        if (this.dom.searchInput) this.dom.searchInput.value = '';
        if (this.dom.categoryFilters) {
          this.dom.categoryFilters.querySelectorAll('input').forEach(cb => cb.checked = false);
        }
        if (this.dom.difficultyFilters) {
          this.dom.difficultyFilters.querySelectorAll('input').forEach(cb => cb.checked = false);
        }
        
        this.render();
      });
    }
    
    // Escape key to clear filters
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.dom.clearFiltersBtn) {
          this.dom.clearFiltersBtn.click();
        }
      }
    });
  },
  
  generateCategoryFilters: function() {
    if (!this.dom.categoryFilters) return;
    
    const categories = arrayUtils.unique(appState.week7.articles, 'category');
    this.dom.categoryFilters.innerHTML = '';
    
    categories.forEach(cat => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = cat;
      input.checked = appState.week7.filters.categories.has(cat);
      label.appendChild(input);
      label.appendChild(document.createTextNode(cat));
      this.dom.categoryFilters.appendChild(label);
    });
  },
  
  getFilteredArticles: function() {
    let filtered = appState.week7.articles;
    
    // Search filter
    if (appState.week7.filters.searchQuery) {
      const query = appState.week7.filters.searchQuery;
      filtered = filtered.filter(article => {
        return (
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.tags.some(tag => tag.includes(query))
        );
      });
    }
    
    // Category filter
    if (appState.week7.filters.categories.size > 0) {
      filtered = filtered.filter(article => 
        appState.week7.filters.categories.has(article.category)
      );
    }
    
    // Difficulty filter
    if (appState.week7.filters.difficulties.size > 0) {
      filtered = filtered.filter(article => 
        appState.week7.filters.difficulties.has(article.difficulty)
      );
    }
    
    return filtered;
  },
  
  render: function() {
    const filtered = this.getFilteredArticles();
    const itemsPerPage = appState.week7.itemsPerPage;
    const visibleCount = appState.week7.currentPage * itemsPerPage;
    const visibleArticles = filtered.slice(0, visibleCount);
    
    // Update search count
    if (this.dom.searchCount) {
      this.dom.searchCount.textContent = `${filtered.length} results found`;
    }
    
    // Render results
    if (this.dom.results) {
      this.dom.results.innerHTML = '';
      
      if (visibleArticles.length === 0) {
        this.dom.results.innerHTML = '<div id="week7-no-results">No articles found matching your filters.</div>';
      } else {
        visibleArticles.forEach(article => {
          const card = document.createElement('article');
          card.className = 'week7-result-card';
          card.setAttribute('role', 'listitem');
          card.tabIndex = 0;
          
          card.innerHTML = `
            <div class="week7-result-card-header">
              <h3>${article.title}</h3>
              <div>
                <span class="week7-result-category">${article.category}</span>
                <span class="week7-result-difficulty ${article.difficulty.toLowerCase()}">${article.difficulty}</span>
              </div>
            </div>
            <p class="week7-result-excerpt">${article.excerpt}</p>
            <div class="week7-result-tags">
              ${article.tags.map(tag => `<span class="week7-result-tag">${tag}</span>`).join('')}
            </div>
            <div class="week7-result-footer">
              <span>${article.readTime} min read</span>
            </div>
          `;
          
          this.dom.results.appendChild(card);
        });
      }
    }
    
    // Load more button
    const loadMoreBtn = document.getElementById('week7-load-more');
    if (loadMoreBtn) {
      if (visibleCount < filtered.length) {
        loadMoreBtn.style.display = 'inline-block';
        loadMoreBtn.onclick = () => {
          appState.week7.currentPage += 1;
          this.render();
        };
      } else {
        loadMoreBtn.style.display = 'none';
      }
    }
  },
  
  updateStats: function() {
    const articles = appState.week7.articles;
    const categories = arrayUtils.unique(articles, 'category').length;
    const beginner = articles.filter(a => a.difficulty === 'Beginner').length;
    const intermediate = articles.filter(a => a.difficulty === 'Intermediate').length;
    const advanced = articles.filter(a => a.difficulty === 'Advanced').length;
    
    if (this.dom.stats.totalArticles) this.dom.stats.totalArticles.textContent = articles.length;
    if (this.dom.stats.totalCategories) this.dom.stats.totalCategories.textContent = categories;
    if (this.dom.stats.totalBeginner) this.dom.stats.totalBeginner.textContent = beginner;
    if (this.dom.stats.totalIntermediate) this.dom.stats.totalIntermediate.textContent = intermediate;
    if (this.dom.stats.totalAdvanced) this.dom.stats.totalAdvanced.textContent = advanced;
  }
};

// Export for use in router
window.Week7 = Week7;
