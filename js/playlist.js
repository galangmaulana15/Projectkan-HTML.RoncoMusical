document.addEventListener('DOMContentLoaded', function () {
  const grid = document.getElementById('playlistGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('playlistCount');

  function render() {
    const albums = window.getLikedAlbums ? window.getLikedAlbums() : [];
    grid.innerHTML = '';
    if (albums.length === 0) {
      empty.classList.remove('hidden');
      grid.classList.add('hidden');
      if (countEl) countEl.textContent = '0 album';
      if (window.updatePlaylistBadge) window.updatePlaylistBadge();
      return;
    }
    empty.classList.add('hidden');
    grid.classList.remove('hidden');
    if (countEl) countEl.textContent = albums.length + ' album' + (albums.length > 1 ? '' : '');

    albums.forEach((album, idx) => {
      const card = document.createElement('div');
      card.className = 'playlist-card';
      card.style.animationDelay = (idx * 0.04) + 's';
      card.innerHTML = `
        <img src="${album.cover_img || album.image || 'https://via.placeholder.com/200/1a1a2e/ff009d?text=Album'}" alt="${album.title || 'Album'}" loading="lazy" onerror="this.src='https://via.placeholder.com/200/1a1a2e/ff009d?text=Album'">
        <h3>${album.title || 'Unknown'}</h3>
        <p class="artist">${album.artist || 'Unknown Artist'}</p>
        <button class="remove-btn" data-id="${album.id}">
          <span class="material-symbols-outlined">delete</span>
        </button>
      `;
      grid.appendChild(card);
    });
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = this.dataset.id;
        let albums = window.getLikedAlbums ? window.getLikedAlbums() : [];
        albums = albums.filter(a => String(a.id) !== String(id));
        if (window.saveLikedAlbums) window.saveLikedAlbums(albums);
        if (window.showToast) showToast('Album dihapus dari playlist', 'warning');
        render();
      });
    });
    if (window.updatePlaylistBadge) window.updatePlaylistBadge();
  }
  render();
});
