(function () {
  const byId = (id) => document.getElementById(id);
  const keys = 'ASDFGHJK';
  const notes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
  const labels = ['Đô', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Đô+'];
  const colors = [175, 192, 211, 240, 263, 286, 310, 337];
  const volume = byId('masterLevel');
  const preset = byId('presetSelect');
  const player = byId('player');
  const menu = document.querySelector('.nav-toggle');
  const timers = new Map();
  let tracks = [];
  let index = 0;
  let playing = false;
  let lastVolume = 70;

  function showMenu(open) {
    byId('siteLinks').classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    menu.innerHTML = MelodUI.icon(open ? 'close' : 'menu');
  }

  menu.addEventListener('click', (event) => {
    event.stopPropagation();
    showMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  byId('siteLinks').addEventListener('click', (event) => {
    if (event.target.closest('a')) showMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (menu.getAttribute('aria-expanded') === 'true' && !event.target.closest('.nav-toggle, #siteLinks')) {
      showMenu(false);
    }
  });

  function showNote(note) {
    const info = CyberAudio.NOTE_TABLE[note];
    byId('padNote').textContent = note;
    byId('padFreq').textContent = info.freq.toFixed(2) + ' Hz';
    const pad = byId('pad-' + note);
    if (!pad) return;
    clearTimeout(timers.get(note));
    pad.classList.add('active');
    timers.set(note, setTimeout(() => pad.classList.remove('active'), 310));
  }

  function stopSong() {
    playing = false;
    CyberAudio.stopSequence();
    byId('playProgress').style.width = '0';
    MelodUI.setIconButton(byId('playSong'), 'play', 'Phát nhạc mẫu');
  }

  const pressed = new Map();
  function releasePad(key) {
    const note = pressed.get(key);
    if (!note) return;
    pressed.delete(key);
    CyberAudio.releaseKey(key);
    if (![...pressed.values()].includes(note)) byId('pad-' + note).classList.remove('active');
  }
  window.addEventListener('blur', () => {
    for (const key of pressed.keys()) releasePad(key);
  });

  function playPad(note, key) {
    if (playing) stopSong();
    if (key) {
      if (pressed.has(key)) return;
      pressed.set(key, note);
      CyberAudio.pressKey(note, key);
    } else CyberAudio.playNote(note, 0.8);
    showNote(note);
    if (key) clearTimeout(timers.get(note));
  }

  notes.forEach((note, position) => {
    const pad = document.createElement('button');
    pad.id = 'pad-' + note;
    pad.dataset.note = note;
    pad.style.setProperty('--hue', colors[position]);
    pad.setAttribute('aria-keyshortcuts', keys[position]);
    pad.title = note + ' · ' + CyberAudio.NOTE_TABLE[note].freq + ' Hz';
    pad.innerHTML = `<strong>${labels[position]}</strong><kbd>${keys[position]}</kbd>`;
    pad.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      CyberAudio.unlock?.();
      pad.setPointerCapture(e.pointerId);
      playPad(note, 'p' + e.pointerId);
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      pad.addEventListener(event, e => releasePad('p' + e.pointerId));
    }
    pad.addEventListener('click', e => { if (!e.detail) playPad(note); });
    byId('heroPadGrid').append(pad);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') showMenu(false);
    if (event.ctrlKey || event.altKey || event.metaKey || event.repeat ||
        event.target.matches('input, select, textarea, [contenteditable]')) return;
    const note = notes[keys.indexOf(event.key.toUpperCase())];
    if (note) playPad(note, event.code || event.key.toUpperCase());
  });
  document.addEventListener('keyup', event => releasePad(event.code || event.key.toUpperCase()));
  preset.value = CyberAudio.getPreset();
  preset.addEventListener('change', () => {
    CyberAudio.setPreset(preset.value);
    if (!playing) playPad('A4');
  });

  function setVolume(percent) {
    if (percent > 0) lastVolume = percent;
    volume.value = percent;
    CyberAudio.setVolume(percent / 100);
    MelodUI.setIconButton(byId('toggleMute'), percent ? 'volume' : 'mute', percent ? 'Tắt tiếng' : 'Bật tiếng');
  }
  setVolume(Math.round(CyberAudio.getVolume() * 100));
  volume.addEventListener('input', () => setVolume(Number(volume.value)));
  byId('toggleMute').addEventListener('click', () => setVolume(volume.value === '0' ? lastVolume : 0));

  function displayTrack() {
    const song = tracks[index];
    byId('trackName').textContent = song.title.split(' (')[0];
    byId('trackName').title = song.title;
    byId('trackMeta').textContent = song.bpm + ' BPM · ' + song.keySignature;
  }
  function startSong() {
    const song = tracks[index];
    if (!song) return;
    playing = true;
    MelodUI.setIconButton(byId('playSong'), 'stop', 'Dừng nhạc mẫu');
    CyberAudio.playSong(song, (note, position) => {
      showNote(note);
      byId('playProgress').style.width = (position + 1) / song.notes.length * 100 + '%';
    }, stopSong, CyberAudio.getPreset());
  }
  byId('playSong').addEventListener('click', () => {
    CyberAudio.unlock?.();
    if (playing) stopSong(); else startSong();
  });
  function stepTrack(direction) {
    index = (index + tracks.length + direction) % tracks.length;
    displayTrack();
    if (playing) startSong();
  }
  byId('prevSong').onclick = () => stepTrack(-1);
  byId('nextSong').onclick = () => stepTrack(1);
  MelodAPI.getAll('songs').then((songs) => {
    tracks = songs.filter((song) => song.status === 'active' && song.notes.length);
    if (tracks.length) {
      displayTrack();
      player.hidden = false;
      player.querySelector('.track-step').hidden = tracks.length === 1;
    }
  }).catch((error) => MelodUI.toast(error.message, 'error'));

  const screen = byId('heroWaveCanvas');
  const context = screen.getContext('2d');
  const ink = context.createLinearGradient(0,0,screen.width,0);
  ink.addColorStop(0,'#4ad6ff');
  ink.addColorStop(0.52,'#39fff8');
  ink.addColorStop(1,'#a38aff');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let previous = 0;
  let frame;
  function renderWave(time) {
    frame = requestAnimationFrame(renderWave);
    if (time - previous < 32) return;
    previous = time;
    const signal = CyberAudio.getWaveformData();
    const active = signal && signal.some((sample) => Math.abs(sample - 128) > 1);
    const phase = reduced.matches ? 0 : time / 650;
    context.clearRect(0, 0, screen.width, screen.height);
    context.lineWidth = 3;
    context.strokeStyle = ink;
    context.shadowBlur = 10;
    context.shadowColor = '#0af6ed';
    context.beginPath();
    for (let column = 0; column < screen.width; column++) {
      const scale = column / screen.width;
      const value = active ? (signal[Math.floor(scale * signal.length)] - 128) / 128 :
        Math.sin(71 * scale - phase) * Math.sin(17 * scale + phase) * Math.sin(Math.PI * scale) * .78;
      context.lineTo(column,screen.height * (.5 + .47 * value));
    }
    context.stroke();
  }
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(renderWave);
  }).observe(screen);
  window.addEventListener('pagehide', stopSong);
})();
