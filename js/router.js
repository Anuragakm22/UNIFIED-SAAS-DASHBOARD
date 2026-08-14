/* ================================================================
   ROUTER.JS - Module Navigation and Routing
   ================================================================ */

const Router = {
  // Define available modules
  modules: [
    'dashboard-home',
    'user-management',
    'task-management',
    'ecommerce',
    'weather',
    'checkout',
    'knowledge-hub'
  ],
  
  // Module metadata
  metadata: {
    'dashboard-home': {
      name: 'Dashboard',
      breadcrumb: 'Dashboard',
      icon: '📊'
    },
    'user-management': {
      name: 'User Management',
      breadcrumb: 'User Management',
      icon: '👥'
    },
    'task-management': {
      name: 'Task Management',
      breadcrumb: 'Task Board',
      icon: '📋'
    },
    'ecommerce': {
      name: 'E-commerce',
      breadcrumb: 'E-commerce & Cart',
      icon: '🛒'
    },
    'weather': {
      name: 'Weather',
      breadcrumb: 'Weather Analytics',
      icon: '🌤️'
    },
    'checkout': {
      name: 'Checkout',
      breadcrumb: 'Secure Checkout',
      icon: '💳'
    },
    'knowledge-hub': {
      name: 'Knowledge Hub',
      breadcrumb: 'Knowledge Base',
      icon: '📚'
    }
  },
  
  // Navigate to module
  navigateTo: function(moduleName) {
    // Validate module exists
    if (!this.modules.includes(moduleName)) {
      UIManager.showErrorToast('Module not found');
      return;
    }
    
    // Update app state
    appState.setCurrentModule(moduleName);
    
    // Update UI
    const meta = this.metadata[moduleName];
    if (meta) {
      UIManager.updateBreadcrumb(meta.breadcrumb);
      UIManager.updatePageTitle(meta.name);
    }
    
    // Show module
    UIManager.showModule(moduleName);
    
    // Update active nav item
    UIManager.setActiveNavItem(moduleName);
    
    // Update URL hash (for back button support) without re-triggering handleHashChange
    if (window.location.hash !== '#' + moduleName) {
      window.location.hash = '#' + moduleName;
    }
    
    // Call module initialization if it has one
    this.initializeModule(moduleName);
  },
  
  // Initialize module (call setup functions if they exist)
  initializeModule: function(moduleName) {
    switch(moduleName) {
      case 'dashboard-home':
        if (window.DashboardHome && window.DashboardHome.init) {
          window.DashboardHome.init();
        }
        break;
      case 'user-management':
        if (window.Week2 && window.Week2.init) {
          window.Week2.init();
        }
        break;
      case 'task-management':
        if (window.Week3 && window.Week3.init) {
          window.Week3.init();
        }
        break;
      case 'ecommerce':
        if (window.Week4 && window.Week4.init) {
          window.Week4.init();
        }
        break;
      case 'weather':
        if (window.Week5 && window.Week5.init) {
          window.Week5.init();
        }
        break;
      case 'checkout':
        if (window.Week6 && window.Week6.init) {
          window.Week6.init();
        }
        break;
      case 'knowledge-hub':
        if (window.Week7 && window.Week7.init) {
          window.Week7.init();
        }
        break;
    }
  },
  
  // Handle hash-based navigation (back button)
  handleHashChange: function() {
    const hash = window.location.hash.substring(1);
    const targetModule = (hash && this.modules.includes(hash)) ? hash : 'dashboard-home';
    if (appState.currentModule !== targetModule) {
      this.navigateTo(targetModule);
    }
  },
  
  // Initialize router
  init: function() {
    // Handle hash changes (back button, direct URL)
    window.addEventListener('hashchange', () => {
      this.handleHashChange();
    });
    
    // Handle initial page load
    const hash = window.location.hash.substring(1);
    if (hash && this.modules.includes(hash)) {
      this.navigateTo(hash);
    } else {
      this.navigateTo('dashboard-home');
    }
    
    // Set up sidebar navigation
    this.setupNavigation();
  },
  
  // Setup sidebar navigation click handlers
  setupNavigation: function() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const moduleName = item.getAttribute('data-module');
        if (moduleName) {
          this.navigateTo(moduleName);
        }
      });
    });
  }
};

// Initialize router when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Router.init();
});
