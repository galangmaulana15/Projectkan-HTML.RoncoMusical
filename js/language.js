(function () {
  function init() {
    const langBtn = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    if (!langBtn || !langLabel) return;

    const ID = {
      en: {
        navHome: 'Home', navAlbum: 'Albums', navPlaylist: 'Playlist', navAbout: 'Profile',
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
        tabProfileBtn: 'Profile', tabAboutBtn: 'About the Developer',
        profileTitle: 'My Profile', profileEdit: 'Edit Profile',
        profileSave: 'Save', profileCancel: 'Cancel',
        profileBio: 'Bio', profilePhone: 'Phone',
        profileSocial: 'Social Media', profileAvatar: 'Avatar',
        profileUpload: 'Upload Photo', profilePassword: 'Change Password',
        profileOldPw: 'Current Password', profileNewPw: 'New Password',
        profileConfirmPw: 'Confirm Password',
        profileStatUser: 'Registered Users', profileStatAlbum: 'Liked Albums',
        miniNowPlaying: 'Now Playing', miniQueueTitle: 'Queue',
        noResultText: 'No matching albums found',
      },
      id: {
        navHome: 'Beranda', navAlbum: 'Album', navPlaylist: 'Playlist', navAbout: 'Profil',
        navLogin: 'Login', heroBadge: 'Music Discovery',
        judul: 'Temukan Musik Favoritmu',
        'bwh-judul': 'Dengarkan jutaan lagu, kapan saja, di mana saja, gratis.',
        'lihat-album': 'Lihat Album', 'lihat-favorit': 'Jelajahi Musik',
        featuredTitle: 'Album Pilihan', featuredSub: 'Rekomendasi album buat kamu',
        pilihRonco: 'Kenapa Pilih Ronco Musical?',
        fiturSub: 'Klik kartu untuk melihat detailnya, klik lagi untuk menutup',
        'satuan-album': 'Koleksi Album',
        'beragam-genre': 'Beragam genre dan artis populer',
        'bisa-diakses': 'Semua Perangkat', 'dukung-semua': 'Akses di mana saja',
        manfaat: 'Manfaat Musik', ayoo: 'Klik untuk melihat manfaatnya',
        aboutTag: 'Tentang Ronco',
        aboutTitle: 'Musik adalah Bahasa Semua Jiwa',
        aboutDesc2: 'Ronco Musical hadir untuk membantu kamu menemukan, menyimpan, dan menikmati album favorit.',
        statAlbumLabel: 'Album', statArtistLabel: 'Artis', statUserLabel: 'Pengguna',
        'album-disukai': 'Album Favorit', 'lihat-semua-album': 'Lihat semua album favoritmu',
        albumTitle: 'Jelajahi Album', albumSub: 'Temukan album favorit dari berbagai genre dan artis',
        searchInput: 'Cari album atau artis...',
        loadingText: 'Memuat data album...',
        playlistLabel: 'PLAYLIST', playlistTitle: 'Album Favorit',
        emptyTitle: 'Belum ada album favorit',
        emptyDesc: 'Jelajahi album dan klik ikon hati untuk menyukai album favoritmu',
        emptyBtn: 'Jelajahi Album',
        aboutDesc: 'Membuat Ronco Musical sebagai platform eksplorasi musik digital.',
        aboutCard1Title: 'Tentang Saya',
        aboutCard2Title: 'Fitur Utama',
        aboutCard3Title: 'Kontak & Sosial',
        footerCopyright: '\u00a9 2025 Ronco Musical', footerMade: 'Dibuat dengan \u2665 oleh Galang Ponco Maulana',
        tabProfileBtn: 'Profil', tabAboutBtn: 'Tentang Developer',
        profileTitle: 'Profil Saya', profileEdit: 'Edit Profil',
        profileSave: 'Simpan', profileCancel: 'Batal',
        profileBio: 'Bio', profilePhone: 'No. Telepon',
        profileSocial: 'Media Sosial', profileAvatar: 'Foto Profil',
        profileUpload: 'Upload Foto', profilePassword: 'Ganti Password',
        profileOldPw: 'Password Saat Ini', profileNewPw: 'Password Baru',
        profileConfirmPw: 'Konfirmasi Password',
        profileStatUser: 'Pengguna Terdaftar', profileStatAlbum: 'Album Favorit',
        miniNowPlaying: 'Sedang Diputar', miniQueueTitle: 'Antrian',
        noResultText: 'Tidak ditemukan album yang cocok',
      }
    };

    window.applyLang = function (lang) {
      const dict = ID[lang];
      if (!dict) return;
      for (const key in dict) {
        const el = document.getElementById(key);
        if (!el) continue;
        if (el.tagName === 'INPUT') { el.placeholder = dict[key]; }
        else { el.textContent = dict[key]; }
      }
    };

    const saved = localStorage.getItem('roncoLang');
    if (saved === 'en') {
      langLabel.textContent = 'English';
      window.applyLang('en');
    }

    langBtn.addEventListener('click', () => {
      const isEnglish = langLabel.textContent.trim() === 'English';
      const newLang = isEnglish ? 'id' : 'en';
      langLabel.textContent = isEnglish ? 'Indonesia' : 'English';
      localStorage.setItem('roncoLang', newLang);
      window.applyLang(newLang);
    });
  }

  window.pageInit = window.pageInit || {};
  window.pageInit['_language'] = init;

  document.addEventListener('DOMContentLoaded', init);
})();
