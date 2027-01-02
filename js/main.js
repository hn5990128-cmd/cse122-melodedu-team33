(function () {
  const themeKey = 'MELODEDU_THEME';
  const inPages = location.pathname.replace(/\\/g, '/').includes('/pages/');
  const root = inPages ? '../' : '';
  const icons = {
    wave: 'M2 10v4m4-9v14m4-17v20m4-17v14m4-12v10m4-7v4',
    sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
    person: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
    menu: 'M3 5h18M3 12h18M3 19h18',
    close: 'm5 5 14 14M19 5 5 19',
    piano: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm3 0v16m5-16v16m5-16v16M6 5v7h2V5M16 5v7h2V5',
    keyboard: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm2 4h.1m3.9 0h.1m4 0h.1m4 0h.1M6 12h.1m3.9 0h.1m4 0h.1m4 0h.1M8 15.5h8',
    arrow: 'M3 12h17m-7-7 7 7-7 7',
    down: 'm6 9 6 6 6-6',
    play: 'M6 3.5 20 12 6 20.5Z',
    stop: 'M5 5h14v14H5Z',
    next: 'M4 5 15 12 4 19ZM19 5v14',
    back: 'M20 5 9 12l11 7ZM5 5v14',
    volume: 'M2 9h4l5-4v14l-5-4H2ZM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14',
    mute: 'M2 9h4l5-4v14l-5-4H2Zm14 0 6 6m0-6-6 6',
    sliders: 'M3 6h9m4 0h5M3 12h3m4 0h11M3 18h11m4 0h3M16 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-6-4-2 6-6 2 2-6Z',
    headphones: 'M3 14v-2a9 9 0 0 1 18 0v2m-18 0q0-2 2-2h3v9H5q-2 0-2-2ZM21 14q0-2-2-2h-3v9h3q2 0 2-2Z',
    book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v15',
    shield: 'M12 2Q8 5 3 5v6q0 6 9 11 9-5 9-11V5q-5 0-9-3ZM8 12l3 3 5-6',
    grid: 'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
    music: 'M9 17V5l12-2v12M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 9l12-2',
    feedback: 'M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM7 9h10M7 13h7',
    users: 'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2q0-5 5-5h6q5 0 5 5v2m0-18a4 4 0 0 1 0 8m1 3q3 1 3 6',
    chart: 'M4 4v16h17M9 16V9m5 7V4m5 12v-5',
    check: 'M8 3h8v4H8ZM6 5H4v16h16V5h-2M8 13l3 3 5-5',
    bell: 'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3ZM10 20a2 2 0 0 0 4 0M12 2v1',
    enter: 'M14 3h6v18h-6m-4-14 5 5-5 5M3 12h12',
    lab: 'M8 3h8m-6 0v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3M7 14h10'
  };
  function icon(name) {
    const solid = ['play','stop','next','back'].includes(name);
    return `<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="${solid ? 'currentColor' : 'none'}" aria-hidden="true"><path d="${icons[name] || icons.wave}"/></svg>`;
  }
  function setIconButton(button, name, label) {
    button.innerHTML = icon(name);
    button.title = label;
    button.setAttribute('aria-label', label);
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[char]));
  }
  function applyTheme(theme) {
    const dark = theme !== 'light';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('.theme-switch').forEach((button) => {
      setIconButton(button, dark ? 'sun' : 'moon', dark ? 'Dùng giao diện sáng' : 'Dùng giao diện tối');
    });
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(themeKey, next);
    applyTheme(next);
    window.dispatchEvent(new Event('melod-theme'));
  }
  applyTheme(localStorage.getItem(themeKey));

  const spaces = {
    visitor: ['Khách', [
      ['visitor-music-overview','compass','Khám phá khóa học'],
      ['visitor-song-preview','headphones','Nghe thử nhạc'],
      ['visitor-music-feedback','feedback','Đề xuất & góp ý']
    ]],
    student: ['Học sinh', [
      ['student-dashboard','grid','Góc học tập'],
      ['student-note-piano','piano','Phòng đàn'],
      ['student-song-library','music','Thư viện nhạc'],
      ['student-listening-test','headphones','Luyện nghe & gõ nhịp']
    ]],
    teacher: ['Giáo viên', [
      ['teacher-dashboard','grid','Tổng quan lớp học'],
      ['teacher-theory-manage','book','Bài giảng nhạc lý'],
      ['teacher-song-manage','music','Quản lý bài hát'],
      ['teacher-listening-grading','check','Chấm bài & phản hồi'],
      ['teacher-class-analysis','chart','Phân tích lớp']
    ]],
    admin: ['Quản trị viên', [
      ['admin-dashboard','grid','Tổng quan hệ thống'],
      ['admin-user-management','users','Tài khoản & lớp'],
      ['admin-catalog-config','sliders','Danh mục âm nhạc']
    ]]
  };
  const utilities = [
    ['notifications','bell','Thông báo'],
    ['profile','person','Hồ sơ cá nhân'],
    ['settings','sliders','Cài đặt']
  ];
  const page = location.pathname.split('/').pop().split('.')[0];
  let session = MelodAPI.sessionUser();
  const pageRole = Object.keys(spaces).find(key => page.startsWith(key + '-'));
  if (!session && pageRole === 'visitor') {
    MelodAPI.enterGuest();
    session = MelodAPI.sessionUser();
  }
  const protectedPage = inPages && !['login','register','forgot-password','403','404'].includes(page);
  if (protectedPage && (!session || (pageRole && pageRole !== 'visitor' && session.role !== pageRole))) {
    document.documentElement.hidden = true;
    document.addEventListener('DOMContentLoaded', event => event.stopImmediatePropagation(), true);
    const target = session && session.role !== 'visitor' ? '403.html' : 'login.html';
    location.replace(target + '?next=' + encodeURIComponent(page + '.html'));
    return;
  }

  function mountShell() {
    const shell = document.getElementById('app-shell');
    if (!shell) return;
    const user = session;
    const role = pageRole || user.role;
    const [roleName, links] = spaces[role];
    function navLink([file, glyph, label]) {
      const active = page === file;
      return `<a class="nav-link${active ? ' active' : ''}" href="${file}.html" ${active ? 'aria-current="page"' : ''}>${icon(glyph)}${label}</a>`;
    }

    const content = Array.from(shell.childNodes);
    shell.classList.add('app-shell');
    shell.innerHTML = `
      <a class="skip-link" href="#pageMainContent">Đến nội dung chính</a>
      <div class="sidebar-curtain" hidden></div>
      <aside class="hud-sidebar" id="hudSidebar">
        <a href="../index.html" class="sidebar-brand wordmark">
          <img src="../assets/mark.svg" width="34" height="34" alt=""><span>Melod<b>Edu</b></span>
        </a>
        <nav class="sidebar-nav" aria-label="Điều hướng chính">
          ${user.role === 'visitor' ? `<div class="flex-gap mb-3">
            <a href="login.html" class="btn btn-sm btn-outline" style="flex:1">Đăng nhập</a>
            <a href="register.html" class="btn btn-sm btn-cyber" style="flex:1">Đăng ký</a>
          </div>` : ''}
          <div class="nav-section-label">${roleName}</div>
          ${links.map(navLink).join('')}
          <div class="nav-section-label">Tài khoản</div>
          ${utilities.map(navLink).join('')}
          ${navLink(['roles','users','Chọn vai trò'])}
          <button type="button" class="btn btn-sm btn-ghost" id="signOut">${icon('enter')} ${user.role === 'visitor' ? 'Thoát chế độ khách' : 'Đăng xuất'}</button>
        </nav>
        <div class="sidebar-footer">${icon('wave')} MelodEdu 2099 · BTL-33</div>
      </aside>
      <div class="app-main">
        <header class="hud-topbar">
          <div class="topbar-left">
            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-controls="hudSidebar" aria-expanded="false" aria-label="Mở menu">${icon('menu')}</button>
            <a class="crumb" href="../index.html">Trang chủ</a><span class="crumb">/</span>
            <span class="crumb">${roleName}</span>
          </div>
          <div class="topbar-right">
            <a class="role-switcher-select" href="roles.html">Chọn vai trò</a>
            <button class="icon-btn theme-switch" id="themeToggleBtn" aria-label="Đổi giao diện"></button>
            <a class="icon-btn" href="notifications.html" title="Thông báo" aria-label="Thông báo">
              ${icon('bell')}<span class="badge-dot" id="unread" hidden></span>
            </a>
            <a href="profile.html" class="user-pill" title="Hồ sơ cá nhân">
              <span class="avatar-circle">${escapeHTML(user.avatar || 'ME')}</span>
              <span class="user-name-text">${escapeHTML(user.fullName)}</span>
            </a>
          </div>
        </header>
        <main class="page-container" id="pageMainContent"></main>
      </div>
    `;
    document.getElementById('pageMainContent').append(...content);
    function showSidebar(open) {
      document.getElementById('hudSidebar').classList.toggle('open', open);
      document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', String(open));
      shell.querySelector('.sidebar-curtain').hidden = !open;
    }
    document.getElementById('mobileMenuBtn').onclick = () => showSidebar(true);
    shell.querySelector('.sidebar-curtain').onclick = () => showSidebar(false);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        showSidebar(false);
        document.querySelector('.modal-backdrop.open')?.classList.remove('open');
      }
    });
    refreshBadge();
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) location.reload();
  });
  function refreshBadge() {
    const badge = document.getElementById('unread');
    if (badge) badge.hidden = !MelodAPI.hasUnread();
  }
  function toast(message, type = 'info') {
    let stack = document.getElementById('toastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toastStack';
      stack.className = 'toast-stack';
      stack.setAttribute('role', 'status');
      document.body.append(stack);
    }
    const item = document.createElement('div');
    item.className = 'toast-item ' + type;
    item.textContent = message;
    stack.append(item);
    setTimeout(() => item.remove(), 3500);
    return item;
  }

  function mountStateSimulator() {
    const mode = MelodAPI.getSimState();
    const labels = { normal:'Chuẩn', loading:'Đang tải', empty:'Rỗng', error:'Lỗi API' };
    const dock = document.createElement('div');
    dock.id = 'simDock';
    dock.className = 'sim-dock';
    dock.innerHTML = `
      <button class="sim-dock-header" id="simDockToggle" aria-expanded="false" title="Thử các trạng thái dữ liệu">
        ${icon('lab')} <span>${mode === 'normal' ? 'Demo' : labels[mode]}</span>
      </button>
      <div class="sim-dock-body">
        <strong>Giả lập dữ liệu</strong>
        <div class="flex-gap">
          ${Object.entries(labels).map(([key,label]) => `<button class="btn btn-sm ${key === mode ? 'btn-cyber' : 'btn-ghost'}" data-sim="${key}">${label}</button>`).join('')}
        </div>
        <button class="btn btn-sm btn-outline" id="simResetDbBtn">Khôi phục dữ liệu gốc</button>
      </div>`;
    document.body.append(dock);
    const toggle = document.getElementById('simDockToggle');
    function expand(open) {
      dock.classList.toggle('expanded', open);
      toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.onclick = () => expand(!dock.classList.contains('expanded'));
    document.addEventListener('click', (event) => {
      if (!dock.contains(event.target)) expand(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') expand(false);
    });
    dock.querySelectorAll('[data-sim]').forEach((button) => {
      button.onclick = () => {
        MelodAPI.setSimState(button.dataset.sim);
        location.reload();
      };
    });
    document.getElementById('simResetDbBtn').onclick = resetDemo;
  }
  async function resetDemo() {
    if (!confirm('Khôi phục dữ liệu mẫu? Những thay đổi, tài khoản đăng ký và bài luyện tập đã lưu trên trình duyệt này sẽ bị xóa.')) return;
    await MelodAPI.resetDB();
    location.reload();
  }

  function action(handler) {
    return async function handleAction(event) {
      const control = event.submitter || event.currentTarget;
      if (event.type === 'submit') event.preventDefault();
      if (control.disabled) return;
      control.disabled = true;
      try {
        await handler.call(this, event);
      } catch (error) {
        toast(error.message || 'Không lưu được dữ liệu. Vui lòng thử lại.', 'error');
      } finally {
        control.disabled = false;
      }
    };
  }
  function renderLoading(container, count = 3) {
    if (!container) return;
    container.innerHTML = `<div aria-busy="true"><div class="eyebrow mb-3">Đang tải dữ liệu…</div>${('<div class="hud-card mb-3"><div class="skeleton-line"></div><div class="skeleton-line"></div></div>').repeat(count)}</div>`;
  }
  function renderEmpty(container, title = 'Chưa có dữ liệu', detail = 'Không tìm thấy bản ghi phù hợp.', action = '') {
    if (!container) return;
    container.innerHTML = `<div class="state-box">${icon('music')}<h3>${escapeHTML(title)}</h3><p>${escapeHTML(detail)}</p>${action || (MelodAPI.getSimState() === 'empty' ? '<button class="btn btn-outline btn-sm" data-restore>Hiện dữ liệu chuẩn</button>' : '')}</div>`;
  }
  function renderError(container, message = 'Không thể tải dữ liệu', retry) {
    if (!container) return;
    container.innerHTML = `<div class="state-box" role="alert">${icon('lab')}<h3>Không thể tải dữ liệu</h3><p>${escapeHTML(message)}</p>
      <div class="flex-gap" style="justify-content:center">
        <button class="btn btn-cyber btn-sm" data-retry>Thử lại</button>
        <button class="btn btn-ghost btn-sm" data-restore>Tắt giả lập lỗi</button>
      </div></div>`;
    container.querySelector('[data-retry]').onclick = () => retry ? retry() : location.reload();
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (protectedPage) document.body.hidden = false;
    mountShell();
    document.getElementById('signOut')?.addEventListener('click', event => {
      event.preventDefault();
      MelodAPI.logout();
      location.replace(root + 'index.html');
    });
    const guestEntry = document.getElementById('enterGuest');
    if (!inPages && guestEntry) {
      guestEntry.href = 'pages/roles.html';
      if (session) guestEntry.textContent = 'Chọn vai trò';
      guestEntry.onclick = () => MelodAPI.enterGuest();
      if (session) {
        if (session.role !== 'visitor') {
          const entry = document.querySelector('.site-actions .entry-link');
          entry.textContent = 'Tài khoản';
          entry.href = 'pages/roles.html';
        }
        const exit = document.querySelector('.site-actions .signup-link');
        exit.textContent = session.role === 'visitor' ? 'Thoát khách' : 'Đăng xuất';
        exit.href = 'index.html';
        exit.onclick = () => MelodAPI.logout();
      }
    }
    if (page === 'roles') {
      document.getElementById('sessionName').textContent = session.role === 'visitor' ? 'Chế độ khách' : session.fullName + ' · ' + spaces[session.role][0];
      document.getElementById('switchAccount').textContent = session.role === 'visitor' ? 'Đăng nhập' : 'Đổi tài khoản';
      document.getElementById('signOut').textContent = session.role === 'visitor' ? 'Thoát khách' : 'Đăng xuất';
      for (const card of document.querySelectorAll('.role-space')) {
        const file = card.getAttribute('href');
        const role = file.split('-')[0];
        const hint = document.createElement('div');
        hint.className = 'form-tip mt-3';
        if (role === session.role || role === 'visitor') {
          hint.textContent = 'Vào ngay →';
          hint.style.color = 'var(--accent)';
        } else {
          card.href = 'login.html?next=' + encodeURIComponent(file);
          hint.textContent = 'Cần tài khoản ' + spaces[role][0].toLowerCase();
        }
        card.append(hint);
      }
      document.body.hidden = false;
    }
    if (session?.role === 'admin' && protectedPage) mountStateSimulator();
    const reset = document.getElementById('resetAllDbBtn');
    if (reset && session?.role !== 'admin') reset.hidden = true;
    document.querySelectorAll('[data-icon]').forEach((el) => el.innerHTML = icon(el.dataset.icon));
    applyTheme(localStorage.getItem(themeKey));
    document.querySelectorAll('.theme-switch').forEach((el) => el.onclick = toggleTheme);
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-restore]')) {
        MelodAPI.setSimState('normal');
        location.reload();
      }
    });
    document.querySelectorAll('label.form-label:not([for])').forEach((label) => {
      const field = label.parentElement.querySelector('input,select,textarea');
      if (field?.id) label.htmlFor = field.id;
    });
    if (!document.getElementById('melodChatScript')) {
      const chatScript = document.createElement('script');
      chatScript.id = 'melodChatScript';
      chatScript.src = root + 'js/chatbot.js?v=ai5';
      document.body.append(chatScript);
    }
  });
  window.MelodUI = {
    toast, toggleTheme, renderLoading, renderEmpty, renderError, escapeHTML,
    icon, setIconButton, refreshBadge, resetDemo, action
  };
})();
