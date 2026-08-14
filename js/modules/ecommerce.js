/* ================================================================
   E-COMMERCE MODULE - Week 4 Integration (Product Catalog & Cart)
   ================================================================ */

const Week4 = {
  // DOM Elements
  dom: {
    catalog: null,
    cartItems: null,
    cartTotal: null,
    cartSummary: null,
    emptyCart: null,
    clearCartBtn: null
  },
  
  initialized: false,
  
  init: function() {
    this.cacheDom();
    this.renderCatalog();
    this.renderCart();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
  },
  
  cacheDom: function() {
    this.dom.catalog = document.getElementById('week4-catalog');
    this.dom.cartItems = document.getElementById('week4-cartItems');
    this.dom.cartTotal = document.getElementById('week4-cartTotal');
    this.dom.cartSummary = document.getElementById('week4-cartSummary');
    this.dom.emptyCart = document.getElementById('week4-emptyCart');
    this.dom.clearCartBtn = document.getElementById('week4-clearCart');
  },
  
  setupEventListeners: function() {
    if (this.dom.clearCartBtn) {
      this.dom.clearCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.clearCart();
      });
    }
  },
  
  renderCatalog: function() {
    if (!this.dom.catalog) return;
    
    this.dom.catalog.innerHTML = '';
    
    appState.week4.products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'week4-product';
      
      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.name;
      card.appendChild(img);
      
      const info = document.createElement('div');
      info.className = 'week4-product-info';
      
      const title = document.createElement('h3');
      title.textContent = product.name;
      info.appendChild(title);
      
      const desc = document.createElement('p');
      desc.textContent = product.description;
      info.appendChild(desc);
      
      const category = document.createElement('span');
      category.className = 'week4-category';
      category.textContent = product.category;
      info.appendChild(category);
      
      const price = document.createElement('div');
      price.className = 'week4-price';
      price.textContent = `$${product.price.toFixed(2)}`;
      info.appendChild(price);
      
      const btn = document.createElement('button');
      btn.className = 'btn btn-primary';
      btn.textContent = 'Add to Cart';
      btn.addEventListener('click', () => {
        this.addToCart(product);
      });
      info.appendChild(btn);
      
      card.appendChild(info);
      this.dom.catalog.appendChild(card);
    });
  },
  
  addToCart: function(product) {
    let cartItem = arrayUtils.findBy(appState.week4.cart, 'id', product.id);
    
    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      cartItem = {
        ...product,
        quantity: 1
      };
      appState.week4.cart.push(cartItem);
    }
    
    saveWeek4Cart();
    this.renderCart();
    DashboardHome.updateStats();
    UIManager.showSuccessToast(`${product.name} added to cart!`);
  },
  
  removeFromCart: function(productId) {
    appState.week4.cart = arrayUtils.removeBy(appState.week4.cart, 'id', productId);
    saveWeek4Cart();
    this.renderCart();
    DashboardHome.updateStats();
    UIManager.showSuccessToast('Item removed from cart');
  },
  
  updateQuantity: function(productId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    const cartItem = arrayUtils.findBy(appState.week4.cart, 'id', productId);
    if (cartItem) {
      cartItem.quantity = quantity;
      saveWeek4Cart();
      this.renderCart();
      DashboardHome.updateStats();
    }
  },
  
  renderCart: function() {
    if (!this.dom.cartItems) return;
    
    this.dom.cartItems.innerHTML = '';
    
    if (appState.week4.cart.length === 0) {
      if (this.dom.emptyCart) this.dom.emptyCart.style.display = 'block';
      if (this.dom.cartSummary) this.dom.cartSummary.textContent = 'Items: 0, Subtotal: $0';
      if (this.dom.cartTotal) this.dom.cartTotal.textContent = '0';
      return;
    }
    
    if (this.dom.emptyCart) this.dom.emptyCart.style.display = 'none';
    
    let subtotal = 0;
    let totalItems = 0;
    
    appState.week4.cart.forEach(item => {
      const li = document.createElement('li');
      li.className = 'week4-cart-item';
      
      const info = document.createElement('div');
      info.className = 'week4-cart-item-info';
      
      const name = document.createElement('div');
      name.className = 'week4-cart-item-name';
      name.textContent = item.name;
      info.appendChild(name);
      
      const price = document.createElement('div');
      price.className = 'week4-cart-item-price';
      price.textContent = `$${item.price.toFixed(2)} each`;
      info.appendChild(price);
      
      li.appendChild(info);
      
      const qty = document.createElement('div');
      qty.className = 'week4-cart-item-quantity';
      
      const decreaseBtn = document.createElement('button');
      decreaseBtn.textContent = '−';
      decreaseBtn.addEventListener('click', () => {
        this.updateQuantity(item.id, item.quantity - 1);
      });
      qty.appendChild(decreaseBtn);
      
      const qtyText = document.createElement('span');
      qtyText.textContent = item.quantity;
      qty.appendChild(qtyText);
      
      const increaseBtn = document.createElement('button');
      increaseBtn.textContent = '+';
      increaseBtn.addEventListener('click', () => {
        this.updateQuantity(item.id, item.quantity + 1);
      });
      qty.appendChild(increaseBtn);
      
      li.appendChild(qty);
      
      const removeBtn = document.createElement('button');
      removeBtn.className = 'week4-cart-item-remove';
      removeBtn.textContent = '✕';
      removeBtn.addEventListener('click', () => {
        this.removeFromCart(item.id);
      });
      li.appendChild(removeBtn);
      
      this.dom.cartItems.appendChild(li);
      
      subtotal += item.price * item.quantity;
      totalItems += item.quantity;
    });
    
    const total = subtotal;
    
    if (this.dom.cartSummary) {
      this.dom.cartSummary.textContent = `Items: ${totalItems}, Subtotal: $${subtotal.toFixed(2)}`;
    }
    
    if (this.dom.cartTotal) {
      this.dom.cartTotal.textContent = total.toFixed(2);
    }
  },
  
  clearCart: function() {
    if (!appState.week4.cart || appState.week4.cart.length === 0) {
      UIManager.showInfoToast('Your cart is already empty.');
      return;
    }
    
    UIManager.showConfirm(
      'Are you sure you want to clear your entire cart?',
      () => {
        appState.week4.cart = [];
        saveWeek4Cart();
        this.renderCart();
        DashboardHome.updateStats();
        if (window.Week6 && typeof window.Week6.renderOrderSummary === 'function') {
          window.Week6.renderOrderSummary();
        }
        UIManager.showSuccessToast('Cart cleared!');
      }
    );
  }
};

// Export for use in router
window.Week4 = Week4;
