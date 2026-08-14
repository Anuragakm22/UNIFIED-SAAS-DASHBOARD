/* ================================================================
   CHECKOUT MODULE - Week 6 Integration (Form Validation)
   ================================================================ */

const Week6 = {
  dom: {
    form: null,
    orderItems: null
  },
  
  initialized: false,
  
  init: function() {
    this.cacheDom();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
    this.renderOrderSummary();
  },
  
  cacheDom: function() {
    this.dom.form = document.getElementById('week6-checkout-form');
    this.dom.orderItems = document.getElementById('week6-order-items');
  },
  
  renderOrderSummary: function() {
    if (!this.dom.orderItems) return;
    
    const cart = appState.week4.cart || [];
    this.dom.orderItems.innerHTML = '';
    
    if (cart.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.style.justifyContent = 'center';
      emptyLi.style.padding = 'var(--spacing-lg)';
      emptyLi.style.color = 'var(--gray-500)';
      emptyLi.innerHTML = '🛒 Your cart is empty. <a href="#ecommerce" style="color: var(--primary); text-decoration: underline; margin-left: 0.5rem;">Browse Products</a>';
      
      const totalLi = document.createElement('li');
      totalLi.className = 'week6-total';
      totalLi.innerHTML = 'Grand Total <span>$0.00</span>';
      
      this.dom.orderItems.appendChild(emptyLi);
      this.dom.orderItems.appendChild(totalLi);
      return;
    }
    
    let subtotal = 0;
    
    cart.forEach(item => {
      const li = document.createElement('li');
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      
      li.innerHTML = `${item.name} × ${item.quantity} <span>$${itemTotal.toFixed(2)}</span>`;
      this.dom.orderItems.appendChild(li);
    });
    
    // Subtotal row
    const subtotalLi = document.createElement('li');
    subtotalLi.innerHTML = `Subtotal <span>$${subtotal.toFixed(2)}</span>`;
    this.dom.orderItems.appendChild(subtotalLi);
    
    // Delivery row
    const delivery = 15.00;
    const deliveryLi = document.createElement('li');
    deliveryLi.innerHTML = `Delivery <span>$${delivery.toFixed(2)}</span>`;
    this.dom.orderItems.appendChild(deliveryLi);
    
    // GST / Tax (10%)
    const tax = subtotal * 0.10;
    const taxLi = document.createElement('li');
    taxLi.innerHTML = `GST / Tax (10%) <span>$${tax.toFixed(2)}</span>`;
    this.dom.orderItems.appendChild(taxLi);
    
    // Grand Total row
    const grandTotal = subtotal + delivery + tax;
    const totalLi = document.createElement('li');
    totalLi.className = 'week6-total';
    totalLi.innerHTML = `Grand Total <span>$${grandTotal.toFixed(2)}</span>`;
    this.dom.orderItems.appendChild(totalLi);
  },
  
  setupEventListeners: function() {
    if (!this.dom.form) return;
    
    // Get all input fields
    const fields = this.dom.form.querySelectorAll('input, select');
    
    // Add real-time validation
    fields.forEach(field => {
      field.addEventListener('blur', () => {
        this.validateField(field);
      });
      
      field.addEventListener('input', () => {
        if (field.classList.contains('error-border')) {
          this.validateField(field);
        }
      });
    });
    
    // Form submission
    this.dom.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.submitForm();
    });
  },
  
  validateField: function(field) {
    const fieldId = field.id;
    const value = field.value.trim();
    let isValid = false;
    let errorMessage = '';
    
    // Map field validations
    if (fieldId === 'week6-fullname') {
      isValid = validators.name(value);
      errorMessage = 'Enter your full name (e.g., John Smith)';
    } else if (fieldId === 'week6-email') {
      isValid = validators.email(value);
      errorMessage = 'Enter a valid email address';
    } else if (fieldId === 'week6-phone') {
      isValid = validators.phone(value);
      errorMessage = 'Enter a valid 10-digit phone number';
    } else if (fieldId === 'week6-address') {
      isValid = validators.address(value);
      errorMessage = 'Enter a valid address (min 10 characters with letters and numbers)';
    } else if (fieldId === 'week6-city') {
      isValid = validators.city(value);
      errorMessage = 'Enter a valid city name';
    } else if (fieldId === 'week6-state') {
      isValid = validators.state(value);
      errorMessage = 'Enter a valid state name';
    } else if (fieldId === 'week6-pincode') {
      isValid = validators.pincode(value);
      errorMessage = 'Enter a valid 6-digit PIN code';
    } else if (fieldId === 'week6-cardholder') {
      isValid = validators.name(value);
      errorMessage = 'Enter the full card holder name';
    } else if (fieldId === 'week6-cardnumber') {
      const cardNum = value.replace(/\s/g, '');
      isValid = validators.cardNumber(cardNum) && cardNum.length >= 13 && cardNum.length <= 19;
      errorMessage = 'Enter a valid card number';
    } else if (fieldId === 'week6-cvv') {
      isValid = validators.cvv(value);
      errorMessage = 'Enter a valid 3-digit CVV';
    } else if (fieldId === 'week6-expiry') {
      isValid = validators.expiry(value);
      errorMessage = 'Enter expiry in MM/YY format';
    } else if (fieldId === 'week6-password') {
      isValid = validators.password(value);
      errorMessage = 'Password must be at least 8 characters with uppercase, lowercase, and numbers';
    } else if (fieldId === 'week6-confirmpassword') {
      const password = this.dom.form.querySelector('#week6-password').value;
      isValid = value === password && validators.password(value);
      errorMessage = 'Passwords do not match';
    }
    
    if (isValid) {
      UIManager.setFieldSuccess(fieldId);
    } else {
      UIManager.setFieldError(fieldId, errorMessage);
    }
    
    return isValid;
  },
  
  validateForm: function() {
    const fields = this.dom.form.querySelectorAll('input, select');
    let isValid = true;
    
    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    
    return isValid;
  },
  
  submitForm: function() {
    if (appState.week4.cart.length === 0) {
      UIManager.showErrorToast('Your cart is empty! Please add products from E-commerce before checkout.');
      return;
    }

    if (!this.validateForm()) {
      UIManager.showErrorToast('Please fix all errors before submitting');
      return;
    }
    
    // Show success message
    UIManager.showSuccessToast('✓ Order placed successfully! Thank you for your purchase.');
    
    // Clear cart on successful checkout
    appState.week4.cart = [];
    saveWeek4Cart();
    if (window.Week4 && window.Week4.renderCart) {
      window.Week4.renderCart();
    }
    if (window.DashboardHome && window.DashboardHome.updateStats) {
      DashboardHome.updateStats();
    }
    this.renderOrderSummary();
    
    // Reset form
    this.dom.form.reset();
    UIManager.clearFormErrors('week6-checkout-form');
  }
};

// Export for use in router
window.Week6 = Week6;
