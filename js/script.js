/* ============================================================
   SITTA UT — Shared Script
   ============================================================ */

// ── Toast Notification ──────────────────────────────────────
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container') || createToastContainer();
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '📢'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(60px)';
    toast.style.transition = 'all .3s';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
function createToastContainer() {
  const c = document.createElement('div'); c.id = 'toast-container';
  document.body.appendChild(c); return c;
}

// ── Modal ────────────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
});

// ── Session ──────────────────────────────────────────────────
function getSession() {
  try { return JSON.parse(sessionStorage.getItem('sitta_user')); } catch { return null; }
}
function setSession(user) {
  sessionStorage.setItem('sitta_user', JSON.stringify(user));
}
function clearSession() {
  sessionStorage.removeItem('sitta_user');
}
function requireAuth() {
  if (!getSession()) { window.location.href = 'index.html'; return false; }
  return true;
}
function logout() {
  clearSession();
  window.location.href = 'index.html';
}

// ── Greeting ─────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat Pagi';
  if (h < 15) return 'Selamat Siang';
  if (h < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

// ── Format Date ──────────────────────────────────────────────
function formatDate(str) {
  const d = new Date(str);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
}

// ── Sidebar Toggle (mobile) ───────────────────────────────────
function initSidebar() {
  const hamburger = document.getElementById('hamburger');
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('sidebar-overlay');
  if (!hamburger || !sidebar) return;
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay && overlay.classList.toggle('active');
  });
  overlay && overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  });
}

// ── Nav Active State ─────────────────────────────────────────
function setActiveNav() {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

// ── Nav Dropdown ─────────────────────────────────────────────
function initDropdowns() {
  document.querySelectorAll('.nav-dropdown > .nav-item').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.closest('.nav-dropdown').classList.toggle('open');
    });
  });
}

// ── Populate User Info in Sidebar ────────────────────────────
function populateSidebarUser() {
  const user = getSession();
  if (!user) return;
  const nameEl   = document.getElementById('sidebar-user-name');
  const roleEl   = document.getElementById('sidebar-user-role');
  const avatarEl = document.getElementById('sidebar-avatar');
  if (nameEl) nameEl.textContent = user.nama;
  if (roleEl) roleEl.textContent = user.role;
  if (avatarEl) avatarEl.textContent = user.nama.charAt(0).toUpperCase();
  const greetEl = document.getElementById('topbar-greeting');
  if (greetEl) greetEl.innerHTML = `${getGreeting()}, <strong>${user.nama.split(' ')[0]}</strong> 👋`;
}

// ── Init all shared functionality ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  setActiveNav();
  initDropdowns();
  populateSidebarUser();
});
