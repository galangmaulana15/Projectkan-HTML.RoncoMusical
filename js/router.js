window.Router = {
  partials: {
    '/index.html': '/html/partial-index.html',
    '/': '/html/partial-index.html',
    '/html/album.html': '/html/partial-album.html',
    '/html/playlist.html': '/html/partial-playlist.html',
    '/html/about.html': '/html/partial-about.html',
  },
  fullPages: ['/html/login.html', '/html/register.html'],

  init() {
    if (document.getElementById('app')) {
      document.getElementById('app').id = 'app';
    } else {
      const main = document.querySelector('main');
      if (main) main.id = 'app';
    }
    // Initial page is already rendered by DOMContentLoaded handlers;
    // pageInit is only called on subsequent SPA navigations.

    document.addEventListener('click', e => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (link.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (this.fullPages.some(p => url.pathname === p)) return;
        if (url.pathname === window.location.pathname) return;
        e.preventDefault();
        this.navigate(url.pathname);
      } catch { }
    });

    window.addEventListener('popstate', () => {
      this.load(window.location.pathname, false);
    });
  },

  initCurrentPage() {
    const path = window.location.pathname;
    window._pagePath = path;
    if (window.pageInit && window.pageInit[path]) window.pageInit[path]();
    else if (window.pageInit && path === '/' && window.pageInit['/index.html']) window.pageInit['/index.html']();
  },

  navigate(path) {
    history.pushState(null, '', path);
    this.load(path, true);
  },

  load(path, isPush) {
    const transition = document.getElementById('pageTransition');
    if (transition) { transition.style.pointerEvents = 'auto'; transition.style.transform = 'translateY(0)'; }

    const partial = this.partials[path] || this.partials['/html/album.html'];

    fetch(partial)
      .then(r => r.ok ? r.text() : Promise.reject('Not found'))
      .then(html => {
        document.getElementById('app').innerHTML = html;
        document.querySelectorAll('.nav-links a').forEach(a => {
          const ap = a.getAttribute('href');
          a.classList.toggle('active', ap === path || (path === '/' && ap === '/index.html'));
        });

        window._pagePath = path;
        if (window.pageInit && window.pageInit[path]) window.pageInit[path]();
        else if (window.pageInit && path === '/' && window.pageInit['/index.html']) window.pageInit['/index.html']();

        if (window.updatePlaylistBadge) window.updatePlaylistBadge();
        if (window.applyLang) {
          const saved = localStorage.getItem('roncoLang');
          if (saved === 'en') window.applyLang('en');
        }
        if (window.updateNavbarAvatar) window.updateNavbarAvatar();

        window.scrollTo(0, 0);

        setTimeout(() => {
          if (transition) { transition.style.transform = 'translateY(100%)'; transition.style.pointerEvents = 'none'; }
        }, 350);
      })
      .catch(() => {
        if (transition) { transition.style.transform = 'translateY(100%)'; transition.style.pointerEvents = 'none'; }
      });
  }
};

document.addEventListener('DOMContentLoaded', () => Router.init());
