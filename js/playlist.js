(function () {
  function init() {
  const grid = document.getElementById('playlistGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('playlistCount');
  let dragIndex = null;

  function render() {
    const albums = window.getLikedAlbums ? window.getLikedAlbums() : [];
    grid.innerHTML = '';
    if (albums.length === 0) {
      empty.classList.remove('hidden');
      grid.classList.add('hidden');
      if (countEl) countEl.textContent = 'Belum ada album';
      if (window.updatePlaylistBadge) window.updatePlaylistBadge();
      return;
    }
    empty.classList.add('hidden');
    grid.classList.remove('hidden');
    if (countEl) {
      if (albums.length === 0) countEl.textContent = 'Belum ada album';
      else countEl.textContent = albums.length + ' album';
    }

    albums.forEach((album, idx) => {
      const card = document.createElement('div');
      card.className = 'playlist-card';
      card.draggable = true;
      card.dataset.index = idx;
      card.style.animationDelay = (idx * 0.04) + 's';
      card.innerHTML = `
        <div class="card-img-wrap">
          <img src="${album.cover_img || album.image || 'https://via.placeholder.com/200/1a1a2e/ff009d?text=Album'}" alt="${album.title || 'Album'}" loading="lazy" onerror="this.src='https://via.placeholder.com/200/1a1a2e/ff009d?text=Album'">
          <div class="card-play-overlay">
            <button class="card-play-btn" data-id="${album.id}" data-title="${(album.title || '').replace(/"/g, '&quot;')}" data-artist="${(album.artist || '').replace(/"/g, '&quot;')}" data-image="${album.cover_img || album.image || ''}" data-embed="${album.embed || ''}">
              <span class="material-symbols-outlined">play_arrow</span>
            </button>
          </div>
        </div>
        <div class="drag-handle"><span class="material-symbols-outlined">drag_indicator</span></div>
        <h3>${album.title || 'Unknown'}</h3>
        <p class="artist">${album.artist || 'Unknown Artist'}</p>
        <button class="remove-btn" data-id="${album.id}">
          <span class="material-symbols-outlined">delete</span>
        </button>
      `;
      card.addEventListener('dragstart', onDragStart);
      card.addEventListener('dragover', onDragOver);
      card.addEventListener('dragend', onDragEnd);
      card.addEventListener('drop', onDrop);

      card.querySelector('.card-play-btn')?.addEventListener('click', function (e) {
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

  function onDragStart(e) {
    dragIndex = parseInt(this.dataset.index);
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', dragIndex);
  }
  function onDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const overIdx = parseInt(this.dataset.index);
    if (overIdx !== dragIndex) this.classList.add('drag-over');
  }
  function onDragEnd() {
    this.classList.remove('dragging');
    document.querySelectorAll('.playlist-card').forEach(c => c.classList.remove('drag-over'));
  }
  function onDrop(e) {
    e.preventDefault();
    this.classList.remove('drag-over');
    const fromIdx = dragIndex;
    const toIdx = parseInt(this.dataset.index);
    if (fromIdx === toIdx) return;
    const albums = window.getLikedAlbums ? window.getLikedAlbums() : [];
    const [moved] = albums.splice(fromIdx, 1);
    albums.splice(toIdx, 0, moved);
    if (window.saveLikedAlbums) window.saveLikedAlbums(albums);
    if (window.showToast) showToast('Urutan playlist diperbarui', 'success');
    render();
  }

  render();
  }

  window.pageInit = window.pageInit || {};
  window.pageInit['/html/playlist.html'] = init;

  document.addEventListener('DOMContentLoaded', init);
})();
