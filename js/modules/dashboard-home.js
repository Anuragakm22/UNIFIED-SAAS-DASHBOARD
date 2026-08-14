/* ================================================================
   DASHBOARD HOME MODULE - Week 1 Integration
   ================================================================ */

const DashboardHome = {
  init: function() {
    this.updateStats();
  },
  
  updateStats: function() {
    const stats = appState.getStats();
    
    const totalUsersEl = document.getElementById('dashboard-total-users');
    const pendingTasksEl = document.getElementById('dashboard-pending-tasks');
    const cartItemsEl = document.getElementById('dashboard-cart-items');
    
    if (totalUsersEl) totalUsersEl.textContent = stats.totalUsers;
    if (pendingTasksEl) pendingTasksEl.textContent = stats.pendingTasks;
    if (cartItemsEl) cartItemsEl.textContent = stats.cartItems;
  }
};

// Export for use in router
window.DashboardHome = DashboardHome;
