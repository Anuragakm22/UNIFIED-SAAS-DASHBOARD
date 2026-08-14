/* ================================================================
   APP.JS - Main Application Entry Point
   ================================================================ */

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  // App is ready - modules will handle themselves via Router
});

// Handle global errors (prevent breaking the app)
window.addEventListener('error', (event) => {
  // In production, you might want to log these to a service
  // For now, just prevent the app from completely breaking
  console.error('Global error:', event.error);
});

// Handle promise rejections
window.addEventListener('unhandledrejection', (event) => {
  // In production, you might want to log these to a service
  console.error('Unhandled promise rejection:', event.reason);
});
