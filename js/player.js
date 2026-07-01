(function () {
  const player = {
    queue: [],
    currentIndex: -1,
    isPlaying: false,
    expanded: false,

    init() {
      this.restoreQueue();
      this.render();
      this.bindEvents();
    },

    restoreQueue() {
      try {
        const saved = sessionStorage.getItem('playerQueue');
        if (saved) {
          const parsed = JSON.parse(saved);
          this.queue = parsed.queue || [];
          this.currentIndex = parsed.currentIndex != null ? parsed.currentIndex : -1;
          this.isPlaying = parsed.isPlaying || false;
        }
      } catch { }
    },

    saveQueue() {
      sessionStorage.setItem('playerQueue', JSON.stringify({
        queue: this.queue,
        currentIndex: this.currentIndex,
        isPlaying: this.isPlaying
      }));
    },

    get current() {
      return this.currentIndex >= 0 && this.currentIndex < this.queue.length ? this.queue[this.currentIndex] : null;
    },

    play(album) {
      const idx = this.queue.findIndex(a => String(a.id) === String(album.id));
      if (idx >= 0) {
        this.currentIndex = idx;
      } else {
        this.queue.push(album);
        this.currentIndex = this.queue.length - 1;
      }
      this.isPlaying = true;
      this.saveQueue();
      this.loadEmbed();
      this.render();
      this.show();
    },

    togglePlay() {
      this.isPlaying = !this.isPlaying;
      this.saveQueue();
      this.render();
      this.scrollToEmbed();
      if (window.showToast) window.showToast('Klik ▶ di Apple Music untuk mulai', 'info');
    },

    next() {
      if (this.queue.length === 0) return;
      this.currentIndex = (this.currentIndex + 1) % this.queue.length;
      this.isPlaying = true;
      this.saveQueue();
      this.loadEmbed();
      this.render();
      this.scrollToEmbed();
      if (window.showToast) window.showToast('Album diganti — klik play di embed', 'info');
    },

    prev() {
      if (this.queue.length === 0) return;
      this.currentIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
      this.isPlaying = true;
      this.saveQueue();
      this.loadEmbed();
      this.render();
      this.scrollToEmbed();
      if (window.showToast) window.showToast('Album diganti — klik play di embed', 'info');
    },

    scrollToEmbed() {
      if (!this.expanded) this.toggleExpand();
      setTimeout(() => {
        const wrap = document.getElementById('npEmbedWrap');
        if (wrap) {
          wrap.classList.add('np-embed-pulse');
          wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => wrap.classList.remove('np-embed-pulse'), 2500);
        }
      }, 450);
    },

    addToQueue(album) {
      if (this.queue.findIndex(a => String(a.id) === String(album.id)) >= 0) {
        if (window.showToast) window.showToast('Album sudah di queue', 'warning');
        return;
      }
      this.queue.push(album);
      if (this.queue.length === 1) {
        this.currentIndex = 0;
        this.isPlaying = true;
        this.loadEmbed();
      }
      this.saveQueue();
      this.render();
      this.show();
      if (window.showToast) window.showToast('Ditambahkan ke queue', 'success');
    },

    removeFromQueue(index) {
      this.queue.splice(index, 1);
      if (this.currentIndex >= this.queue.length) this.currentIndex = this.queue.length - 1;
      if (this.queue.length === 0) {
        this.currentIndex = -1;
        this.isPlaying = false;
        this.hide();
      }
      this.saveQueue();
      this.render();
    },

    reorderQueue(from, to) {
      const [moved] = this.queue.splice(from, 1);
      this.queue.splice(to, 0, moved);
      if (this.currentIndex === from) this.currentIndex = to;
      else if (from < this.currentIndex && to >= this.currentIndex) this.currentIndex--;
      else if (from > this.currentIndex && to <= this.currentIndex) this.currentIndex++;
      this.saveQueue();
      this.render();
    },

    loadEmbed() {
      const album = this.current;
      if (!album) return;
      const embedUrl = album.embed || '';
      const iframe = document.getElementById('miniEmbed');
      if (iframe && embedUrl) {
        iframe.src = embedUrl + '?mt=1&app=music';
      }
      const link = document.getElementById('npEmbedLink');
      if (link && embedUrl) {
        link.href = embedUrl;
      }
    },

    show() {
      const el = document.getElementById('miniPlayer');
      if (el) el.classList.remove('hidden');
      const app = document.getElementById('app');
      if (app) app.classList.add('has-player');
    },

    hide() {
      const el = document.getElementById('miniPlayer');
      if (el) el.classList.add('hidden');
      this.expanded = false;
      const expand = document.getElementById('miniExpand');
      if (expand) expand.classList.remove('show');
      const app = document.getElementById('app');
      if (app) app.classList.remove('has-player');
    },

    toggleExpand() {
      this.expanded = !this.expanded;
      const expand = document.getElementById('miniExpand');
      if (expand) expand.classList.toggle('show', this.expanded);
    },

    closeExpand() {
      this.expanded = false;
      const expand = document.getElementById('miniExpand');
      if (expand) expand.classList.remove('show');
    },

    render() {
      const el = document.getElementById('miniPlayer');
      if (!el) return;

      if (this.queue.length === 0 || this.currentIndex < 0) {
        this.hide();
        return;
      }

      this.show();
      const album = this.current;
      if (!album) return;

      const img = album.image || album.cover_img || 'https://via.placeholder.com/200/1a1a2e/06c1db?text=A';

      document.getElementById('miniCover').src = img;
      document.getElementById('miniTitle').textContent = album.title || 'Unknown';
      document.getElementById('miniArtist').textContent = album.artist || 'Unknown';
      document.getElementById('miniPlayIcon').textContent = this.isPlaying ? 'pause' : 'play_arrow';

      document.getElementById('npCover').src = img;
      document.getElementById('npTitle').textContent = album.title || 'Unknown';
      document.getElementById('npArtist').textContent = album.artist || 'Unknown';
      document.getElementById('npPlayIcon').textContent = this.isPlaying ? 'pause' : 'play_arrow';

      const badge = document.getElementById('miniQueueBadge');
      if (badge) {
        badge.textContent = this.queue.length;
        badge.classList.toggle('hidden', this.queue.length <= 1);
      }

      this.renderQueue();
    },

    renderQueue() {
      const list = document.getElementById('miniQueueList');
      if (!list) return;
      list.innerHTML = '';
      this.queue.forEach((album, idx) => {
        const item = document.createElement('div');
        item.className = 'queue-item' + (idx === this.currentIndex ? ' queue-active' : '');
        item.draggable = true;
        item.dataset.index = idx;
        item.innerHTML = `
          <img src="${album.image || album.cover_img || 'https://via.placeholder.com/36/1a1a2e/06c1db?text=A'}" alt="">
          <div class="queue-item-info">
            <strong>${album.title || 'Unknown'}</strong>
            <span>${album.artist || 'Unknown'}</span>
          </div>
          ${idx === this.currentIndex ? '<span class="material-symbols-outlined queue-playing">music_note</span>' : ''}
          <button class="queue-remove" data-index="${idx}"><span class="material-symbols-outlined">close</span></button>
        `;
        item.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/plain', idx);
          item.classList.add('dragging');
        });
        item.addEventListener('dragover', e => {
          e.preventDefault();
          item.classList.add('drag-over');
        });
        item.addEventListener('dragend', () => item.classList.remove('dragging', 'drag-over'));
        item.addEventListener('drop', e => {
          e.preventDefault();
          const from = parseInt(e.dataTransfer.getData('text/plain'));
          const to = idx;
          if (from !== to) this.reorderQueue(from, to);
          item.classList.remove('drag-over');
        });
        item.querySelector('.queue-remove')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.removeFromQueue(idx);
        });
        item.addEventListener('click', () => {
          if (idx !== this.currentIndex) {
            this.currentIndex = idx;
            this.isPlaying = true;
            this.saveQueue();
            this.loadEmbed();
            this.render();
          }
        });
        list.appendChild(item);
      });
    },

    bindEvents() {
      document.getElementById('miniPlayBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePlay();
      });
      document.getElementById('miniNext')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.next();
      });
      document.getElementById('miniPrev')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.prev();
      });
      document.getElementById('miniPlayerBar')?.addEventListener('click', () => {
        this.toggleExpand();
      });
      document.getElementById('miniExpandClose')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleExpand();
      });
      document.getElementById('miniQueueBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!this.expanded) this.toggleExpand();
      });
      document.getElementById('npPlayBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.togglePlay();
      });
      document.getElementById('npNext')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.next();
      });
      document.getElementById('npPrev')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.prev();
      });
      document.getElementById('miniExpand')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) this.closeExpand();
      });
    }
  };

  window.player = player;
  document.addEventListener('DOMContentLoaded', () => player.init());
})();
