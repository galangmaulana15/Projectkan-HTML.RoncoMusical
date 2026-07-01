const form = document.getElementById("registerForm");
const msg = document.getElementById("registerMsg");
const pwInput = document.getElementById("regPassword");
const confirmInput = document.getElementById("regConfirmPassword");
const toggleBtn = document.getElementById("togglePassword");
const pwStrength = document.getElementById("pwStrength");
const daySelect = document.getElementById("regDay");
const yearSelect = document.getElementById("regYear");

for (let d = 1; d <= 31; d++) {
  const opt = document.createElement("option");
  opt.value = d;
  opt.textContent = d;
  daySelect.appendChild(opt);
}

const currentYear = new Date().getFullYear();
for (let y = currentYear; y >= currentYear - 80; y--) {
  const opt = document.createElement("option");
  opt.value = y;
  opt.textContent = y;
  yearSelect.appendChild(opt);
}

toggleBtn.addEventListener("click", () => {
  const isPassword = pwInput.type === "password";
  pwInput.type = isPassword ? "text" : "password";
  toggleBtn.textContent = isPassword ? "visibility" : "visibility_off";
});

pwInput.addEventListener("input", () => {
  const val = pwInput.value;
  const bars = pwStrength.querySelectorAll(".bar");
  bars.forEach(b => { b.className = "bar"; });

  if (!val) return;

  let score = 0;
  if (val.length >= 8) score++;
  if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score++;
  if (/\d/.test(val)) score++;
  if (/[^a-zA-Z0-9]/.test(val)) score++;

  if (score === 1) {
    bars[0].classList.add("active", "weak");
  } else if (score === 2) {
    bars[0].classList.add("active", "weak");
    bars[1].classList.add("active", "weak");
  } else if (score === 3) {
    bars[0].classList.add("active", "medium");
    bars[1].classList.add("active", "medium");
    bars[2].classList.add("active", "medium");
  } else if (score >= 4) {
    bars[0].classList.add("active", "strong");
    bars[1].classList.add("active", "strong");
    bars[2].classList.add("active", "strong");
    bars[3].classList.add("active", "strong");
  }
});

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

confirmInput.addEventListener('input', () => {
  const el = document.getElementById('pwMatchIndicator');
  if (!el) return;
  if (confirmInput.value.length > 0 && confirmInput.value === pwInput.value) {
    el.textContent = 'check_circle'; el.style.color = '#2ecc71';
  } else if (confirmInput.value.length > 0) {
    el.textContent = 'cancel'; el.style.color = '#e74c3c';
  } else {
    el.textContent = 'cancel'; el.style.color = 'rgba(255,255,255,0.15)';
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  msg.textContent = "";
  msg.className = "message";

  const email = document.getElementById("regEmail").value.trim();
  const name = document.getElementById("regName").value.trim();
  const day = document.getElementById("regDay").value;
  const month = document.getElementById("regMonth").value;
  const year = document.getElementById("regYear").value;
  const gender = document.getElementById("regGender").value;
  const password = pwInput.value;
  const confirm = confirmInput.value;
  const terms = document.getElementById("regTerms").checked;

  if (!email) {
    msg.textContent = "Email wajib diisi.";
    msg.className = "message error";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    msg.textContent = "Format email tidak valid.";
    msg.className = "message error";
    return;
  }

  if (name.length < 3) {
    msg.textContent = "Nama lengkap minimal 3 karakter.";
    msg.className = "message error";
    return;
  }

  if (!day || !month || !year) {
    msg.textContent = "Tanggal lahir harus diisi lengkap.";
    msg.className = "message error";
    return;
  }

  const birthDate = new Date(year, month - 1, day);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  if (age < 13) {
    msg.textContent = "Kamu harus berusia minimal 13 tahun untuk mendaftar.";
    msg.className = "message error";
    return;
  }

  if (password.length < 8) {
    msg.textContent = "Password minimal 8 karakter.";
    msg.className = "message error";
    return;
  }

  if (password !== confirm) {
    msg.textContent = "Konfirmasi password tidak cocok.";
    msg.className = "message error";
    return;
  }

  if (!terms) {
    msg.textContent = "Harus menyetujui Syarat & Ketentuan.";
    msg.className = "message error";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const emailExists = users.find((user) => user.email === email);
  if (emailExists) {
    msg.textContent = "Email sudah terdaftar!";
    msg.className = "message error";
    return;
  }

  users.push({
    email,
    name,
    day: parseInt(day),
    month: parseInt(month),
    year: parseInt(year),
    gender,
    password: await hashPassword(password),
  });

  localStorage.setItem("users", JSON.stringify(users));

  msg.textContent = "Berhasil daftar! Mengarahkan ke login...";
  msg.className = "message success";

  form.reset();
  pwStrength.querySelectorAll(".bar").forEach(b => { b.className = "bar"; });

  if (window.showToast) showToast("Akun berhasil dibuat! 🎉", "success");
  launchConfetti();

  setTimeout(() => window.location.href = "/html/login.html", 1500);

function launchConfetti() {
  const colors = ['#06c1db','#ff009d','#2ecc71','#f1c40f','#8b00fd','#e74c3c'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.style.cssText = 'position:fixed;top:-10px;left:' + (Math.random() * 100) + 'vw;z-index:99999;width:' + (Math.random() * 8 + 4) + 'px;height:' + (Math.random() * 8 + 4) + 'px;background:' + colors[Math.floor(Math.random() * colors.length)] + ';border-radius:' + (Math.random() > 0.5 ? '50%' : '2px') + ';pointer-events:none;animation:confettiFall ' + (Math.random() * 2 + 1.5) + 's linear forwards;animation-delay:' + (Math.random() * 0.8) + 's;opacity:' + (Math.random() * 0.5 + 0.5);
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}
});
