// ─── Toast Notifications ──────────────────────────────────────────────────────
const Toast = (() => {
  const show = (message, type = 'info', duration = 3000) => {
    const container = document.getElementById('toastContainer');
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hiding');
      toast.addEventListener('animationend', () => toast.remove());
    }, duration);
  };

  return {
    success: (msg) => show(msg, 'success'),
    error: (msg) => show(msg, 'error', 4000),
    info: (msg) => show(msg, 'info'),
  };
})();
