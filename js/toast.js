(function () {
  window.addEventListener('pageshow', () => window.scrollTo(0, 0));
  const styles = {
    success: { bg: 'rgba(46,204,113,0.95)', icon: 'check_circle', border: '#2ecc71' },
    error: { bg: 'rgba(231,76,60,0.95)', icon: 'error', border: '#e74c3c' },
    info: { bg: 'rgba(6,193,219,0.95)', icon: 'info', border: '#06c1db' },
    warning: { bg: 'rgba(241,196,15,0.95)', icon: 'warning', border: '#f1c40f' },
    like: { bg: 'rgba(255,0,157,0.95)', icon: 'favorite', border: '#ff009d' },
  };

  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;top:80px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px;pointer-events:none';
    document.body.appendChild(container);
  }

  const scrollBtn = document.createElement('button');
  scrollBtn.id = 'scrollTopBtn';
  scrollBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:20px">arrow_upward</span>';
  scrollBtn.style.cssText = 'position:fixed;bottom:80px;right:20px;z-index:9998;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,0.06);background:rgba(18,18,18,0.9);backdrop-filter:blur(12px);color:rgba(255,255,255,0.4);cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transform:translateY(20px);transition:all 0.3s ease;box-shadow:0 4px 20px rgba(0,0,0,0.3)';
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    scrollBtn.style.opacity = show ? '1' : '0';
    scrollBtn.style.pointerEvents = show ? 'auto' : 'none';
    scrollBtn.style.transform = show ? 'translateY(0)' : 'translateY(20px)';
  });
  scrollBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  window.getLikedAlbums = function () {
    try { return JSON.parse(localStorage.getItem('likedAlbums')) || []; } catch { return []; }
  };
  window.saveLikedAlbums = function (albums) {
    localStorage.setItem('likedAlbums', JSON.stringify(albums));
  };
  window.updatePlaylistBadge = function () {
    const badge = document.getElementById('playlistBadge');
    if (!badge) return;
    const count = window.getLikedAlbums().length;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  };

  window.showToast = function (message, type, duration) {
    type = type || 'info';
    duration = duration || 3000;
    const cfg = styles[type] || styles.info;
    const toast = document.createElement('div');
    toast.style.cssText = 'display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px;color:#fff;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.3),0 0 0 1px rgba(255,255,255,0.05);transform:translateX(120%);opacity:0;transition:all 0.4s cubic-bezier(0.34,1.56,0.64,1);pointer-events:auto;max-width:380px;backdrop-filter:blur(12px)';
    toast.style.background = cfg.bg;
    toast.style.borderLeft = '4px solid ' + cfg.border;
    toast.innerHTML = '<span class="material-symbols-outlined" style="font-size:20px;flex-shrink:0">' + cfg.icon + '</span><span style="flex:1">' + message + '</span>';
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateX(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 400);
    }, duration);
  };
})();
