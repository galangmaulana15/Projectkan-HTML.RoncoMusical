const FALLBACK_FEATURED = [
  { id: 1, title: "Love Recalls - EP", artist: "Geisha", image: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/db/63/15/db6315b5-0745-31ec-84a4-d0dd3b4c5f08/24UMGIM63169.rgb.jpg/316x316bf.webp", embed: "https://embed.music.apple.com/id/album/love-recalls-ep/1751668654" },
  { id: 2, title: "Hope + Love: reanimated edition", artist: "lightcraft", image: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/01/51/33015160-063d-9a9a-c968-7e0d5d50cd22/198588438022.jpg/316x316bb.webp", embed: "" },
  { id: 3, title: "Harmoni", artist: "Kahitna", image: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/8b/3b/f7/8b3bf7b8-a76f-4017-0cd9-dc42f3e965e2/190296450052.jpg/316x316bb.webp", embed: "" },
  { id: 4, title: "Cerita Cinta", artist: "Kahitna", image: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e4/73/f4/e473f4ba-cd1f-2f5d-26f9-9fe3e14570b7/190296450045.jpg/316x316bb.webp", embed: "" },
  { id: 5, title: "Midnights", artist: "Taylor Swift", image: "https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f7", embed: "" },
  { id: 6, title: "Happier Than Ever", artist: "Billie Eilish", image: "https://i.scdn.co/image/ab67616d0000b2732a3b2a7fb9dbea7a7d6a5b8f", embed: "" },
];

(function () {
  function init() {
    const container = document.getElementById('albumGridHome');

    function renderFeatured(albums) {
      if (!container) return;
      container.innerHTML = '';
      albums.forEach((album, i) => {
        const card = document.createElement('div');
        card.className = 'album-card';
        card.style.animationDelay = (i * 0.02) + 's';
        card.innerHTML = `
          <div class="card-img-wrap">
            <img src="${album.image || album.cover_img || 'https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'}" alt="${album.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/200/1a1a2e/06c1db?text=Album'">
            <div class="card-play-overlay">
              <button class="card-play-btn play-album-btn" data-id="${album.id}" data-title="${album.title.replace(/"/g, '&quot;')}" data-artist="${album.artist.replace(/"/g, '&quot;')}" data-image="${album.image || ''}" data-embed="${album.embed || ''}">
                <span class="material-symbols-outlined">play_arrow</span>
              </button>
            </div>
          </div>
          <h4>${album.title}</h4>
          <p>${album.artist}</p>
        `;
        card.addEventListener('click', function (e) {
          if (e.target.closest('.play-album-btn')) return;
          if (window.Router) {
            window.Router.navigate('/html/album.html');
          } else {
            window.location.href = '/html/album.html';
          }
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
    }

    if (container) {
      // Tampilkan fallback langsung
      renderFeatured(FALLBACK_FEATURED);

      // Fetch API di background
      fetch('https://rol-music.vercel.app/api/albums')
        .then(res => res.ok ? res.json() : Promise.reject())
        .then(data => {
          const list = Array.isArray(data) ? data : (data.albums || []);
          renderFeatured(list.length >= 8 ? list.slice(0, 8) : [...list, ...FALLBACK_FEATURED].slice(0, 8));
        })
        .catch(() => { /* keep fallback */ });
    }

    const albumCard = document.getElementById('albumCard');
    const albumContent = document.getElementById('albumContent');
    if (albumCard && albumContent) {
      albumCard.addEventListener('click', function (e) {
        if (albumContent.contains(e.target)) return;
        if (albumContent.innerHTML === '') {
          albumContent.style.maxHeight = '0px';
          albumContent.style.overflow = 'hidden';
          const items = [
            { title: 'Midnights', artist: 'Taylor Swift', img: 'https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f7' },
            { title: 'Happier Than Ever', artist: 'Billie Eilish', img: 'https://i.scdn.co/image/ab67616d0000b2732a3b2a7fb9dbea7a7d6a5b8f' },
            { title: 'SOUR', artist: 'Olivia Rodrigo', img: 'https://i.scdn.co/image/ab67616d0000b2737a8b8c4c5d6e7f8a9b0c1d' },
            { title: 'Future Nostalgia', artist: 'Dua Lipa', img: 'https://i.scdn.co/image/ab67616d0000b2738c9d0e1f2a3b4c5d6e7f8a9' },
            { title: 'After Hours', artist: 'The Weeknd', img: 'https://i.scdn.co/image/ab67616d0000b2738b0c1d2e3f4a5b6c7d8e9f0' },
            { title: 'AM', artist: 'Arctic Monkeys', img: 'https://i.scdn.co/image/ab67616d0000b2739a8b7c6d5e4f3a2b1c0d9e8' },
          ];
          items.forEach((item) => {
            const div = document.createElement('div');
            div.className = 'album-item';
            div.innerHTML = `<img src="${item.img}" alt="${item.title}"><div><strong>${item.title}</strong><br><small>${item.artist}</small></div>`;
            albumContent.appendChild(div);
          });
          requestAnimationFrame(() => { albumContent.style.maxHeight = albumContent.scrollHeight + 'px'; });
        } else {
          albumContent.style.maxHeight = '0px';
          setTimeout(() => { albumContent.innerHTML = ''; }, 300);
        }
      });
    }

    const aksesCard = document.getElementById('aksesCard');
    const aksesContent = document.getElementById('aksesContent');
    if (aksesCard && aksesContent) {
      aksesCard.addEventListener('click', function (e) {
        if (aksesContent.contains(e.target)) return;
        if (aksesContent.innerHTML === '') {
          [
            { icon: '🖥️', label: 'Desktop', labelEn: 'Desktop' },
            { icon: '📱', label: 'Mobile', labelEn: 'Mobile' },
            { icon: '💻', label: 'Laptop', labelEn: 'Laptop' },
          ].forEach(item => {
            const div = document.createElement('div');
            div.className = 'akses-item';
            div.innerHTML = `<span class="akses-device">${item.icon}</span><p>${item.label}</p>`;
            aksesContent.appendChild(div);
          });
        } else {
          aksesContent.innerHTML = '';
        }
      });
    }

    const gratisCard = document.getElementById('gratisCard');
    const gratisContent = document.getElementById('gratisContent');
    if (gratisCard && gratisContent) {
      gratisCard.addEventListener('click', function (e) {
        if (gratisContent.contains(e.target)) return;
        if (gratisContent.innerHTML === '') {
          const benefits = [
            'Meningkatkan mood dan produktivitas',
            'Mengurangi stres dan kecemasan',
            'Membantu fokus saat bekerja atau belajar',
            'Meningkatkan kualitas tidur',
            'Memperkuat daya ingat',
            'Menambah semangat berolahraga',
            'Sarana ekspresi diri dan kreativitas',
            'Mempererat hubungan sosial',
            'Menghibur di saat sedih',
            'Membantu meditasi dan relaksasi',
          ];
          benefits.forEach((item) => {
            const div = document.createElement('div');
            div.className = 'gratis-item';
            div.textContent = item;
            gratisContent.appendChild(div);
          });
        } else {
          gratisContent.innerHTML = '';
        }
      });
    }

    function animateCounters() {
      const counters = document.querySelectorAll('.stat-num');
      counters.forEach(counter => {
        const target = counter.id === 'statAlbums' ? 24 : counter.id === 'statArtists' ? 18 : 120;
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          counter.textContent = current;
        }, 50);
      });
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { animateCounters(); obs.disconnect(); } });
    }, { threshold: 0.3 });
    const statsSection = document.querySelector('.about-music-stats');
    if (statsSection) obs.observe(statsSection);

    const hero = document.querySelector('.hero');
    if (hero) {
      if (!hero.querySelector('.hero-wave')) {
        const wave = document.createElement('div');
        wave.className = 'hero-wave';
        for (let i = 0; i < 20; i++) {
          const bar = document.createElement('span');
          bar.style.animationDelay = (Math.random() * 0.5) + 's';
          bar.style.height = (5 + Math.random() * 35) + 'px';
          wave.appendChild(bar);
        }
        hero.appendChild(wave);
      }
    }
  }

  window.pageInit = window.pageInit || {};
  window.pageInit['/index.html'] = init;
  window.pageInit['/'] = init;

  document.addEventListener('DOMContentLoaded', init);
})();
