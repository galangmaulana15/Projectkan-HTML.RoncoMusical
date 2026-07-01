const FALLBACK_ALBUMS = [
  { id: 1, title: "Love Recalls - EP", artist: "Geisha", image: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/db/63/15/db6315b5-0745-31ec-84a4-d0dd3b4c5f08/24UMGIM63169.rgb.jpg/316x316bf.webp", embed: "https://embed.music.apple.com/id/album/love-recalls-ep/1751668654" },
  { id: 2, title: "Hope + Love: reanimated edition", artist: "lightcraft", image: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/01/51/33015160-063d-9a9a-c968-7e0d5d50cd22/198588438022.jpg/316x316bb.webp", embed: "" },
  { id: 3, title: "Harmoni", artist: "Kahitna", image: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/8b/3b/f7/8b3bf7b8-a76f-4017-0cd9-dc42f3e965e2/190296450052.jpg/316x316bb.webp", embed: "" },
  { id: 4, title: "Midnights", artist: "Taylor Swift", image: "https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f7", embed: "" },
  { id: 5, title: "Happier Than Ever", artist: "Billie Eilish", image: "https://i.scdn.co/image/ab67616d0000b2732a3b2a7fb9dbea7a7d6a5b8f", embed: "" },
  { id: 6, title: "SOUR", artist: "Olivia Rodrigo", image: "https://i.scdn.co/image/ab67616d0000b2737a8b8c4c5d6e7f8a9b0c1d", embed: "" },
  { id: 7, title: "Future Nostalgia", artist: "Dua Lipa", image: "https://i.scdn.co/image/ab67616d0000b2738c9d0e1f2a3b4c5d6e7f8a9", embed: "" },
  { id: 8, title: "After Hours", artist: "The Weeknd", image: "https://i.scdn.co/image/ab67616d0000b2738b0c1d2e3f4a5b6c7d8e9f0", embed: "" },
];

(function () {
  function init() {
  const container = document.querySelector('#tempat-musik');
  const loading = document.getElementById('loading');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const modal = document.getElementById('albumModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  let allAlbums = [];
  let currentSort = 'default';
  let currentQuery = '';

  function isLiked(albumId) {
    return (window.getLikedAlbums || function(){return []})().some(a => String(a.id) === String(albumId));
  }

  function getDismissed() {
    try { return JSON.parse(localStorage.getItem('dismissedAlbums')) || []; } catch { return []; }
  }
  function saveDismissed(list) {
    localStorage.setItem('dismissedAlbums', JSON.stringify(list));
  }
  function isDismissed(albumId) {
    return getDismissed().some(id => String(id) === String(albumId));
  }

  function showSkeleton() {
    if (!container || !loading) return;
    loading.style.display = 'none';
    container.innerHTML = '<div class="skeleton-grid" id="skGrid">' + Array(8).fill('<div class="skeleton-card"><div class="sk-img"></div><div class="sk-line"></div><div class="sk-line"></div></div>').join('') + '</div>';
  }

  function renderAlbums(albums) {
    if (!container) return;
    const dismissedIds = getDismissed();
    albums = albums.filter(a => !dismissedIds.includes(String(a.id)));
    container.innerHTML = '';
    if (albums.length === 0) {
      const hasDismissed = dismissedIds.length > 0;
      container.innerHTML = hasDismissed
        ? '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:rgba(255,255,255,0.3)"><span class="material-symbols-outlined" style="font-size:48px;margin-bottom:16px;color:rgba(255,255,255,0.08)">visibility_off</span><p style="margin-bottom:16px">Semua album disembunyikan</p><button class="cta-btn" id="resetDismissBtn" style="padding:10px 24px;font-size:13px">Tampilkan Semua</button></div>'
        : '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:rgba(255,255,255,0.3)"><span class="material-symbols-outlined" style="font-size:48px;margin-bottom:16px;color:rgba(255,255,255,0.08)">search_off</span><p id="noResultText">Tidak ditemukan album yang cocok</p></div>';
      document.getElementById('resetDismissBtn')?.addEventListener('click', () => {
        localStorage.removeItem('dismissedAlbums');
        refresh();
        if (window.showToast) window.showToast('Semua album dikembalikan', 'success');
      });
      return;
    }
    albums.forEach((album, idx) => {
      const card = document.createElement('div');
      card.className = 'album-card';
      card.style.animationDelay = (idx * 0.03) + 's';
      card.dataset.embed = album.embed || '';
      card.dataset.id = album.id;
      const liked = isLiked(album.id);
      const genreBadge = album.genre ? '<span class="genre-badge">' + album.genre + '</span>' : '';
      const safeTitle = (album.title || '').replace(/"/g, '&quot;');
      const safeArtist = (album.artist || '').replace(/"/g, '&quot;');
      card.innerHTML = `
        <div class="card-img-wrap">
          <button class="dismiss-btn" data-id="${album.id}"><span class="material-symbols-outlined">close</span></button>
          <img src="${album.image || album.cover_img || 'https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'}" alt="${album.title || 'Album'}" loading="lazy" onerror="this.src='https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'">
          <div class="card-play-overlay">
            <button class="card-play-btn play-album-btn" data-id="${album.id}" data-title="${safeTitle}" data-artist="${safeArtist}" data-image="${album.image || album.cover_img || ''}" data-embed="${album.embed || ''}">
              <span class="material-symbols-outlined">play_arrow</span>
            </button>
            <button class="card-queue-btn" data-id="${album.id}" data-title="${safeTitle}" data-artist="${safeArtist}" data-image="${album.image || album.cover_img || ''}" data-embed="${album.embed || ''}">
              <span class="material-symbols-outlined">queue_music</span>
            </button>
          </div>
        </div>
        <h3>${album.title || 'Unknown'}</h3>
        <p class="artist">${album.artist || 'Unknown Artist'}</p>
        ${genreBadge}
        <button class="like-btn ${liked ? 'liked' : ''}" data-id="${album.id}" data-title="${album.title || ''}" data-artist="${album.artist || ''}" data-img="${album.image || album.cover_img || ''}" data-embed="${album.embed || ''}">
          <span class="material-symbols-outlined">${liked ? 'favorite' : 'favorite_border'}</span>
        </button>
      `;
      card.addEventListener('click', function (e) {
        if (e.target.closest('.like-btn') || e.target.closest('.dismiss-btn') || e.target.closest('.card-play-btn') || e.target.closest('.card-queue-btn')) return;
        openModal(album);
      });
      container.appendChild(card);
    });
    document.querySelectorAll('.play-album-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!localStorage.getItem('loggedInUser')) {
          if (window.showToast) window.showToast('Silakan login untuk memutar musik', 'warning');
          return;
        }
        const album = {
          id: this.dataset.id,
          title: this.dataset.title,
          artist: this.dataset.artist,
          image: this.dataset.image,
          embed: this.dataset.embed
        };
        if (window.player) {
          window.player.play(album);
          if (window.showToast) window.showToast('Memutar ' + album.title, 'success');
        }
      });
    });
    document.querySelectorAll('.card-queue-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!localStorage.getItem('loggedInUser')) {
          if (window.showToast) window.showToast('Silakan login untuk memutar musik', 'warning');
          return;
        }
        const album = {
          id: this.dataset.id,
          title: this.dataset.title,
          artist: this.dataset.artist,
          image: this.dataset.image,
          embed: this.dataset.embed
        };
        if (window.player) {
          if (window.player.queue.findIndex(a => String(a.id) === String(album.id)) >= 0) {
            if (window.showToast) window.showToast('Album sudah di queue', 'warning');
            return;
          }
          window.player.addToQueue(album);
        }
      });
    });
    document.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const albumId = this.dataset.id;
        const likedAlbums = (window.getLikedAlbums || function(){return []})();
        const idx = likedAlbums.findIndex(a => String(a.id) === String(albumId));
        if (idx !== -1) {
          likedAlbums.splice(idx, 1);
          this.classList.remove('liked');
          this.querySelector('.material-symbols-outlined').textContent = 'favorite_border';
          if (window.showToast) window.showToast(this.dataset.title + ' dihapus dari favorit', 'warning');
        } else {
          likedAlbums.push({ id: albumId, title: this.dataset.title, artist: this.dataset.artist, cover_img: this.dataset.img });
          this.classList.add('liked');
          this.querySelector('.material-symbols-outlined').textContent = 'favorite';
          if (window.showToast) window.showToast(this.dataset.title + ' ditambahkan ke favorit!', 'like');
        }
        if (window.saveLikedAlbums) window.saveLikedAlbums(likedAlbums);
        if (window.updatePlaylistBadge) window.updatePlaylistBadge();
      });
    });
    document.querySelectorAll('.dismiss-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.dataset.id;
        const list = getDismissed();
        if (!list.includes(String(id))) list.push(String(id));
        saveDismissed(list);
        const card = this.closest('.album-card');
        if (card) card.classList.add('dismissing');
        setTimeout(() => refresh(), 300);
        if (window.showToast) window.showToast('Album disembunyikan', 'info');
      });
    });
  }

  function openModal(album) {
    if (!modal || !modalBody) return;
    const liked = isLiked(album.id);
    modalBody.innerHTML = `
      <img src="${album.image || album.cover_img || 'https://via.placeholder.com/400/1a1a2e/06c1db?text=Album'}" alt="${album.title}" class="modal-img" onerror="this.src='https://via.placeholder.com/400/1a1a2e/06c1db?text=Album'">
      <div class="modal-info">
        <h2>${album.title || 'Unknown'}</h2>
        <p class="modal-artist">${album.artist || 'Unknown Artist'}</p>
      </div>
      ${album.embed ? '<div class="modal-embed"><a href="' + album.embed + '" target="_blank" rel="noopener" class="modal-play-btn"><span class="material-symbols-outlined">open_in_new</span> Putar di Apple Music</a></div>' : ''}
      <div class="modal-actions">
        <button class="modal-like-btn ${liked ? 'liked' : ''}" id="modalLikeBtn"><span class="material-symbols-outlined" style="font-size:18px">${liked ? 'favorite' : 'favorite_border'}</span> ${liked ? 'Disukai' : 'Sukai'}</button>
        <button class="modal-share-btn" id="modalShareBtn"><span class="material-symbols-outlined" style="font-size:18px">share</span> Bagikan</button>
      </div>
    `;
    modal.classList.remove('hidden');

    const likeBtn = document.getElementById('modalLikeBtn');
    if (likeBtn) {
      likeBtn.addEventListener('click', function () {
        const likedAlbums = (window.getLikedAlbums || function(){return []})();
        const idx = likedAlbums.findIndex(a => String(a.id) === String(album.id));
        if (idx !== -1) {
          likedAlbums.splice(idx, 1);
          likeBtn.classList.remove('liked');
          likeBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">favorite_border</span> Sukai';
          if (window.showToast) window.showToast(album.title + ' dihapus dari favorit', 'warning');
        } else {
          likedAlbums.push({ id: album.id, title: album.title, artist: album.artist, cover_img: album.image || album.cover_img || '' });
          likeBtn.classList.add('liked');
          likeBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">favorite</span> Disukai';
          if (window.showToast) window.showToast(album.title + ' ditambahkan ke favorit!', 'like');
        }
        if (window.saveLikedAlbums) window.saveLikedAlbums(likedAlbums);
        if (window.updatePlaylistBadge) window.updatePlaylistBadge();
        renderAlbums(sortAndFilter());
      });
    }

    const shareBtn = document.getElementById('modalShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        if (navigator.share) {
          navigator.share({ title: album.title, text: album.artist, url: album.embed || window.location.href }).catch(() => {});
        } else {
          navigator.clipboard.writeText(album.embed || window.location.href).then(() => {
            if (window.showToast) showToast('Tautan disalin!', 'success');
          });
        }
      });
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', function (e) { if (e.target === this) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function sortAndFilter() {
    let list = [...allAlbums];
    if (currentQuery.trim()) {
      const q = currentQuery.toLowerCase();
      list = list.filter(a => (a.title && a.title.toLowerCase().includes(q)) || (a.artist && a.artist.toLowerCase().includes(q)));
    }
    if (currentSort === 'title') { list.sort((a, b) => (a.title || '').localeCompare(b.title || '')); }
    else if (currentSort === 'title-desc') { list.sort((a, b) => (b.title || '').localeCompare(a.title || '')); }
    else if (currentSort === 'artist') { list.sort((a, b) => (a.artist || '').localeCompare(b.artist || '')); }
    return list;
  }

  function refresh() {
    renderAlbums(sortAndFilter());
  }

  function filterAlbums(query) {
    currentQuery = query;
    refresh();
  }

  function fetchAlbums() {
    // Tampilkan fallback langsung — user liat grid dalam 0 detik
    allAlbums = FALLBACK_ALBUMS;
    refresh();

    // Cek cache dulu
    const cached = JSON.parse(localStorage.getItem('albumsCache'));
    if (cached && Date.now() - cached.timestamp < 1800000) {
      allAlbums = cached.data;
      refresh();
      return;
    }

    // Fetch API di background — kalo respon, update grid
    fetch('https://rol-music.vercel.app/api/albums')
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then(data => {
        allAlbums = Array.isArray(data) ? data : (data.albums || []);
        localStorage.setItem('albumsCache', JSON.stringify({data: allAlbums, timestamp: Date.now()}));
        refresh();
      })
      .catch(() => { /* keep fallback */ });
  }

  if (searchInput) {
    let searchTimer;
    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => filterAlbums(this.value), 300);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      currentSort = this.value;
      refresh();
    });
  }

  fetchAlbums();
  if (window.updatePlaylistBadge) window.updatePlaylistBadge();
  }

  window.pageInit = window.pageInit || {};
  window.pageInit['/html/album.html'] = init;

  document.addEventListener('DOMContentLoaded', init);
})();
