(function () {
  function init() {
  const loggedInUser = localStorage.getItem('loggedInUser');
  const profileHero = document.getElementById('profileHero');
  const profileCards = document.getElementById('profileCards');
  const avatarModal = document.getElementById('avatarModal');
  const avatarGrid = document.getElementById('avatarGrid');
  const avatarFileInput = document.getElementById('avatarFileInput');
  const tabProfileBtn = document.getElementById('tabProfileBtn');
  const tabAboutBtn = document.getElementById('tabAboutBtn');
  const tabProfile = document.getElementById('tabProfile');
  const tabAbout = document.getElementById('tabAbout');

  let selectedAvatar = '';
  let isEditMode = false;

  tabProfileBtn?.addEventListener('click', () => {
    tabProfileBtn.classList.add('active'); tabAboutBtn.classList.remove('active');
    tabProfile.classList.add('active'); tabAbout.classList.remove('active');
  });
  tabAboutBtn?.addEventListener('click', () => {
    tabAboutBtn.classList.add('active'); tabProfileBtn.classList.remove('active');
    tabAbout.classList.add('active'); tabProfile.classList.remove('active');
  });

  const aboutCards = [
    { icon: 'person', title: 'Tentang Saya', text: 'Saya adalah seorang web developer yang memiliki ketertarikan besar pada musik dan teknologi. Ronco Musical lahir dari keinginan untuk menciptakan tempat di mana orang bisa menemukan dan mengapresiasi musik dengan cara yang baru.' },
    { icon: 'stars', title: 'Fitur Utama', text: 'Platform ini menyediakan berbagai fitur seperti eksplorasi album, playlist pribadi, pencarian musik, dan antarmuka yang responsif. Semua dirancang untuk memberikan pengalaman terbaik bagi pencinta musik.' },
    { icon: 'link', title: 'Kontak & Sosial', text: 'Temukan saya di berbagai platform. Jangan ragu untuk terhubung, memberikan masukan, atau sekadar berbagi rekomendasi musik favoritmu.', links: ['galang@example.com', '+62 821-7071-4989'] },
  ];
  const cardsContainer = document.querySelector('.about-cards');
  if (cardsContainer) {
    cardsContainer.innerHTML = aboutCards.map((c, i) => `
      <div class="about-card" style="animation-delay:${0.15 + i * 0.15}s">
        <div class="about-card-icon"><span class="material-symbols-outlined">${c.icon}</span></div>
        <h3>${c.title}</h3>
        <p>${c.text}</p>
        ${c.links ? '<div class="about-card-links">' + c.links.map(l => l.includes('@') ? '<a href="mailto:' + l + '">' + l + '</a>' : '<a href="https://wa.me/' + l.replace(/[^0-9]/g,'') + '" target="_blank">' + l + '</a>').join('') + '</div>' : ''}
      </div>`).join('');
  }

  document.getElementById('avatarModalClose')?.addEventListener('click', () => avatarModal?.classList.add('hidden'));
  avatarModal?.addEventListener('click', e => { if (e.target === avatarModal) avatarModal.classList.add('hidden'); });

  function getUserByEmail(email) {
    try { const users = JSON.parse(localStorage.getItem('users')) || []; return users.find(u => u.email === email) || null; } catch { return null; }
  }
  function saveUser(user) {
    try {
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const idx = users.findIndex(u => u.email === user.email);
      if (idx !== -1) users[idx] = user; else users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
    } catch {}
  }
  function updateLoggedInUser(user) {
    localStorage.setItem('loggedInUser', JSON.stringify({
      email: user.email, name: user.name, avatar: user.avatar, bio: user.bio,
      phone: user.phone, socialIg: user.socialIg, socialGh: user.socialGh, socialWa: user.socialWa
    }));
  }
  function formatDate(user) {
    if (!user.day || !user.month || !user.year) return '-';
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];
    return `${user.day} ${months[user.month - 1]} ${user.year}`;
  }
  function getDefaultAvatar(name) {
    if (!name) return 'U';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  function renderProfileView(user) {
    if (!profileHero) return;
    const avatarHtml = user.avatar
      ? (user.avatar.startsWith('data:')
          ? `<img src="${user.avatar}" alt="Avatar">`
          : `<div class="avatar-placeholder">${user.avatar.replace('icon:', '')}</div>`)
      : `<div class="avatar-placeholder" style="font-size:20px;color:#fff">${getDefaultAvatar(user.name)}</div>`;

    profileHero.innerHTML = `
      <div class="profile-hero-bg"></div>
      <div class="profile-hero-content">
        <div class="profile-avatar-wrap" id="avatarWrap">
          <div class="profile-avatar">${avatarHtml}</div>
          <div class="profile-avatar-overlay"><span class="material-symbols-outlined">photo_camera</span></div>
        </div>
        <div class="profile-info">
          <h1>${user.name || 'User'}</h1>
          <p class="profile-email">${user.email || ''}</p>
          <p class="profile-bio">${user.bio || 'Belum ada bio. Klik Edit untuk menambahkannya.'}</p>
          <div class="profile-actions">
            <button class="profile-edit-btn" id="startEditBtn"><span class="material-symbols-outlined" style="font-size:18px">edit</span> Edit Profil</button>
          </div>
        </div>
      </div>`;
    document.getElementById('avatarWrap')?.addEventListener('click', openAvatarPicker);
    document.getElementById('startEditBtn')?.addEventListener('click', () => enterEditMode(user));
    if (profileCards) {
      try {
        const allUsers = JSON.parse(localStorage.getItem('users')) || [];
        const liked = JSON.parse(localStorage.getItem('likedAlbums')) || [];
        profileCards.innerHTML = `
          <div class="profile-stats" id="profileStats">
            <div class="stat-card"><div class="stat-card-icon"><span class="material-symbols-outlined">people</span></div><div><div class="stat-card-val">${allUsers.length}</div><div class="stat-card-label">Pengguna Terdaftar</div></div></div>
            <div class="stat-card"><div class="stat-card-icon"><span class="material-symbols-outlined">favorite</span></div><div><div class="stat-card-val">${liked.length}</div><div class="stat-card-label">Album Disukai</div></div></div>
          </div>`;
        requestAnimationFrame(() => document.querySelectorAll('.stat-card').forEach(el => el.classList.add('visible')));
      } catch {}
    }
    initParticles(profileHero);
  }

  function enterEditMode(user) {
    if (!profileHero) return;
    isEditMode = true; selectedAvatar = user.avatar || '';
    profileHero.innerHTML = `
      <div class="profile-hero-bg"></div>
      <div class="profile-hero-content">
        <div class="profile-avatar-wrap" id="avatarWrap">
          <div class="profile-avatar" id="editAvatarPreview">
            ${user.avatar
              ? (user.avatar.startsWith('data:') ? `<img src="${user.avatar}" alt="Avatar">` : `<div class="avatar-placeholder">${user.avatar.replace('icon:', '')}</div>`)
              : `<div class="avatar-placeholder" style="font-size:20px;color:#fff">${getDefaultAvatar(user.name)}</div>`}
          </div>
          <div class="profile-avatar-overlay"><span class="material-symbols-outlined">photo_camera</span></div>
        </div>
        <div class="profile-info">
          <div class="profile-form">
            <div class="form-row"><label>Nama Lengkap</label><input type="text" id="editName" value="${user.name || ''}" /></div>
            <div class="form-row"><label>Bio</label><textarea id="editBio">${user.bio || ''}</textarea></div>
            <div class="form-row-inline">
              <div class="form-row"><label>No. Telepon</label><input type="text" id="editPhone" value="${user.phone || ''}" /></div>
              <div class="form-row"><label>Jenis Kelamin</label><select id="editGender"><option value="Laki-laki" ${user.gender === 'Laki-laki' ? 'selected' : ''}>Laki-laki</option><option value="Perempuan" ${user.gender === 'Perempuan' ? 'selected' : ''}>Perempuan</option></select></div>
            </div>
            <div class="form-row"><label>Tanggal Lahir</label><input type="text" value="${formatDate(user)}" disabled style="opacity:0.4" /></div>
            <div class="form-row"><label>Instagram</label><input type="text" id="editIg" value="${user.socialIg || ''}" placeholder="username" /></div>
            <div class="form-row"><label>GitHub</label><input type="text" id="editGh" value="${user.socialGh || ''}" placeholder="username" /></div>
            <div class="form-row"><label>WhatsApp</label><input type="text" id="editWa" value="${user.socialWa || ''}" placeholder="62812..." /></div>
            <div class="form-actions">
              <button class="profile-edit-btn" id="saveProfileBtn"><span class="material-symbols-outlined" style="font-size:18px">check</span> Simpan</button>
              <button class="profile-edit-btn secondary" id="cancelEditBtn">Batal</button>
            </div>
          </div>
        </div>
      </div>`;
    document.getElementById('avatarWrap')?.addEventListener('click', openAvatarPicker);
    document.getElementById('saveProfileBtn')?.addEventListener('click', () => saveProfile(user));
    document.getElementById('cancelEditBtn')?.addEventListener('click', () => renderProfileView(user));
  }

  function saveProfile(user) {
    const name = document.getElementById('editName')?.value.trim();
    if (!name || name.length < 3) { if (window.showToast) showToast('Nama minimal 3 karakter', 'error'); return; }
    user.name = name;
    user.bio = document.getElementById('editBio')?.value.trim() || '';
    user.phone = document.getElementById('editPhone')?.value.trim() || '';
    user.gender = document.getElementById('editGender')?.value || '';
    user.socialIg = document.getElementById('editIg')?.value.trim() || '';
    user.socialGh = document.getElementById('editGh')?.value.trim() || '';
    user.socialWa = document.getElementById('editWa')?.value.trim() || '';
    if (selectedAvatar) user.avatar = selectedAvatar;
    saveUser(user);
    updateLoggedInUser(user);
    if (window.showToast) showToast('Profil berhasil diperbarui!', 'success');
    if (window.updateNavbarAvatar) window.updateNavbarAvatar();
    renderProfileView(user);
  }

  function openAvatarPicker() {
    avatarModal?.classList.remove('hidden');
    avatarGrid?.querySelectorAll('.avatar-option').forEach(btn => {
      btn.classList.remove('selected');
      if (selectedAvatar === 'icon:' + btn.dataset.icon) btn.classList.add('selected');
      btn.onclick = () => {
        avatarGrid.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedAvatar = 'icon:' + btn.dataset.icon;
        updateAvatarPreview(selectedAvatar);
        avatarModal?.classList.add('hidden');
      };
    });
  }

  avatarFileInput?.addEventListener('change', function () {
    const file = this.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) { selectedAvatar = e.target.result; updateAvatarPreview(selectedAvatar); avatarModal?.classList.add('hidden'); };
    reader.readAsDataURL(file);
  });

  function updateAvatarPreview(src) {
    const preview = document.getElementById('editAvatarPreview');
    if (!preview) return;
    if (src.startsWith('data:')) preview.innerHTML = `<img src="${src}" alt="Avatar">`;
    else if (src.startsWith('icon:')) preview.innerHTML = `<div class="avatar-placeholder">${src.replace('icon:', '')}</div>`;
  }

  function initParticles(container) {
    if (!container) return;
    const existing = container.querySelector('.profile-particles');
    if (existing) existing.remove();
    const wrap = document.createElement('div');
    wrap.className = 'profile-particles';
    const notes = ['♩','♪','♫','♬'];
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('span');
      p.className = 'profile-particle';
      p.textContent = notes[i % notes.length];
      p.style.left = (5 + Math.random() * 90) + '%';
      p.style.fontSize = (10 + Math.random() * 16) + 'px';
      p.style.animationDuration = (6 + Math.random() * 8) + 's';
      p.style.animationDelay = (Math.random() * 4) + 's';
      wrap.appendChild(p);
    }
    container.appendChild(wrap);
  }

  if (loggedInUser) {
    try {
      const session = JSON.parse(loggedInUser);
      const user = getUserByEmail(session.email);
      if (user) { renderProfileView(user); tabProfileBtn?.click(); }
      else { tabAboutBtn?.click(); }
    } catch { tabAboutBtn?.click(); }
  } else {
    tabAboutBtn?.click();
  }
  }

  window.pageInit = window.pageInit || {};
  window.pageInit['/html/about.html'] = init;

  document.addEventListener('DOMContentLoaded', init);
})();
