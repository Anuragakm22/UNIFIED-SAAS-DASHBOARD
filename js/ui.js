/* ================================================================
   UI.JS - Shared UI Components and Helpers
   ================================================================ */

const UIManager = {
  // Toast notification
  showToast: function(message, type = 'info', duration = 3000) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  },
  
  showSuccessToast: function(message) {
    this.showToast(message, 'success', 3000);
  },
  
  showErrorToast: function(message) {
    this.showToast(message, 'error', 4000);
  },
  
  showWarningToast: function(message) {
    this.showToast(message, 'warning', 3500);
  },
  
  showInfoToast: function(message) {
    this.showToast(message, 'info', 3000);
  },
  
  // Modal/Dialog
  showConfirm: function(message, onConfirm, onCancel) {
    const result = confirm(message);
    if (result) {
      if (typeof onConfirm === 'function') {
        try {
          onConfirm();
        } catch (err) {
          console.error('Confirmation action failed:', err);
        }
      }
    } else {
      if (typeof onCancel === 'function') {
        try {
          onCancel();
        } catch (err) {
          console.error('Cancel action failed:', err);
        }
      }
    }
    return result;
  },
  
  // Loading state
  setLoading: function(elementId, isLoading = true) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    if (isLoading) {
      el.disabled = true;
      el.setAttribute('data-loading', 'true');
      el.style.opacity = '0.6';
      el.style.cursor = 'wait';
    } else {
      el.disabled = false;
      el.removeAttribute('data-loading');
      el.style.opacity = '1';
      el.style.cursor = 'pointer';
    }
  },
  
  // Form error display
  setFieldError: function(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    
    if (field) {
      field.classList.add('error-border');
      field.classList.remove('success-border');
      field.setAttribute('aria-invalid', 'true');
    }
    
    if (errorEl) {
      errorEl.textContent = errorMessage;
    }
  },
  
  setFieldSuccess: function(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    
    if (field) {
      field.classList.remove('error-border');
      field.classList.add('success-border');
      field.setAttribute('aria-invalid', 'false');
    }
    
    if (errorEl) {
      errorEl.textContent = '';
    }
  },
  
  clearFieldState: function(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    
    if (field) {
      field.classList.remove('error-border', 'success-border');
      field.setAttribute('aria-invalid', 'false');
    }
    
    if (errorEl) {
      errorEl.textContent = '';
    }
  },
  
  // Clear all form errors
  clearFormErrors: function(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      this.clearFieldState(input.id);
    });
  },
  
  // Update breadcrumb
  updateBreadcrumb: function(label) {
    const breadcrumb = document.getElementById('breadcrumb-current');
    if (breadcrumb) {
      breadcrumb.textContent = label || '';
    }
  },
  
  // Update page title
  updatePageTitle: function(title) {
    document.title = title + ' - Unified SaaS Dashboard';
  },
  
  // Highlight active nav item
  setActiveNavItem: function(moduleName) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    
    const activeItem = document.querySelector(`[data-module="${moduleName}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
    }
  },
  
  // Scroll to top
  scrollToTop: function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  
  // Show/hide module
  showModule: function(moduleName) {
    document.querySelectorAll('.module').forEach(module => {
      module.classList.remove('active');
    });
    
    const module = document.getElementById(moduleName);
    if (module) {
      module.classList.add('active');
      this.scrollToTop();
    }
  },
  
  // Close sidebar on mobile (if open)
  closeSidebarOnMobile: function() {
    if (window.innerWidth <= 767) {
      const sidebar = document.querySelector('.sidebar');
      if (sidebar) {
        sidebar.classList.remove('open');
      }
    }
  },
  
  // Toggle sidebar on mobile
  toggleSidebar: function() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.classList.toggle('open');
    }
  }
};

// Initialize UI event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Sidebar toggle button
  const sidebarToggle = document.getElementById('sidebarToggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      UIManager.toggleSidebar();
    });
  }
  
  // Close sidebar when clicking on nav items (mobile)
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth <= 767) {
        UIManager.closeSidebarOnMobile();
      }
    });
  });
  
  // Close sidebar when clicking outside (mobile)
  document.addEventListener('click', (e) => {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.getElementById('sidebarToggle');
    
    if (sidebar && toggle && window.innerWidth <= 767) {
      if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });
  
  // Quick navigation cards on dashboard
  const navCards = document.querySelectorAll('.week1-nav-card');
  navCards.forEach(card => {
    card.addEventListener('click', () => {
      const module = card.getAttribute('data-module');
      if (module) {
        Router.navigateTo(module);
      }
    });
    
    // Keyboard support (Enter/Space)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const module = card.getAttribute('data-module');
        if (module) {
          Router.navigateTo(module);
        }
      }
    });
  });
  
  // Breadcrumb home link
  const breadcrumbHome = document.getElementById('breadcrumb-home');
  if (breadcrumbHome) {
    breadcrumbHome.addEventListener('click', (e) => {
      e.preventDefault();
      Router.navigateTo('dashboard-home');
    });
  }
});
