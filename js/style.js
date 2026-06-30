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

document.addEventListener('DOMContentLoaded', function () {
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

  function showSkeleton() {
    if (!container || !loading) return;
    loading.style.display = 'none';
    container.innerHTML = '<div class="skeleton-grid" id="skGrid">' + Array(8).fill('<div class="skeleton-card"><div class="sk-img"></div><div class="sk-line"></div><div class="sk-line"></div></div>').join('') + '</div>';
  }

  function renderAlbums(albums) {
    if (!container) return;
    container.innerHTML = '';
    if (albums.length === 0) {
      container.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:rgba(255,255,255,0.3)"><span class="material-symbols-outlined" style="font-size:48px;margin-bottom:16px;color:rgba(255,255,255,0.08)">search_off</span><p id="noResultText">Tidak ditemukan album yang cocok</p></div>';
      return;
    }
    albums.forEach((album, idx) => {
      const card = document.createElement('div');
      card.className = 'album-card';
      card.style.animationDelay = (idx * 0.03) + 's';
      card.dataset.embed = album.embed || '';
      card.dataset.id = album.id;
      const liked = isLiked(album.id);
      card.innerHTML = `
        <img src="${album.image || album.cover_img || 'https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'}" alt="${album.title || 'Album'}" loading="lazy" onerror="this.src='https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'">
        <h3>${album.title || 'Unknown'}</h3>
        <p class="artist">${album.artist || 'Unknown Artist'}</p>
        <button class="like-btn ${liked ? 'liked' : ''}" data-id="${album.id}" data-title="${album.title || ''}" data-artist="${album.artist || ''}" data-img="${album.image || album.cover_img || ''}" data-embed="${album.embed || ''}">
          <span class="material-symbols-outlined">${liked ? 'favorite' : 'favorite_border'}</span>
        </button>
      `;
      card.addEventListener('click', function (e) {
        if (e.target.closest('.like-btn')) return;
        openModal(album);
      });
      container.appendChild(card);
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
      ${album.embed ? '<div class="modal-embed"><iframe src="' + album.embed + '" allow="autoplay *; encrypted-media *;" allowfullscreen loading="lazy"></iframe></div>' : ''}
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
          if (window.showToast) showToast(album.title + ' dihapus dari favorit', 'warning');
        } else {
          likedAlbums.push({ id: album.id, title: album.title, artist: album.artist, cover_img: album.image || album.cover_img || '' });
          likeBtn.classList.add('liked');
          likeBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">favorite</span> Disukai';
          if (window.showToast) showToast(album.title + ' ditambahkan ke favorit!', 'like');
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
    showSkeleton();
    fetch('https://rol-music.vercel.app/api/albums')
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then(data => {
        allAlbums = Array.isArray(data) ? data : (data.albums || []);
        refresh();
      })
      .catch(() => { allAlbums = FALLBACK_ALBUMS; refresh(); });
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
});
