/* ================================================================
   USER MANAGEMENT MODULE - Week 2 Integration
   ================================================================ */

const Week2 = {
  // DOM Elements
  dom: {
    form: null,
    tbody: null,
    emptyMsg: null,
    counters: {}
  },
  
  init: function() {
    this.cacheDom();
    if (!this.initialized) {
      this.setupEventListeners();
      this.initialized = true;
    }
    this.updateCounters();
  },
  
  cacheDom: function() {
    this.dom.form = document.getElementById('week2-userForm');
    this.dom.tbody = document.getElementById('week2-usersTbody');
    this.dom.emptyMsg = document.getElementById('week2-emptyMessage');
    this.dom.counters = {
      total: document.getElementById('week2-countTotal'),
      accepted: document.getElementById('week2-countAccepted'),
      rejected: document.getElementById('week2-countRejected'),
      pending: document.getElementById('week2-countPending')
    };
  },
  
  setupEventListeners: function() {
    if (this.dom.form) {
      this.dom.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addUser();
      });

      const phoneInput = this.dom.form.querySelector('input[name="phone"]');
      if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
          let val = e.target.value.replace(/\D/g, '');
          if (val.length > 10) {
            val = val.slice(0, 10);
          }
          e.target.value = val;
        });
      }
    }
  },
  
  addUser: function() {
    if (!this.dom.form) return;
    
    // Get form values
    const name = this.dom.form.querySelector('input[name="name"]').value.trim();
    const email = this.dom.form.querySelector('input[name="email"]').value.trim();
    const role = this.dom.form.querySelector('select[name="role"]').value;
    const dept = this.dom.form.querySelector('input[name="department"]').value.trim();
    const phone = this.dom.form.querySelector('input[name="phone"]').value.trim();
    const date = this.dom.form.querySelector('input[name="date"]').value;
    
    // Validation
    if (!name) {
      UIManager.showErrorToast('Name is required.');
      return;
    }
    if (!email || !validators.email(email)) {
      UIManager.showErrorToast('Enter a valid email.');
      return;
    }
    if (!role) {
      UIManager.showErrorToast('Please select a role.');
      return;
    }
    if (!dept) {
      UIManager.showErrorToast('Department is required.');
      return;
    }
    if (!phone || !/^\d{10}$/.test(phone)) {
      UIManager.showErrorToast('Phone number must be exactly 10 digits.');
      return;
    }
    if (!date) {
      UIManager.showErrorToast('Date is required.');
      return;
    }
    
    // Create user object
    const user = {
      id: Date.now(),
      name, email, role, dept, phone, date,
      status: 'pending'
    };
    
    // Add to state
    appState.week2.users.push(user);
    
    // Add to table
    this.renderUserRow(user);
    
    // Reset form
    this.dom.form.reset();
    
    // Update stats
    this.updateCounters();
    DashboardHome.updateStats();
    
    UIManager.showSuccessToast('User added successfully!');
  },
  
  renderUserRow: function(user) {
    if (!this.dom.tbody) return;
    
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>${user.dept}</td>
      <td>${user.phone}</td>
      <td>${user.date}</td>
      <td>
        <span class="week2-status ${user.status.toLowerCase()}">
          ${stringUtils.capitalize(user.status)}
        </span>
      </td>
      <td>
        <div class="week2-row-actions">
          <button type="button" class="btn toggle" data-id="${user.id}">Toggle</button>
          <button type="button" class="btn delete" data-id="${user.id}">Delete</button>
        </div>
      </td>
    `;
    
    // Add event listeners
    const toggleBtn = tr.querySelector('.toggle');
    const deleteBtn = tr.querySelector('.delete');
    
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleStatus(user.id, tr);
      });
    }
    
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.deleteUser(user.id, tr);
      });
    }
    
    this.dom.tbody.appendChild(tr);
    this.dom.emptyMsg.style.display = 'none';
  },
  
  toggleStatus: function(userId, row) {
    const user = arrayUtils.findBy(appState.week2.users, 'id', userId);
    if (!user) return;
    
    // Cycle through statuses: pending -> accepted -> rejected -> pending
    const statusCycle = { pending: 'accepted', accepted: 'rejected', rejected: 'pending' };
    user.status = statusCycle[user.status];
    
    // Update UI
    const statusEl = row.querySelector('.week2-status');
    if (statusEl) {
      statusEl.className = `week2-status ${user.status.toLowerCase()}`;
      statusEl.textContent = stringUtils.capitalize(user.status);
    }
    
    this.updateCounters();
    DashboardHome.updateStats();
  },
  
  deleteUser: function(userId, row) {
    const user = arrayUtils.findBy(appState.week2.users, 'id', userId);
    if (!user) return;
    
    UIManager.showConfirm(
      'Are you sure you want to delete this user?',
      () => {
        // Remove from state
        appState.week2.users = arrayUtils.removeBy(appState.week2.users, 'id', userId);
        
        // Remove from table
        if (row && row.parentNode) {
          row.remove();
        }
        
        // Update counts
        this.updateCounters();
        DashboardHome.updateStats();
        
        // Show empty message if no users
        if (appState.week2.users.length === 0 && this.dom.emptyMsg) {
          this.dom.emptyMsg.style.display = 'block';
        }
        
        UIManager.showSuccessToast('User deleted!');
      }
    );
  },
  
  updateCounters: function() {
    const users = appState.week2.users;
    const total = users.length;
    const accepted = users.filter(u => u.status === 'accepted').length;
    const rejected = users.filter(u => u.status === 'rejected').length;
    const pending = users.filter(u => u.status === 'pending').length;
    
    if (this.dom.counters.total) this.dom.counters.total.textContent = total;
    if (this.dom.counters.accepted) this.dom.counters.accepted.textContent = accepted;
    if (this.dom.counters.rejected) this.dom.counters.rejected.textContent = rejected;
    if (this.dom.counters.pending) this.dom.counters.pending.textContent = pending;
  }
};

// Export for use in router
window.Week2 = Week2;
