/* ================================================================
   UTILS.JS - Shared Utility Functions
   ================================================================ */

// Form Validation Utilities (Week 6 patterns)
const validators = {
  name: (value) => {
    const regex = /^[A-Za-z]{2,}(?:\s+[A-Za-z]{2,})+$/;
    return regex.test(value.trim());
  },
  
  email: (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value.trim());
  },
  
  phone: (value) => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(value.trim());
  },
  
  address: (value) => {
    const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9\s,./#'&()-]{10,}$/;
    return regex.test(value.trim());
  },
  
  city: (value) => {
    const regex = /^[A-Za-z]{2,}(?:\s+[A-Za-z]{2,})*$/;
    return regex.test(value.trim());
  },
  
  state: (value) => {
    const regex = /^[A-Za-z]{2,}(?:\s+[A-Za-z]{2,})*$/;
    return regex.test(value.trim());
  },
  
  pincode: (value) => {
    const regex = /^\d{6}$/;
    return regex.test(value.trim());
  },
  
  cardNumber: (value) => {
    return luhnCheck(value.replace(/\s/g, ''));
  },
  
  cvv: (value) => {
    const regex = /^\d{3}$/;
    return regex.test(value.trim());
  },
  
  expiry: (value) => {
    const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    return regex.test(value.trim());
  },
  
  password: (value) => {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return regex.test(value);
  }
};

// Luhn Algorithm for card validation
function luhnCheck(num) {
  let sum = 0;
  let shouldDouble = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let digit = parseInt(num.charAt(i));
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

// Date Utilities
const dateUtils = {
  formatDate: (date) => {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },
  
  formatTime: (date) => {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  },
  
  getToday: () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
};

// DOM Utilities
const domUtils = {
  // Show/Hide elements
  show: (el) => {
    if (el) el.classList.remove('hidden');
  },
  
  hide: (el) => {
    if (el) el.classList.add('hidden');
  },
  
  toggle: (el) => {
    if (el) el.classList.toggle('hidden');
  },
  
  // Add/Remove classes
  addClass: (el, className) => {
    if (el) el.classList.add(className);
  },
  
  removeClass: (el, className) => {
    if (el) el.classList.remove(className);
  },
  
  // Query helpers
  byId: (id) => document.getElementById(id),
  
  byClass: (className) => document.querySelectorAll('.' + className),
  
  bySelector: (selector) => document.querySelectorAll(selector),
  
  // Element creation
  createElement: (tag, className, innerHTML = '') => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  },
  
  // Clear children
  clear: (el) => {
    if (el) el.innerHTML = '';
  }
};

// String Utilities
const stringUtils = {
  capitalize: (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },
  
  truncate: (str, length = 100) => {
    return str.length > length ? str.substring(0, length) + '...' : str;
  },
  
  slugify: (str) => {
    return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  },
  
  debounce: (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
};

// Array Utilities
const arrayUtils = {
  // Find item by property
  findBy: (arr, prop, value) => {
    return arr.find(item => item[prop] === value);
  },
  
  // Filter out item
  removeBy: (arr, prop, value) => {
    return arr.filter(item => item[prop] !== value);
  },
  
  // Update item
  updateBy: (arr, prop, value, updates) => {
    return arr.map(item =>
      item[prop] === value ? { ...item, ...updates } : item
    );
  },
  
  // Group by property
  groupBy: (arr, prop) => {
    return arr.reduce((acc, item) => {
      const key = item[prop];
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  },
  
  // Get unique values
  unique: (arr, prop) => {
    return [...new Set(arr.map(item => item[prop]))];
  }
};

// Number Utilities
const numberUtils = {
  formatCurrency: (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  },
  
  formatNumber: (num) => {
    return num.toLocaleString('en-US');
  },
  
  clamp: (value, min, max) => {
    return Math.max(min, Math.min(max, value));
  }
};

// Color Utilities (for dynamic styling)
const colorUtils = {
  getStatusColor: (status) => {
    const colors = {
      pending: '#fbbf24',
      accepted: '#34d399',
      rejected: '#f87171',
      active: '#60a5fa',
      inactive: '#d1d5db'
    };
    return colors[status] || '#6b7280';
  },
  
  getPriorityColor: (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    };
    return colors[priority.toLowerCase()] || '#6b7280';
  }
};
