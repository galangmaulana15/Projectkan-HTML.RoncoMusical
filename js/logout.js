document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = localStorage.getItem("loggedInUser");
  const navLogin = document.getElementById("navLogin");
  const navUser = document.getElementById("navUser");
  const logoutBtn = document.getElementById("logoutBtn");
  const greeting = document.getElementById("userGreeting");
  const avatar = document.getElementById("userAvatar");

  if (loggedInUser) {
    if (navLogin) navLogin.classList.add("hidden");
    if (navUser) navUser.classList.remove("hidden");
    try {
      const user = JSON.parse(loggedInUser);
      if (greeting && user.name) {
        greeting.textContent = `Halo, ${user.name.split(" ")[0]}`;
      }
      if (avatar && user.name) {
        const initials = user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
        avatar.textContent = initials;
      }
    } catch {}
  } else {
    if (navLogin) navLogin.classList.remove("hidden");
    if (navUser) navUser.classList.add("hidden");
  }

  window.updateNavbarAvatar = function () {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const avatar = document.getElementById('userAvatar');
    if (!loggedInUser || !avatar) return;
    try {
      const user = JSON.parse(loggedInUser);
      if (user.avatar && user.avatar.startsWith('data:')) {
        avatar.style.background = 'none';
        avatar.innerHTML = '<img src="' + user.avatar + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover">';
      } else if (user.avatar && user.avatar.startsWith('icon:')) {
        avatar.style.background = 'linear-gradient(135deg,#06c1db,#0090b3)';
        avatar.textContent = user.avatar.replace('icon:', '');
        avatar.style.fontSize = '16px';
      } else {
        avatar.style.background = 'linear-gradient(135deg,#06c1db,#0090b3)';
        avatar.innerHTML = user.name ? user.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) : 'U';
      }
    } catch {}
  };
  window.updateNavbarAvatar();

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => { navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => { navLinks.classList.remove("open"); });
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      showConfirmModal("Apakah Anda yakin ingin keluar?", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "/index.html";
      });
    });
  }
});

function showConfirmModal(message, onConfirm) {
  const existing = document.getElementById("confirmModalOverlay");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "confirmModalOverlay";
  overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.6);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 0.25s ease;';
  overlay.innerHTML = '<div style="background:#1a1a1a;border:1px solid rgba(255,255,255,0.04);border-radius:16px;padding:28px 32px;max-width:360px;width:90%;text-align:center;transform:scale(0.9);transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1)"><p style="font-size:15px;color:rgba(255,255,255,0.7);margin-bottom:24px;line-height:1.5">' + message + '</p><div style="display:flex;gap:10px;justify-content:center"><button id="confirmCancel" style="padding:10px 24px;border-radius:10px;border:1px solid rgba(255,255,255,0.06);background:transparent;color:rgba(255,255,255,0.4);font-size:13px;font-weight:600;cursor:pointer;transition:all 0.3s ease">Batal</button><button id="confirmOk" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#ff009d,#cc007a);color:#fff;font-size:13px;font-weight:600;cursor:pointer;transition:all 0.3s ease">Ya, Keluar</button></div></div>';
  document.body.appendChild(overlay);
  requestAnimationFrame(() => { overlay.style.opacity = '1'; overlay.querySelector('div') && (overlay.querySelector('div').style.transform = 'scale(1)'); });

  overlay.addEventListener('click', e => { if (e.target === overlay) closeConfirm(); });
  document.getElementById('confirmCancel').addEventListener('click', closeConfirm);
  document.getElementById('confirmOk').addEventListener('click', () => { closeConfirm(); if (onConfirm) onConfirm(); });
  document.addEventListener('keydown', keyHandler);

  function closeConfirm() {
    overlay.style.opacity = '0';
    if (overlay.querySelector('div')) overlay.querySelector('div').style.transform = 'scale(0.9)';
    document.removeEventListener('keydown', keyHandler);
    setTimeout(() => overlay.remove(), 250);
  }
  function keyHandler(e) { if (e.key === 'Escape') closeConfirm(); }
}


