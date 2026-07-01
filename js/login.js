const form = document.getElementById("loginForm");
const msg = document.getElementById("loginMsg");
const pwInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleLoginPassword");

if (toggleBtn && pwInput) {
  toggleBtn.addEventListener("click", () => {
    const isPassword = pwInput.type === "password";
    pwInput.type = isPassword ? "text" : "password";
    toggleBtn.textContent = isPassword ? "visibility" : "visibility_off";
  });
}

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  msg.textContent = "";
  msg.className = "message";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    msg.textContent = "Email dan password harus diisi.";
    msg.className = "message error";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const hashed = await hashPassword(password);
  const user = users.find(u => u.email === email && (u.password === hashed || u.password === btoa(password)));

  if (user) {
    if (user.password === btoa(password)) {
      user.password = hashed;
      localStorage.setItem("users", JSON.stringify(users));
    }
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    const history = JSON.parse(localStorage.getItem("loginHistory")) || [];
    history.unshift({ email: user.email, name: user.name, timestamp: new Date().toISOString(), userAgent: navigator.userAgent });
    if (history.length > 20) history.length = 20;
    localStorage.setItem("loginHistory", JSON.stringify(history));

    msg.textContent = "Login berhasil! Mengarahkan...";
    msg.className = "message success";
    if (window.showToast) showToast("Selamat datang, " + user.name.split(" ")[0] + "!", "success");

    setTimeout(() => window.location.href = "/index.html", 1000);
  } else {
    msg.textContent = "Email atau password salah!";
    msg.className = "message error";
  }
});
