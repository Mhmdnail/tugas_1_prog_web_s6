/* ============================================================
   SITTA UT — Sidebar Builder
   ============================================================ */
function buildSidebar(activePage) {
  const pages = [
    { id: 'dashboard.html', icon: '🏠', label: 'Dashboard' },
    { id: 'stok.html',      icon: '📦', label: 'Informasi Bahan Ajar' },
    { id: 'tracking.html',  icon: '🚚', label: 'Tracking Pengiriman' },
  ];

  const pagesHtml = pages.map(p => `
    <a class="nav-item ${activePage === p.id ? 'active' : ''}" href="${p.id}" data-page="${p.id}">
      <span class="nav-icon">${p.icon}</span>
      <span>${p.label}</span>
    </a>
  `).join('');

  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <div class="logo-icon">📚</div>
      <div class="brand-text">
        <strong>SITTA UT</strong>
        <span>Universitas Terbuka</span>
      </div>
    </div>

    <div class="nav-section">
      <div class="nav-label">Menu Utama</div>
      ${pagesHtml}
      <div class="nav-dropdown" id="dropdown-laporan">
        <div class="nav-item" style="cursor:pointer">
          <span class="nav-icon">📊</span>
          <span style="flex:1">Laporan</span>
          <span class="chevron">▾</span>
        </div>
        <div class="nav-sub">
          <a class="nav-item ${activePage==='monitoring.html'?'active':''}" href="monitoring.html">Progress DO Bahan Ajar</a>
          <a class="nav-item ${activePage==='rekap.html'?'active':''}" href="rekap.html">Rekap Bahan Ajar</a>
        </div>
      </div>
      <a class="nav-item ${activePage==='histori.html'?'active':''}" href="histori.html" data-page="histori.html">
        <span class="nav-icon">🕐</span>
        <span>Histori Transaksi</span>
      </a>
    </div>

    <div class="sidebar-footer">
      <div class="user-info" onclick="confirmLogout()">
        <div class="user-avatar" id="sidebar-avatar">A</div>
        <div class="user-text">
          <strong id="sidebar-user-name">Loading...</strong>
          <span id="sidebar-user-role">—</span>
        </div>
        <span style="margin-left:auto;font-size:14px;color:var(--gray-500)">🚪</span>
      </div>
    </div>
  </aside>
  <div class="sidebar-overlay" id="sidebar-overlay"></div>
  `;
}

function buildTopbar(title) {
  return `
  <header class="topbar">
    <div class="topbar-left">
      <button class="hamburger" id="hamburger">☰</button>
      <span class="page-title">${title}</span>
    </div>
    <div class="topbar-right">
      <span class="topbar-greeting" id="topbar-greeting"></span>
      <button class="icon-btn" title="Notifikasi">🔔</button>
    </div>
  </header>
  `;
}

function confirmLogout() {
  if (confirm('Yakin ingin keluar dari SITTA UT?')) logout();
}

function injectLayout(activePage, title, contentHtml) {
  if (!requireAuth()) return;
  document.body.innerHTML = `
    <div id="toast-container"></div>
    <div class="layout">
      ${buildSidebar(activePage)}
      <div class="main">
        ${buildTopbar(title)}
        <div class="page-content">
          ${contentHtml}
        </div>
      </div>
    </div>
  `;
  // Re-init shared JS after DOM rebuilt
  initSidebar();
  setActiveNav();
  initDropdowns();
  populateSidebarUser();
}
