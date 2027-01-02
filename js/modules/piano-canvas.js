/**
 * MelodEdu Cyber-Synth — HTML5 Canvas Note Piano & Step-by-Step Hologram Staff Module
 * Thể hiện:
 * - Cách truyền đạt 1: Bàn phím nốt nhạc Canvas tương tác + hiển thị tên nốt & tần số Hz
 * - Cách truyền đạt 3: Khuông nhạc Hologram chiếu từng nốt theo bước (Step-by-step Melody)
 * - Cách truyền đạt 4: Thẻ Flashcard Nhạc lý 3D
 */
(function () {
  const WHITE_KEYS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
  const BLACK_KEYS = [
    { note: 'C#4', afterWhiteIndex: 0 },
    { note: 'D#4', afterWhiteIndex: 1 },
    { note: 'F#4', afterWhiteIndex: 3 },
    { note: 'G#4', afterWhiteIndex: 4 },
    { note: 'A#4', afterWhiteIndex: 5 },
    { note: 'C#5', afterWhiteIndex: 7 },
    { note: 'D#5', afterWhiteIndex: 8 }
  ];

  const KEYBOARD_MAP = Object.fromEntries(Object.entries(CyberAudio.NOTE_TABLE)
    .filter(([, info]) => info.keyHint)
    .map(([name, info]) => [info.keyHint.toLowerCase(), name]));

  const FLASHCARDS = [
    {
      tag: 'NỐT CHUẨN QUỐC TẾ',
      frontTitle: 'Nốt A4 (La chuẩn)',
      frontQuestion: 'Nốt A4 nằm ở vị trí nào trên khuông khóa Sol và có tần số bao nhiêu Hz?',
      backAnswer: 'Nằm ở KHE THỨ 2 trên khuông khóa Sol · Tần số chuẩn 440 Hz.',
      backTip: 'Mọi bộ tổng hợp Synthesizer điện tử đều lấy A4 = 440Hz làm mốc đồng bộ cao độ.',
      demoNotes: ['A4']
    },
    {
      tag: 'QUÃNG HÒA THANH',
      frontTitle: 'Quãng 3 Trưởng (C4 → E4)',
      frontQuestion: 'Khoảng cách cung và màu sắc cảm xúc của Quãng 3 Trưởng là gì?',
      backAnswer: 'Gồm 2 cung nguyên (Đô lên Mi) · Âm sắc tươi sáng, tích cực, rực rỡ.',
      backTip: 'Là nền tảng tạo nên hợp âm Trưởng trong Synthwave và Progressive EDM.',
      demoNotes: ['C4', 'E4']
    },
    {
      tag: 'KÝ HIỆU KHUÔNG NHẠC',
      frontTitle: 'Nốt C4 (Đô Trung - Middle C)',
      frontQuestion: 'Vì sao nốt Đô trung (C4) có một gạch ngang ngắn xuyên qua thân nốt?',
      backAnswer: 'Đó là ĐƯỜNG KẺ PHỤ THỨ NHẤT bên dưới khuông khóa Sol (261.63 Hz).',
      backTip: 'Trên bàn phím Canvas bên trên, nhấn phím A (phím trắng đầu tiên) để nghe C4.',
      demoNotes: ['C4']
    },
    {
      tag: 'QUÃNG VŨ TRỤ',
      frontTitle: 'Quãng 5 Đúng (C4 → G4)',
      frontQuestion: 'Quãng nào tạo cảm giác không gian mở rộng đặc trưng của nhạc Space Synth?',
      backAnswer: 'Quãng 5 Đúng (3.5 cung — từ Đô lên Son, tỉ lệ tần số 3:2).',
      backTip: 'Khi phát đồng thời C4 và G4 trên âm sắc Space Pad sẽ tạo hiệu ứng lơ lửng ngoài vũ trụ.',
      demoNotes: ['C4', 'G4']
    },
    {
      tag: 'THANG ÂM DÂN TỘC',
      frontTitle: 'Thang Âm Ngũ Cung (Pentatonic)',
      frontQuestion: '5 nốt nhạc nào tạo nên âm hưởng Dân Ca Điện Tử (Viettronica)?',
      backAnswer: 'Đô - Rê - Mi - Son - La (C4 - D4 - E4 - G4 - A4), bỏ qua bán cung Pha & Si.',
      backTip: 'Xuất hiện rõ nét trong bài Trống Cơm Cyber-Remix trong thư viện!',
      demoNotes: ['C4', 'D4', 'E4', 'G4', 'A4']
    }
  ];

  let activeNote = null;
  let playedNotesSession = [];
  let currentSequence = [];
  let highlightedSeqIndex = -1;
  let sheetsData = [];
  let flashIndex = 0;

  // Hitboxes cho bàn phím Canvas
  let whiteRects = [];
  let blackRects = [];

  function drawStaffCanvas() {
    const canvas = document.getElementById('staffCanvas');
    if (!canvas) return;
    const needed = Math.max(980, (currentSequence?.length || 0) * 44 + 220);
    if (canvas.width !== needed) canvas.width = needed;
    canvas.style.minWidth = Math.max(650, needed * 0.72) + 'px';
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Nền lưới Hologram
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 36) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }

    // 5 dòng kẻ khuông nhạc khóa Sol (E4, G4, B4, D5, F5 -> step 2, 4, 6, 8, 10)
    const bottomLineY = 119; // Dòng 1 = E4 (step 2)
    const stepGap = 9;       // Mỗi bậc nốt (dòng -> khe) cách nhau 9px

    ctx.strokeStyle = 'rgba(0, 245, 255, 0.45)';
    ctx.lineWidth = 1.5;
    for (let line = 0; line < 5; line++) {
      const y = bottomLineY - line * (stepGap * 2);
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(W - 24, y);
      ctx.stroke();
    }

    // Vẽ biểu tượng Khóa Sol bằng đường cong vector để không lỗi ký tự trên Android / iOS
    ctx.save();
    ctx.strokeStyle = '#00f5ff';
    ctx.fillStyle = '#00f5ff';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 8;
    ctx.shadowColor = 'rgba(0, 245, 255, 0.45)';
    ctx.beginPath();
    ctx.arc(53, bottomLineY + 13, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(53, bottomLineY + 13);
    ctx.bezierCurveTo(60, bottomLineY + 15, 62, bottomLineY + 8, 61, bottomLineY - 2);
    ctx.lineTo(60, bottomLineY - 82);
    ctx.bezierCurveTo(60, bottomLineY - 92, 70, bottomLineY - 86, 68, bottomLineY - 72);
    ctx.bezierCurveTo(66, bottomLineY - 58, 47, bottomLineY - 46, 47, bottomLineY - 20);
    ctx.bezierCurveTo(47, bottomLineY - 1, 67, bottomLineY + 3, 72, bottomLineY - 14);
    ctx.bezierCurveTo(75, bottomLineY - 27, 58, bottomLineY - 35, 54, bottomLineY - 21);
    ctx.bezierCurveTo(51, bottomLineY - 13, 58, bottomLineY - 8, 63, bottomLineY - 13);
    ctx.stroke();
    ctx.restore();

    // Vẽ chuỗi nốt của bài mẫu (Cách truyền đạt 3: Khuông nhạc hiện nốt theo từng bước)
    const seq = currentSequence || [];
    const startX = 115;
    const availW = W - 155;
    const spacing = Math.min(105, (availW - 56) / Math.max(1, seq.length));
    canvas.setAttribute('aria-label', 'Khuông nhạc: ' + seq.map((item) => item.note || item).join(', '));

    seq.forEach((item, idx) => {
      const noteName = typeof item === 'string' ? item : item.note;
      const lyric = typeof item === 'object' && item.lyric ? item.lyric : noteName;
      const info = CyberAudio.NOTE_TABLE[noteName] || { step: 0, sharp: false };

      // step 2 là E4 = bottomLineY
      const ny = bottomLineY - (info.step - 2) * stepGap;
      const nx = startX + idx * spacing;
      const isCurrent = idx === highlightedSeqIndex;
      if (isCurrent && canvas.parentElement.scrollWidth > canvas.parentElement.clientWidth) {
        const stage = canvas.parentElement;
        const position = nx * canvas.clientWidth / W;
        if (position < stage.scrollLeft + 22 || position > stage.scrollLeft + stage.clientWidth - 55) {
          stage.scrollLeft = position - 65;
        }
      }

      // Dòng phụ bên dưới và bên trên khuông khóa Sol.
      function ledgerLine(step) {
        const y = bottomLineY - (step - 2) * stepGap;
        ctx.strokeStyle = isCurrent ? '#ff00aa' : 'rgba(238, 246, 255, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(nx - 14, y);
        ctx.lineTo(nx + 14, y);
        ctx.stroke();
      }
      if (info.step <= 0) ledgerLine(0);
      if (info.step <= -2) ledgerLine(-2);
      if (info.step >= 12) ledgerLine(12);

      // Hào quang nốt đang phát
      if (isCurrent) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 0, 170, 0.24)';
        ctx.beginPath();
        ctx.arc(nx, ny, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Thân nốt hình bầu dục
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(nx, ny, 9, 6.8, -0.25, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? '#ff00aa' : '#00f5ff';
      ctx.shadowBlur = isCurrent ? 18 : 8;
      ctx.shadowColor = isCurrent ? '#ff00aa' : '#00f5ff';
      ctx.fill();
      ctx.restore();

      // Đuôi nốt (stem)
      ctx.strokeStyle = isCurrent ? '#ff00aa' : '#00f5ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (info.step < 6) {
        ctx.moveTo(nx + 8, ny);
        ctx.lineTo(nx + 8, ny - 32);
      } else {
        ctx.moveTo(nx - 8, ny);
        ctx.lineTo(nx - 8, ny + 32);
      }
      ctx.stroke();

      // Dấu thăng #
      if (info.sharp) {
        ctx.fillStyle = '#a8ff00';
        ctx.font = '700 13px "JetBrains Mono", "Be Vietnam Pro", monospace';
        ctx.fillText('#', nx - 20, ny + 5);
      }

      // Nhãn tên nốt / xướng âm bên dưới
      ctx.fillStyle = isCurrent ? '#ffffff' : '#9fb7de';
      ctx.font = isCurrent ? '700 12px "Be Vietnam Pro", sans-serif' : '500 11px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lyric, nx, H - 14);
      ctx.textAlign = 'left';
    });

    // Nếu người dùng vừa bấm 1 phím tự do, hiển thị nốt trực tiếp ở góc phải Hologram
    if (activeNote && highlightedSeqIndex === -1) {
      const info = CyberAudio.NOTE_TABLE[activeNote];
      if (info) {
        canvas.parentElement.scrollLeft = canvas.parentElement.scrollWidth;
        const rx = W - 75;
        const ry = bottomLineY - (info.step - 2) * stepGap;
        if (info.step <= 0) {
          ctx.strokeStyle = '#a8ff00';
          ctx.beginPath();
          ctx.moveTo(rx - 16, bottomLineY + stepGap * 2);
          ctx.lineTo(rx + 16, bottomLineY + stepGap * 2);
          ctx.stroke();
        }
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(rx, ry, 11, 8, -0.25, 0, Math.PI * 2);
        ctx.fillStyle = '#a8ff00';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#a8ff00';
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#a8ff00';
        ctx.font = '700 12px "JetBrains Mono", "Be Vietnam Pro", monospace';
        ctx.fillText('LIVE: ' + activeNote, W - 110, 26);
        if (info.sharp) ctx.fillText('#', rx - 23, ry + 4);
      }
    }
  }

  function drawPianoCanvas() {
    const canvas = document.getElementById('pianoCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const keyW = W / WHITE_KEYS.length;
    whiteRects = [];
    blackRects = [];

    // Vẽ phím trắng phong cách Cyber Glass
    WHITE_KEYS.forEach((note, idx) => {
      const x = idx * keyW;
      const isPressed = activeNote === note || [...pressed.values()].includes(note);
      whiteRects.push({ note, x: x + 2, y: 0, w: keyW - 4, h: H - 4 });

      const grad = ctx.createLinearGradient(x, 0, x, H);
      if (isPressed) {
        grad.addColorStop(0, '#00f5ff');
        grad.addColorStop(1, '#0066aa');
      } else {
        grad.addColorStop(0, '#1a2752');
        grad.addColorStop(1, '#0d1530');
      }

      ctx.fillStyle = grad;
      ctx.strokeStyle = isPressed ? '#ffffff' : 'rgba(0, 245, 255, 0.38)';
      ctx.lineWidth = isPressed ? 2.5 : 1.2;

      ctx.beginPath();
      ctx.roundRect(x + 2, 2, keyW - 4, H - 6, [0, 0, 10, 10]);
      ctx.fill();
      ctx.stroke();

      const info = CyberAudio.NOTE_TABLE[note];
      ctx.fillStyle = isPressed ? '#050712' : '#00f5ff';
      ctx.font = '700 14px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(note, x + keyW / 2, H - 36);

      ctx.fillStyle = isPressed ? '#050712' : '#9fb7de';
      ctx.font = '500 11px "Be Vietnam Pro", sans-serif';
      ctx.fillText(info ? info.vn.split(' ')[0] : '', x + keyW / 2, H - 20);

      if (info && info.keyHint) {
        ctx.fillStyle = isPressed ? '#050712' : 'rgba(168, 255, 0, 0.75)';
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillText('[' + info.keyHint + ']', x + keyW / 2, 22);
      }
    });

    // Vẽ phím đen phong cách Obsidian Neon Magenta
    const blackW = keyW * 0.6;
    const blackH = H * 0.6;
    BLACK_KEYS.forEach((bk) => {
      const x = (bk.afterWhiteIndex + 1) * keyW - blackW / 2;
      const isPressed = activeNote === bk.note || [...pressed.values()].includes(bk.note);
      blackRects.push({ note: bk.note, x, y: 2, w: blackW, h: blackH });

      const grad = ctx.createLinearGradient(x, 0, x, blackH);
      if (isPressed) {
        grad.addColorStop(0, '#ff00aa');
        grad.addColorStop(1, '#8b5cf6');
      } else {
        grad.addColorStop(0, '#070a17');
        grad.addColorStop(1, '#151c38');
      }

      ctx.fillStyle = grad;
      ctx.strokeStyle = isPressed ? '#ffffff' : 'rgba(255, 0, 170, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(x, 2, blackW, blackH, [0, 0, 7, 7]);
      ctx.fill();
      ctx.stroke();

      const info = CyberAudio.NOTE_TABLE[bk.note];
      ctx.fillStyle = '#ff99dd';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(bk.note, x + blackW / 2, blackH - 12);
      if (info && info.keyHint) {
        ctx.fillStyle = '#ffffff';
        ctx.fillText('[' + info.keyHint + ']', x + blackW / 2, 18);
      }
    });

    ctx.textAlign = 'left';
  }

  const pressed = new Map();
  function release(key) {
    if (!pressed.delete(key)) return;
    CyberAudio.releaseKey(key);
    activeNote = Array.from(pressed.values()).at(-1) || null;
    drawPianoCanvas();
    drawStaffCanvas();
  }
  window.addEventListener('blur', () => {
    for (const key of pressed.keys()) release(key);
  });
  function triggerPianoNote(noteName, key) {
    if (pressed.has(key)) return;
    CyberAudio.stopSequence(true);
    const info = CyberAudio.pressKey(noteName, key);
    if (!info) return;
    pressed.set(key, noteName);
    activeNote = noteName;
    highlightedSeqIndex = -1;
    playedNotesSession.push(noteName);
    if (playedNotesSession.length >= 3 && document.getElementById('sessionTitleInput').value.trim().length >= 3) {
      document.getElementById('errSessionTitle').textContent = '';
    }
    const logEl = document.getElementById('sessionNotesReadout');
    logEl.textContent = (playedNotesSession.length > 24 ? '… ' : '') + playedNotesSession.slice(-24).join(' → ');

    document.getElementById('hudNoteName').textContent = info.vn;
    document.getElementById('hudNoteFreq').textContent = info.freq.toFixed(2) + ' Hz';
    document.getElementById('hudNoteCount').textContent = playedNotesSession.length;

    drawPianoCanvas();
    drawStaffCanvas();

  }

  function bindPianoEvents() {
    const canvas = document.getElementById('pianoCanvas');
    if (!canvas) return;

    function hitTest(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      // Ưu tiên kiểm tra phím đen nằm phía trên trước
      for (const b of blackRects) {
        if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) {
          return b.note;
        }
      }
      for (const w of whiteRects) {
        if (mx >= w.x && mx <= w.x + w.w && my >= w.y && my <= w.y + w.h) {
          return w.note;
        }
      }
    }

    // Preserve native scrolling on touch screens. A swipe is not a note.
    const touches = new Map();
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      CyberAudio.unlock?.();
      const note = hitTest(e);
      if (!note) return;
      const key = 'p' + e.pointerId;
      if (e.pointerType === 'touch') {
        // Allow a horizontal swipe to scroll cleanly before sounding a held touch.
        const timer = setTimeout(() => {
          touches.delete(key);
          try { canvas.setPointerCapture(e.pointerId); } catch {}
          triggerPianoNote(note, key);
        }, 45);
        touches.set(key, { timer, note, startX: e.clientX, startY: e.clientY });
      } else {
        canvas.setPointerCapture(e.pointerId);
        triggerPianoNote(note, key);
      }
    });
    canvas.addEventListener('pointermove', e => {
      const key = 'p' + e.pointerId;
      const touch = touches.get(key);
      if (touch && Math.hypot(e.clientX - touch.startX, e.clientY - touch.startY) > 10) {
        clearTimeout(touch.timer);
        touches.delete(key);
      }
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      canvas.addEventListener(event, e => {
        const key = 'p' + e.pointerId;
        const touch = touches.get(key);
        if (touch) {
          clearTimeout(touch.timer);
          touches.delete(key);
          if (event === 'pointerup') triggerPianoNote(touch.note, key);
        }
        release(key);
      });
    }

    window.addEventListener('keydown', e => {
      if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const mapped = KEYBOARD_MAP[e.key.toLowerCase()];
      if (mapped) triggerPianoNote(mapped, e.code || e.key.toLowerCase());
    });
    window.addEventListener('keyup', e => release(e.code || e.key.toLowerCase()));
  }

  function renderFlashcard() {
    const card = FLASHCARDS[flashIndex];
    const scene = document.getElementById('flashcardScene');
    if (!scene || !card) return;
    scene.classList.remove('is-flipped');
    scene.setAttribute('aria-pressed', 'false');

    document.getElementById('fcTag').textContent = `${flashIndex + 1}/${FLASHCARDS.length} · ${card.tag}`;
    document.getElementById('fcTitle').textContent = card.frontTitle;
    document.getElementById('fcQuestion').textContent = card.frontQuestion;
    document.getElementById('fcAnswer').textContent = card.backAnswer;
    document.getElementById('fcTip').textContent = card.backTip;
  }

  function stopPlayback() {
    pressed.clear();
    CyberAudio.stopSequence();
    activeNote = null;
    highlightedSeqIndex = -1;
    drawPianoCanvas();
    drawStaffCanvas();
  }

  async function loadPracticeLogs() {
    const box = document.getElementById('practiceHistoryBox');
    MelodUI.renderLoading(box, 2);
    try {
      const logs = await MelodAPI.getAll('practiceLogs');
      if (!logs.length) {
        MelodUI.renderEmpty(box, 'Chưa có nhật ký phiên tập', 'Hãy đàn ít nhất 3 nốt trên bàn phím Canvas rồi nhấn "Lưu phiên luyện tập".', ' ');
        return;
      }
      box.innerHTML = logs.map((lg) => `
        <div class="hud-card mb-3 flex-between">
          <div>
            <div class="flex-gap mb-2">
              <span class="badge badge-cyan">${lg.preset === 'grand-piano' ? 'Grand Piano' : MelodUI.escapeHTML(lg.preset)}</span>
              <span class="font-mono" style="font-size:0.74rem;color:var(--text-muted);">${lg.createdAt}</span>
            </div>
            <h4 style="font-size:0.96rem;">${MelodUI.escapeHTML(lg.sessionTitle)}</h4>
            <div class="font-mono mt-2" style="font-size:0.78rem;color:var(--neon-lime);">Chuỗi nốt (${lg.noteCount} nốt): ${lg.notesPlayed}</div>
          </div>
          <button type="button" class="btn btn-sm btn-outline" data-log="${lg.id}">Nghe lại</button>
        </div>
      `).join('');
      box.querySelectorAll('[data-log]').forEach((button) => {
        button.onclick = () => {
          const record = logs.find((item) => item.id === button.dataset.log);
          stopPlayback();
          CyberAudio.playSequence(record.notesPlayed.split(' - '), 105, null, null, record.preset);
        };
      });
    } catch (err) {
      MelodUI.renderError(box, err.message, loadPracticeLogs);
    }
  }

  async function initPage() {
    drawPianoCanvas();
    drawStaffCanvas();
    document.fonts?.ready.then(() => {
      drawPianoCanvas();
      drawStaffCanvas();
    });
    bindPianoEvents();
    renderFlashcard();
    loadPracticeLogs();

    const selector = document.getElementById('sheetSelect');
    const play = document.getElementById('playStepMelodyBtn');
    const range = document.getElementById('seqBpmRange');
    function loadSheet(sheet) {
      pressed.clear();
      CyberAudio.stopSequence();
      activeNote = null;
      highlightedSeqIndex = -1;
      selector.value = sheet.id;
      currentSequence = sheet.sequence;
      range.value = sheet.bpm;
      document.getElementById('seqBpmLabel').textContent = sheet.bpm + ' BPM';
      drawStaffCanvas();
      drawPianoCanvas();
      document.getElementById('staffCanvas').parentElement.scrollLeft = 0;
      play.disabled = !currentSequence.length;
    }
    selector.onchange = () => {
      const sheet = sheetsData.find((item) => item.id === selector.value);
      if (sheet) loadSheet(sheet);
    };
    function addSheet(sheet) {
      sheetsData = sheetsData.filter((item) => item.id !== sheet.id);
      sheetsData.push(sheet);
      selector.replaceChildren(...sheetsData.map((item) => new Option(item.title + ' · ' + item.bpm + ' BPM', item.id)));
      loadSheet(sheet);
    }
    play.disabled = true;
    try {
      const [sheets, songs, lessons] = await Promise.all(['sheetNotes','songs','lessons'].map((name) => MelodAPI.getAll(name)));
      const params = new URLSearchParams(location.search);
      const lesson = lessons.find((item) => item.id === params.get('lessonId') && item.status === 'active');
      sheetsData = sheets.filter((sheet) => songs.some((song) => song.id === sheet.songId));
      if (lesson) {
        addSheet({ id: lesson.id, title: lesson.title, bpm: lesson.bpm, sequence: lesson.demoNotes });
      } else if (sheetsData.length) {
        const requested = sheetsData.find((sheet) => sheet.songId === params.get('songId'));
        selector.replaceChildren(...sheetsData.map((item) => new Option(item.title + ' · ' + item.bpm + ' BPM', item.id)));
        loadSheet(requested || sheetsData[0]);
        if ((params.has('songId') && !requested) || params.has('lessonId')) MelodUI.toast('Học liệu không còn mở. Đang hiển thị bài đầu tiên.');
      } else {
        selector.replaceChildren(new Option('Chưa có bản nhạc', ''));
        currentSequence = [];
        drawStaffCanvas();
      }
    } catch (error) {
      selector.replaceChildren(new Option('Không tải được bản nhạc', ''));
      currentSequence = [];
      drawStaffCanvas();
      MelodUI.toast(error.message, 'error');
    }

    // Điều khiển âm sắc
    const presetSel = document.getElementById('pianoPresetSelect');
    presetSel.value = CyberAudio.getPreset();
    presetSel.addEventListener('change', () => {
      CyberAudio.setPreset(presetSel.value);
      MelodUI.toast('Đã chọn ' + presetSel.selectedOptions[0].textContent, 'info');
    });

    // Điều khiển phát từng bước trên khuông nhạc (Cách truyền đạt 3)
    const bpmInput = document.getElementById('seqBpmRange');
    bpmInput.addEventListener('input', () => {
      document.getElementById('seqBpmLabel').textContent = bpmInput.value + ' BPM';
    });

    document.getElementById('playStepMelodyBtn').addEventListener('click', () => {
      pressed.clear();
      const bpm = parseInt(bpmInput.value, 10) || 110;
      CyberAudio.playSequence(
        currentSequence,
        bpm,
        (noteName, idx) => {
          activeNote = noteName;
          highlightedSeqIndex = idx;
          const info = CyberAudio.NOTE_TABLE[noteName];
          if (info) {
            document.getElementById('hudNoteName').textContent = info.vn;
            document.getElementById('hudNoteFreq').textContent = info.freq.toFixed(2) + ' Hz';
          }
          drawPianoCanvas();
          drawStaffCanvas();
        },
        () => {
          activeNote = null;
          highlightedSeqIndex = -1;
          drawPianoCanvas();
          drawStaffCanvas();
          MelodUI.toast('Đã chiếu xong giai điệu mẫu trên khuông Hologram!', 'success');
        }
      );
    });

    document.getElementById('stopStepMelodyBtn').addEventListener('click', stopPlayback);

    // Lưu phiên tập (CRUD Create + Form Validation)
    document.getElementById('saveSessionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('sessionTitleInput');
      const errEl = document.getElementById('errSessionTitle');
      if (titleInput.value.trim().length < 3) {
        errEl.textContent = 'Vui lòng đặt tên phiên luyện tập (tối thiểu 3 ký tự).';
        titleInput.classList.add('is-invalid');
        return;
      }
      if (playedNotesSession.length < 3) {
        errEl.textContent = 'Hãy nhấn đàn ít nhất 3 nốt trên bàn phím Canvas trước khi lưu phiên tập!';
        return;
      }
      errEl.textContent = '';
      titleInput.classList.remove('is-invalid');

      try {
        await MelodAPI.create('practiceLogs', {
          sessionTitle: titleInput.value.trim(),
          preset: presetSel.value,
          noteCount: playedNotesSession.length,
          notesPlayed: playedNotesSession.join(' - '),
          createdAt: new Date().toLocaleString('vi-VN')
        }, 'LOG');
        MelodUI.toast('Đã lưu phiên tập. Bạn nhận được 10 XP.', 'success');
        titleInput.value = '';
        playedNotesSession = [];
        document.getElementById('sessionNotesReadout').textContent = 'Chưa có nốt mới...';
        document.getElementById('hudNoteCount').textContent = '0';
        loadPracticeLogs();
      } catch (err) {
        MelodUI.toast(err.message, 'error');
      }
    });

    // Flashcard events (Cách truyền đạt 4)
    const card = document.getElementById('flashcardScene');
    card.addEventListener('click', () => {
      card.setAttribute('aria-pressed', String(card.classList.toggle('is-flipped')));
    });
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
    });
    document.getElementById('prevFlashBtn').addEventListener('click', () => {
      flashIndex = (flashIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
      renderFlashcard();
    });
    document.getElementById('nextFlashBtn').addEventListener('click', () => {
      flashIndex = (flashIndex + 1) % FLASHCARDS.length;
      renderFlashcard();
    });
    document.getElementById('hearFlashBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      stopPlayback();
      CyberAudio.playSequence(FLASHCARDS[flashIndex].demoNotes, 100);
    });

    // AI-2: Sinh chuỗi bài tập xướng âm tự động (Input -> Validation -> Processing -> Result -> Explanation -> Accept/Reject)
    let aiGeneratedSeq = null;
    document.getElementById('aiGenBtn').addEventListener('click', () => {
      const scaleMode = document.getElementById('aiScaleSelect').value;
      const statusBox = document.getElementById('aiGenResultBox');
      statusBox.style.display = 'block';
      statusBox.innerHTML = `<div class="eyebrow">⏳ AI QUANTUM COMPOSER ĐANG TỔNG HỢP GIAI ĐIỆU...</div>`;

      setTimeout(() => {
        const pools = {
          major: { notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'C5'], explain: 'Các nốt được lấy từ gam Đô trưởng, bắt đầu ở C4 để bạn có mốc cao độ.' },
          minor: { notes: ['A4', 'B4', 'C5', 'D5', 'E5'], explain: 'AI chọn thang La Thứ tự nhiên mang màu sắc Cyberpunk sâu lắng, tập trung quãng 3 thứ A4-C5.' },
          pentatonic: { notes: ['C4', 'D4', 'E4', 'G4', 'A4'], explain: 'AI sinh 8 nốt theo thang Ngũ Cung Việt Nam (Viettronica), loại bỏ bán cung khó hát.' }
        };
        const chosen = pools[scaleMode] || pools.major;
        aiGeneratedSeq = Array.from({ length: 8 }, (_, i) => {
          const n = i === 0 ? chosen.notes[0] : chosen.notes[Math.floor(Math.random() * chosen.notes.length)];
          return { note: n, duration: 0.5, lyric: n };
        });

        statusBox.innerHTML = `
          <div class="mb-2"><span class="badge badge-cyan">KẾT QUẢ AI ĐỀ XUẤT</span></div>
          <div class="font-mono mb-2" style="color:var(--neon-lime);font-size:0.86rem;">
            ${aiGeneratedSeq.map((x) => x.note).join(' → ')}
          </div>
          <p style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:12px;">💡 <strong>Giải thích AI:</strong> ${chosen.explain}</p>
          <div class="flex-gap">
            <button type="button" class="btn btn-sm btn-cyber" id="aiAcceptSeqBtn">✓ Chấp nhận & Đưa lên Khuông nhạc</button>
            <button type="button" class="btn btn-sm btn-outline" id="aiPreviewSeqBtn">🔊 Nghe thử</button>
            <button type="button" class="btn btn-sm btn-ghost" id="aiRejectSeqBtn">✕ Từ chối / Bỏ qua</button>
          </div>
        `;

        document.getElementById('aiPreviewSeqBtn').addEventListener('click', () => {
          stopPlayback();
          CyberAudio.playSequence(aiGeneratedSeq, 108);
        });
        document.getElementById('aiAcceptSeqBtn').addEventListener('click', () => {
          addSheet({ id: 'AI', title: 'Bài xướng âm 8 nốt', bpm: 108, sequence: aiGeneratedSeq });
          statusBox.style.display = 'none';
          selector.scrollIntoView({block:'center'});
          MelodUI.toast('Đã nạp chuỗi nốt AI lên Khuông nhạc Hologram!', 'success');
        });
        document.getElementById('aiRejectSeqBtn').addEventListener('click', () => {
          aiGeneratedSeq = null;
          statusBox.style.display = 'none';
          MelodUI.toast('Đã hủy gợi ý AI, giữ nguyên bài mẫu thủ công.', 'info');
        });
      }, 450);
    });
  }

  document.addEventListener('DOMContentLoaded', initPage);
})();
