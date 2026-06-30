document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  if (!langBtn || !langLabel) return;

  const ID = {
    en: {
      navHome: 'Home', navAlbum: 'Albums', navPlaylist: 'Playlist', navAbout: 'About',
      navLogin: 'Login', heroBadge: 'Music Discovery',
      judul: 'Find Your Favorite Music',
      'bwh-judul': 'Listen to millions of songs, anytime, anywhere, for free.',
      'lihat-album': 'View Albums', 'lihat-favorit': 'Explore Music',
      featuredTitle: 'Featured Albums', featuredSub: 'Recommendations for you',
      pilihRonco: 'Why Choose Ronco Musical?',
      fiturSub: 'Click a card to see details, click again to close',
      'satuan-album': 'Album Collection',
      'beragam-genre': 'Various genres and popular artists',
      'bisa-diakses': 'All Devices', 'dukung-semua': 'Access anywhere',
      manfaat: 'Music Benefits', ayoo: 'Click to see the benefits',
      aboutTag: 'About Ronco',
      aboutTitle: 'Music is the Language of Every Soul',
      aboutDesc2: 'Ronco Musical helps you discover, save, and enjoy your favorite albums across genres.',
      statAlbumLabel: 'Albums', statArtistLabel: 'Artists', statUserLabel: 'Users',
      'album-disukai': 'Liked Albums', 'lihat-semua-album': 'View all your favorite albums',
      albumTitle: 'Browse Albums', albumSub: 'Find your favorite albums from various genres and artists',
      searchInput: 'Search albums or artists...',
      loadingText: 'Loading album data...',
      playlistLabel: 'PLAYLIST', playlistTitle: 'Liked Albums',
      emptyTitle: 'No liked albums yet',
      emptyDesc: 'Browse albums and click the heart icon to save your favorites',
      emptyBtn: 'Browse Albums',
      aboutDesc: 'Creating Ronco Musical as a digital music exploration platform.',
      aboutCard1Title: 'About Me',
      aboutCard2Title: 'Main Features',
      aboutCard3Title: 'Contact & Social',
      footerCopyright: '\u00a9 2025 Ronco Musical', footerMade: 'Made with \u2665 by Galang Ponco Maulana',
    },
    id: {
      navHome: 'Beranda', navAlbum: 'Album', navPlaylist: 'Playlist', navAbout: 'About',
      navLogin: 'Login', heroBadge: 'Music Discovery',
      judul: 'Temukan Musik Favoritmu',
      'bwh-judul': 'Dengarkan jutaan lagu, kapan saja, di mana saja, gratis.',
      'lihat-album': 'Lihat Album', 'lihat-favorit': 'Jelajahi Musik',
      featuredTitle: 'Album Pilihan', featuredSub: 'Rekomendasi album buat kamu',
      pilihRonco: 'Kenapa Pilih Ronco Musical?',
      fiturSub: 'Klik kartu untuk lihat detailnya, klik lagi untuk tutup',
      'satuan-album': 'Koleksi Album',
      'beragam-genre': 'Beragam genre dan artis populer',
      'bisa-diakses': 'Semua Perangkat', 'dukung-semua': 'Akses di mana saja',
      manfaat: 'Manfaat Musik', ayoo: 'Klik untuk lihat manfaatnya',
      aboutTag: 'Tentang Ronco',
      aboutTitle: 'Musik adalah Bahasa Semua Jiwa',
      aboutDesc2: 'Ronco Musical hadir untuk membantu kamu menemukan, menyimpan, dan menikmati album favorit.',
      statAlbumLabel: 'Album', statArtistLabel: 'Artis', statUserLabel: 'Pengguna',
      'album-disukai': 'Album Disukai', 'lihat-semua-album': 'Lihat semua album favoritmu',
      albumTitle: 'Jelajahi Album', albumSub: 'Temukan album favorit dari berbagai genre dan artis',
      searchInput: 'Cari album atau artis...',
      loadingText: 'Memuat data album...',
      playlistLabel: 'PLAYLIST', playlistTitle: 'Album Disukai',
      emptyTitle: 'Belum ada album disukai',
      emptyDesc: 'Jelajahi album dan klik ikon hati untuk menyukai album favoritmu',
      emptyBtn: 'Jelajahi Album',
      aboutDesc: 'Membuat Ronco Musical sebagai platform eksplorasi musik digital.',
      aboutCard1Title: 'Tentang Saya',
      aboutCard2Title: 'Fitur Utama',
      aboutCard3Title: 'Kontak & Sosial',
      footerCopyright: '\u00a9 2025 Ronco Musical', footerMade: 'Dibuat dengan \u2665 oleh Galang Ponco Maulana',
    }
  };

  function applyLang(lang) {
    const dict = ID[lang];
    if (!dict) return;
    for (const key in dict) {
      const el = document.getElementById(key);
      if (!el) continue;
      if (el.tagName === 'INPUT') { el.placeholder = dict[key]; }
      else { el.textContent = dict[key]; }
    }
  }

  const saved = localStorage.getItem('roncoLang');
  if (saved === 'en') {
    langLabel.textContent = 'English';
    applyLang('en');
  }

  langBtn.addEventListener('click', () => {
    const isEnglish = langLabel.textContent.trim() === 'English';
    const newLang = isEnglish ? 'id' : 'en';
    langLabel.textContent = isEnglish ? 'Indonesia' : 'English';
    localStorage.setItem('roncoLang', newLang);
    applyLang(newLang);
  });
});
