/* ================================================================
   STATE.JS - Unified State Management
   ================================================================ */

const appState = {
  // Current module tracking
  currentModule: 'dashboard-home',
  
  // Week 2: User Management
  week2: {
    users: []
  },
  
  // Week 3: Task Management
  week3: {
    tasks: []
  },
  
  // Week 4: E-commerce (localStorage synced)
  week4: {
    products: [
      {
        id: 1,
        name: "Laptop",
        price: 800,
        description: "Powerful 15-inch laptop with 16GB RAM",
        category: "Electronics",
        image: "assets/images/laptop.jpg"
      },
      {
        id: 2,
        name: "Headphones",
        price: 120,
        description: "Noise-cancelling over-ear headphones",
        category: "Audio",
        image: "assets/images/headphones.jpg"
      },
      {
        id: 3,
        name: "Smartphone",
        price: 600,
        description: "Latest 6.5-inch smartphone with 5G",
        category: "Electronics",
        image: "assets/images/smartphone.jpg"
      },
      {
        id: 4,
        name: "Keyboard",
        price: 40,
        description: "Mechanical keyboard with RGB lighting",
        category: "Accessories",
        image: "assets/images/keyboard.jpg"
      }
    ],
    cart: []
  },
  
  // Week 5: Weather
  week5: {
    lastCity: '',
    weatherData: null
  },
  
  // Week 7: Knowledge Hub
  week7: {
    articles: [],
    currentPage: 1,
    itemsPerPage: 9,
    filters: {
      categories: new Set(),
      difficulties: new Set(),
      searchQuery: ''
    }
  },
  
  // Helper methods
  getStats: function() {
    return {
      totalUsers: this.week2.users.length,
      pendingTasks: this.week3.tasks.filter(t => t.status === 'pending').length,
      cartItems: this.week4.cart.length
    };
  },
  
  setCurrentModule: function(moduleName) {
    this.currentModule = moduleName;
  }
};

// Load Week 4 cart from localStorage on page load
function loadWeek4Cart() {
  const savedCart = localStorage.getItem('week4-cart');
  if (savedCart) {
    try {
      appState.week4.cart = JSON.parse(savedCart);
    } catch (e) {
      console.warn('Failed to load cart from localStorage');
      appState.week4.cart = [];
    }
  }
}

// Save Week 4 cart to localStorage
function saveWeek4Cart() {
  localStorage.setItem('week4-cart', JSON.stringify(appState.week4.cart));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadWeek4Cart();
});
