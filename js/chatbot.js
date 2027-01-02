/**
 * MelodAI — Trợ giảng Nhạc lý & Hướng dẫn viên MelodEdu (Mobile & Desktop)
 * Tích hợp phát trực tiếp hợp âm & giai điệu trên Grand Piano Yamaha C5 (CyberAudio).
 */
(function () {
  if (document.getElementById('melodChatFab')) return;

  const CHAT_API_URL = 'https://melodedu-demo.pages.dev/api/chat';
  const STORAGE_KEY = 'MELODEDU_AI_CHAT_V1';
  const inPages = location.pathname.replace(/\\/g, '/').includes('/pages/');
  const rootPath = inPages ? '../' : '';
  const currentPage = (location.pathname.split('/').pop() || 'index').split('.')[0] || 'index';

  // Scoped styles matching Cyber-Synth 2099 Dark & Light themes
  const style = document.createElement('style');
  style.textContent = `
    .melod-chat-fab {
      position: fixed;
      right: 18px;
      bottom: calc(18px + env(safe-area-inset-bottom, 0px));
      z-index: 420;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 11px 16px;
      border-radius: 999px;
      border: 1px solid var(--neon-cyan);
      background: linear-gradient(135deg, var(--bg-panel-solid), var(--bg-elevated));
      color: var(--text-primary);
      font: 600 0.86rem var(--font-body);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42), var(--glow-cyan);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      touch-action: manipulation;
    }
    .melod-chat-fab.above-sim {
      bottom: calc(64px + env(safe-area-inset-bottom, 0px));
    }
    .melod-chat-fab:hover {
      transform: translateY(-2px);
      border-color: var(--neon-magenta);
    }
    .melod-chat-fab-orb {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, var(--neon-cyan), var(--neon-magenta));
      color: #050714;
      font-weight: 800;
      font-size: 0.82rem;
      flex-shrink: 0;
    }
    .melod-chat-panel {
      position: fixed;
      right: 18px;
      bottom: calc(74px + env(safe-area-inset-bottom, 0px));
      width: 392px;
      max-width: calc(100vw - 24px);
      height: min(600px, calc(100vh - 106px));
      z-index: 430;
      display: none;
      flex-direction: column;
      background: var(--bg-panel-solid);
      border: 1px solid var(--neon-cyan);
      border-radius: 18px;
      box-shadow: 0 20px 54px rgba(0, 0, 0, 0.58), var(--glow-cyan);
      overflow: hidden;
    }
    .melod-chat-panel.above-sim {
      bottom: calc(118px + env(safe-area-inset-bottom, 0px));
      height: min(560px, calc(100vh - 144px));
    }
    .melod-chat-panel.open {
      display: flex;
      animation: melodChatPop 0.18s ease-out;
    }
    @keyframes melodChatPop {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .melod-chat-head {
      padding: 13px 15px;
      background: var(--bg-elevated);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .melod-chat-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .melod-chat-title {
      font-size: 0.94rem;
      font-weight: 700;
      color: var(--text-primary);
      line-height: 1.25;
    }
    .melod-chat-sub {
      font: 500 0.7rem var(--font-mono);
      color: var(--neon-cyan);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .melod-chat-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--neon-lime);
      box-shadow: 0 0 8px var(--neon-lime);
    }
    .melod-chat-tools {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .melod-chat-iconbtn {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-input);
      color: var(--text-secondary);
      display: grid;
      place-items: center;
      cursor: pointer;
      font-size: 0.92rem;
    }
    .melod-chat-iconbtn:hover {
      color: var(--neon-cyan);
      border-color: var(--neon-cyan);
    }
    .melod-chat-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scroll-behavior: smooth;
    }
    .melod-msg {
      max-width: 90%;
      padding: 10px 13px;
      border-radius: 13px;
      font-size: 0.86rem;
      line-height: 1.58;
      word-wrap: break-word;
      overflow-wrap: anywhere;
    }
    .melod-msg-bot {
      align-self: flex-start;
      background: var(--bg-elevated);
      border: 1px solid var(--border-hud);
      color: var(--text-primary);
      border-bottom-left-radius: 4px;
    }
    .melod-msg-user {
      align-self: flex-end;
      background: linear-gradient(125deg, #27dbd0, #4cb8f5);
      color: #04101f;
      font-weight: 500;
      border-bottom-right-radius: 4px;
    }
    .melod-msg p + p, .melod-msg ul {
      margin-top: 7px;
    }
    .melod-msg ul {
      padding-left: 18px;
    }
    .melod-msg li + li {
      margin-top: 4px;
    }
    .melod-msg code {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--bg-input);
      color: var(--neon-cyan);
    }
    .melod-play-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 7px 6px 2px 0;
      padding: 6px 11px;
      border-radius: 999px;
      border: 1px solid var(--neon-cyan);
      background: var(--neon-cyan-dim);
      color: var(--neon-cyan);
      font: 600 0.76rem var(--font-body);
      cursor: pointer;
      transition: background 0.15s ease, transform 0.15s ease;
    }
    .melod-play-chip.is-chord {
      border-color: var(--neon-magenta);
      background: var(--neon-magenta-dim);
      color: var(--neon-magenta);
    }
    .melod-play-chip:hover {
      transform: translateY(-1px);
      filter: brightness(1.14);
    }
    .melod-chat-chips {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding: 8px 12px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-panel);
      scrollbar-width: thin;
    }
    .melod-chip-btn {
      flex-shrink: 0;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--border-hud);
      background: var(--bg-input);
      color: var(--text-secondary);
      font: 500 0.76rem var(--font-body);
      cursor: pointer;
      white-space: nowrap;
    }
    .melod-chip-btn:hover {
      color: var(--neon-cyan);
      border-color: var(--neon-cyan);
    }
    .melod-chat-form {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-elevated);
    }
    .melod-chat-input {
      flex: 1;
      min-width: 0;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-input);
      color: var(--text-primary);
      font: 400 16px/1.35 var(--font-body);
    }
    .melod-chat-input:focus {
      outline: none;
      border-color: var(--neon-cyan);
    }
    .melod-chat-send {
      padding: 9px 14px;
      border-radius: 10px;
      border: 0;
      background: linear-gradient(115deg, #42f0df, #69d9ff);
      color: #04101f;
      font: 700 0.85rem var(--font-body);
      cursor: pointer;
      flex-shrink: 0;
    }
    .melod-chat-send:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .melod-typing {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-style: italic;
    }
    .melod-chat-fab > * {
      pointer-events: none;
    }
    @media (max-width: 640px) {
      .melod-chat-panel {
        left: 10px;
        right: 10px;
        width: auto;
        max-width: none;
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: min(72dvh, 520px);
      }
      .melod-chat-panel.above-sim {
        bottom: calc(116px + env(safe-area-inset-bottom, 0px));
        height: min(66dvh, 470px);
      }
      .melod-chat-fab {
        right: 14px;
        bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        width: 48px;
        height: 48px;
        padding: 0;
        justify-content: center;
        border-radius: 50%;
      }
      .melod-chat-fab > span:last-child {
        display: none;
      }
      .melod-chat-fab-orb {
        width: 30px;
        height: 30px;
        font-size: 0.95rem;
      }
    }
  `;
  document.head.append(style);

  function getSuggestions() {
    if (currentPage.includes('piano')) {
      return [
        'Cách bấm hợp âm C - G - Am - F trên đàn?',
        'Thang âm Ngũ cung gồm những nốt nào?',
        'Phòng đàn có những tính năng gì?',
        'Hợp âm 7 (Cmaj7, Am7) cấu tạo ra sao?'
      ];
    }
    if (currentPage.includes('listening')) {
      return [
        'Mẹo nghe phân biệt Quãng 3 Trưởng và Quãng 5 Đúng?',
        'Vì sao phải gõ nhịp ít nhất 4 lần?',
        'Nốt La chuẩn 440 Hz có ý nghĩa gì?',
        'Cách giữ vững tốc độ BPM khi gõ phách?'
      ];
    }
    return [
      'Giới thiệu nhanh các tính năng của MelodEdu',
      'Hợp âm Đô trưởng và La thứ gồm nốt nào?',
      'Thang âm Ngũ cung trong bài Trống Cơm là gì?',
      'Khác nhau giữa Grand Piano và Pure Sine?'
    ];
  }

  const WELCOME_TEXT =
    'Xin chào! Mình là **MelodAI** — trợ giảng âm nhạc và hướng dẫn viên của **MelodEdu**.\n' +
    '- Hỏi chuyên sâu về **nhạc lý, hợp âm, quãng, thang âm, nhịp BPM** và bấm nghe trực tiếp trên **Grand Piano Yamaha C5**.\n' +
    '- Hỏi về **bài hát, bài giảng hoặc cách sử dụng** bất kỳ màn hình nào trên web. [CHORD: C4, E4, G4]';

  function loadHistory() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    return [];
  }

  function saveHistory(list) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-16)));
    } catch {}
  }

  let history = loadHistory();
  let busy = false;
  let chordTimers = [];

  function escapeHTML(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  async function ensureAudio() {
    if (window.CyberAudio) return window.CyberAudio;
    await new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = rootPath + 'js/audio.js?v=piano6';
      s.onload = resolve;
      s.onerror = resolve;
      document.body.append(s);
    });
    return window.CyberAudio;
  }

  async function playNotesFromChat(notesList, isChord) {
    const audio = await ensureAudio();
    if (!audio) return;
    chordTimers.forEach(clearTimeout);
    chordTimers = [];
    audio.stopSequence();

    const valid = notesList.filter((n) => audio.NOTE_TABLE && audio.NOTE_TABLE[n]);
    if (!valid.length) return;

    if (isChord) {
      valid.forEach((n, i) => {
        const key = 'chat-chord-' + i + '-' + n;
        audio.pressKey(n, key);
        chordTimers.push(setTimeout(() => audio.releaseKey(key), 1450));
      });
    } else {
      audio.playSequence(valid, 108);
    }
  }

  function formatBotHTML(raw) {
    const audioTags = [];
    const withPlaceholders = String(raw || '').replace(/\[(PLAY|CHORD):\s*([A-G][#b]?[3-5](?:\s*,\s*[A-G][#b]?[3-5])*)\s*\]/gi, (_, kind, listStr) => {
      const flatMap = { DB: 'C#', EB: 'D#', GB: 'F#', AB: 'G#', BB: 'A#' };
      const notes = listStr.split(',').map((item) => {
        const up = item.trim().toUpperCase();
        const prefix = up.slice(0, -1);
        const oct = up.slice(-1);
        return (flatMap[prefix] || prefix) + oct;
      });
      const idx = audioTags.length;
      audioTags.push({ isChord: kind.toUpperCase() === 'CHORD', notes });
      return `@@AUDIO_TAG_${idx}@@`;
    });

    const lines = escapeHTML(withPlaceholders).split(/\r?\n/);
    let html = '';
    let inList = false;

    const inlineFormat = (txt) => txt
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/@@AUDIO_TAG_(\d+)@@/g, (_, idxStr) => {
        const tag = audioTags[Number(idxStr)];
        if (!tag) return '';
        const label = tag.isChord
          ? `🎹 Nghe hợp âm (${tag.notes.join(' + ')})`
          : `▶ Nghe nốt (${tag.notes.join(' → ')})`;
        return `<button type="button" class="melod-play-chip${tag.isChord ? ' is-chord' : ''}" data-chat-notes="${tag.notes.join(',')}" data-chat-chord="${tag.isChord ? '1' : '0'}">${label}</button>`;
      });

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      const heading = line.match(/^#{1,4}\s+(.+)$/);
      const bullet = line.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
      if (heading) {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p><strong style="color:var(--neon-cyan);">${inlineFormat(heading[1])}</strong></p>`;
      } else if (bullet) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inlineFormat(bullet[1])}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p>${inlineFormat(line)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html || '<p>...</p>';
  }

  function offlineFallbackReply(q) {
    const lower = q.toLowerCase();
    if (lower.includes('ngũ cung') || lower.includes('trống cơm')) {
      return 'Thang âm **Ngũ cung Việt Nam** gồm 5 nốt không có bán cung: **Đô - Rê - Mi - Son - La** (`C4 - D4 - E4 - G4 - A4`), tạo màu sắc dân gian đặc trưng trong bài *Trống Cơm Cyber-Remix* trên MelodEdu. [PLAY: C4, D4, E4, G4, A4]';
    }
    if (lower.includes('hợp âm') || lower.includes('đô trưởng') || lower.includes('la thứ')) {
      return '- **Đô trưởng (C Major)** gồm 3 nốt `C4 - E4 - G4` (phím máy tính `A + D + G`). [CHORD: C4, E4, G4]\n- **La thứ (A Minor)** gồm 3 nốt `A4 - C5 - E5` (phím `H + K + ;`). [CHORD: A4, C5, E5]';
    }
    if (lower.includes('440') || lower.includes('pure sine')) {
      return '**Nốt La chuẩn (A4 = 440 Hz)** là mốc cao độ quốc tế để lên dây nhạc cụ. Chế độ **Pure Sine** phát sóng hình sin thuần 440 Hz không bồi âm để luyện tai nghe cao độ gốc, còn **Grand Piano** phát mẫu thu đại dương cầm Yamaha C5 thật. [PLAY: A4]';
    }
    return 'Hiện thiết bị đang tạm mất kết nối tới máy chủ AI đám mây, nhưng bạn vẫn có thể hỏi mình về **hợp âm Đô trưởng / La thứ**, **thang âm Ngũ cung**, **nốt La 440 Hz** hoặc bấm thử lại khi có mạng nhé! [CHORD: C4, E4, G4]';
  }

  // Mount DOM
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.id = 'melodChatFab';
  fab.className = 'melod-chat-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'melodChatPanel');
  fab.innerHTML = `<span class="melod-chat-fab-orb">♫</span><span>AI Nhạc lý</span>`;

  const panel = document.createElement('section');
  panel.id = 'melodChatPanel';
  panel.className = 'melod-chat-panel';
  panel.setAttribute('aria-label', 'Trợ giảng AI Nhạc lý MelodEdu');
  panel.innerHTML = `
    <header class="melod-chat-head">
      <div class="melod-chat-brand">
        <span class="melod-chat-fab-orb">♫</span>
        <div>
          <div class="melod-chat-title">MelodAI · Trợ giảng Âm nhạc</div>
          <div class="melod-chat-sub"><span class="melod-chat-dot"></span>Hiểu website &amp; Chuyên sâu nhạc lý</div>
        </div>
      </div>
      <div class="melod-chat-tools">
        <button type="button" class="melod-chat-iconbtn" id="melodChatClear" title="Làm mới cuộc trò chuyện" aria-label="Làm mới cuộc trò chuyện">↺</button>
        <button type="button" class="melod-chat-iconbtn" id="melodChatClose" title="Đóng khung chat" aria-label="Đóng khung chat">✕</button>
      </div>
    </header>
    <div class="melod-chat-body" id="melodChatBody" role="log" aria-live="polite"></div>
    <div class="melod-chat-chips" id="melodChatChips"></div>
    <form class="melod-chat-form" id="melodChatForm" novalidate>
      <input type="text" class="melod-chat-input" id="melodChatInput" maxlength="600" placeholder="Hỏi về nhạc lý, hợp âm, bài hát trên web…" aria-label="Nhập câu hỏi cho MelodAI" autocomplete="off">
      <button type="submit" class="melod-chat-send" id="melodChatSend">Gửi</button>
    </form>
  `;

  document.body.append(fab, panel);

  function syncSimDockOffset() {
    const hasSim = Boolean(document.getElementById('simDock'));
    fab.classList.toggle('above-sim', hasSim);
    panel.classList.toggle('above-sim', hasSim);
  }
  syncSimDockOffset();

  const bodyEl = document.getElementById('melodChatBody');
  const chipsEl = document.getElementById('melodChatChips');
  const formEl = document.getElementById('melodChatForm');
  const inputEl = document.getElementById('melodChatInput');
  const sendBtn = document.getElementById('melodChatSend');

  function appendMessageEl(role, text) {
    const div = document.createElement('div');
    div.className = 'melod-msg ' + (role === 'user' ? 'melod-msg-user' : 'melod-msg-bot');
    if (role === 'user') {
      div.textContent = text;
    } else {
      div.innerHTML = formatBotHTML(text);
    }
    bodyEl.append(div);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    return div;
  }

  function renderAllMessages() {
    bodyEl.innerHTML = '';
    appendMessageEl('model', WELCOME_TEXT);
    history.forEach((m) => appendMessageEl(m.role, m.text));
  }

  function renderSuggestions() {
    chipsEl.innerHTML = getSuggestions()
      .map((q) => `<button type="button" class="melod-chip-btn">${escapeHTML(q)}</button>`)
      .join('');
    chipsEl.querySelectorAll('.melod-chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        sendQuestion(btn.textContent);
      });
    });
  }

  renderAllMessages();
  renderSuggestions();

  bodyEl.addEventListener('click', (e) => {
    const playBtn = e.target.closest('[data-chat-notes]');
    if (!playBtn) return;
    window.CyberAudio?.unlock?.();
    const notes = playBtn.getAttribute('data-chat-notes').split(',').filter(Boolean);
    const isChord = playBtn.getAttribute('data-chat-chord') === '1';
    playNotesFromChat(notes, isChord);
  });

  function toggleChat(open) {
    const next = typeof open === 'boolean' ? open : !panel.classList.contains('open');
    panel.classList.toggle('open', next);
    fab.setAttribute('aria-expanded', String(next));
    if (next) {
      syncSimDockOffset();
      bodyEl.scrollTop = bodyEl.scrollHeight;
      if (window.innerWidth > 680) inputEl.focus();
    }
  }

  fab.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleChat();
  });
  document.getElementById('melodChatClose').addEventListener('click', () => toggleChat(false));
  document.getElementById('melodChatClear').addEventListener('click', () => {
    history = [];
    saveHistory(history);
    renderAllMessages();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) toggleChat(false);
  });

  async function sendQuestion(rawText) {
    const text = String(rawText || '').trim();
    if (!text || busy) return;
    busy = true;
    sendBtn.disabled = true;
    inputEl.value = '';

    history.push({ role: 'user', text });
    saveHistory(history);
    appendMessageEl('user', text);

    const loadingEl = document.createElement('div');
    loadingEl.className = 'melod-msg melod-msg-bot melod-typing';
    loadingEl.textContent = 'MelodAI đang phân tích nhạc lý…';
    bodyEl.append(loadingEl);
    bodyEl.scrollTop = bodyEl.scrollHeight;

    try {
      const userObj = window.MelodAPI?.getCurrentUser ? window.MelodAPI.getCurrentUser() : null;
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(-10),
          context: {
            page: currentPage,
            role: userObj?.role || 'visitor'
          }
        })
      });
      const data = await res.json();
      loadingEl.remove();

      if (res.ok && data?.ok && data.reply) {
        history.push({ role: 'model', text: data.reply });
        saveHistory(history);
        appendMessageEl('model', data.reply);
      } else {
        const fallback = offlineFallbackReply(text);
        appendMessageEl('model', fallback);
      }
    } catch {
      loadingEl.remove();
      appendMessageEl('model', offlineFallbackReply(text));
    } finally {
      busy = false;
      sendBtn.disabled = false;
    }
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    sendQuestion(inputEl.value);
  });
})();
