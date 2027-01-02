// MelodEdu — sampled grand piano, synthesizers and metronome.
(function () {
  const NOTE_TABLE = {
    'A3':  { freq: 220.00, vn: 'La trầm',   step: -2, sharp: false },
    'A#3': { freq: 233.08, vn: 'La# trầm',  step: -2, sharp: true },
    'B3':  { freq: 246.94, vn: 'Si trầm',   step: -1, sharp: false },
    'C4':  { freq: 261.63, vn: 'Đô (C4)',   step: 0,  sharp: false, keyHint: 'A' },
    'C#4': { freq: 277.18, vn: 'Đô# (C#4)', step: 0,  sharp: true,  keyHint: 'W' },
    'D4':  { freq: 293.66, vn: 'Rê (D4)',   step: 1,  sharp: false, keyHint: 'S' },
    'D#4': { freq: 311.13, vn: 'Rê# (D#4)', step: 1,  sharp: true,  keyHint: 'E' },
    'E4':  { freq: 329.63, vn: 'Mi (E4)',   step: 2,  sharp: false, keyHint: 'D' },
    'F4':  { freq: 349.23, vn: 'Pha (F4)',  step: 3,  sharp: false, keyHint: 'F' },
    'F#4': { freq: 369.99, vn: 'Pha# (F#4)',step: 3,  sharp: true,  keyHint: 'T' },
    'G4':  { freq: 392.00, vn: 'Son (G4)',  step: 4,  sharp: false, keyHint: 'G' },
    'G#4': { freq: 415.30, vn: 'Son# (G#4)',step: 4,  sharp: true,  keyHint: 'Y' },
    'A4':  { freq: 440.00, vn: 'La (A4)',   step: 5,  sharp: false, keyHint: 'H' },
    'A#4': { freq: 466.16, vn: 'La# (A#4)', step: 5,  sharp: true,  keyHint: 'U' },
    'B4':  { freq: 493.88, vn: 'Si (B4)',   step: 6,  sharp: false, keyHint: 'J' },
    'C5':  { freq: 523.25, vn: 'Đô cao (C5)', step: 7, sharp: false, keyHint: 'K' },
    'C#5': { freq: 554.37, vn: 'Đô#5',      step: 7,  sharp: true,  keyHint: 'O' },
    'D5':  { freq: 587.33, vn: 'Rê cao (D5)', step: 8, sharp: false, keyHint: 'L' },
    'D#5': { freq: 622.25, vn: 'Rê#5',      step: 8,  sharp: true, keyHint: 'P' },
    'E5':  { freq: 659.25, vn: 'Mi cao (E5)', step: 9, sharp: false, keyHint: ';' },
    'F5':  { freq: 698.46, vn: 'Pha cao',   step: 10, sharp: false },
    'G5':  { freq: 783.99, vn: 'Son cao',   step: 11, sharp: false },
    'A5':  { freq: 880.00, vn: 'La cao',    step: 12, sharp: false }
  };

  let ctx = null;
  let masterGain = null;
  let analyser = null;
  const presetKey = 'MELODEDU_INSTRUMENT_V2';
  let currentPreset = localStorage.getItem(presetKey) || 'grand-piano';
  let masterVolume = parseFloat(localStorage.getItem('MELODEDU_VOLUME') || '0.7');
  if (!Number.isFinite(masterVolume) || masterVolume < 0 || masterVolume > 1) masterVolume = 0.7;
  let sequenceTimer = null;
  let media = null;
  let previewPlayer;
  let resumeSequence = null;
  const mobile = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const voices = new Set();

  // Salamander Grand Piano, Alexander Holm (CC BY 3.0). See assets/piano/CREDITS.txt.
  const samples = new Map();
  const sampleRoot = new URL('../assets/piano/', document.currentScript.src);
  // Measured fundamentals of these recordings, in Hz. Align practice notes to A4 = 440.
  const anchors = [
    ['A3', 220.1], ['C4', 261.1], ['Ds4', 311.1], ['Fs4', 369.4], ['A4', 440.2],
    ['C5', 524.2], ['Ds5', 624.0], ['Fs5', 742.0], ['A5', 883.7]
  ];
  let loading;
  let unlocked = false;
  let silentMediaEl = null;
  // 1-sample valid PCM WAV used once on user gesture so iOS Safari switches from Ambient (muted by Silent switch) to Playback (Media)
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function decodeBuffer(rawBuffer) {
    const targetCtx = ctx || (window.OfflineAudioContext ? new OfflineAudioContext(2, 44100, 44100) : null);
    if (!targetCtx) return Promise.reject(new Error('No AudioContext'));
    return new Promise((resolve, reject) => {
      let settled = false;
      const onOk = (buf) => { if (!settled) { settled = true; resolve(buf); } };
      const onErr = (err) => { if (!settled) { settled = true; reject(err || new Error('Decode failed')); } };
      try {
        const maybePromise = targetCtx.decodeAudioData(rawBuffer, onOk, onErr);
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(onOk, onErr);
        }
      } catch (e) {
        onErr(e);
      }
    });
  }

  function loadPiano() {
    if (loading) return loading;
    if (location.protocol === 'file:' || (!window.OfflineAudioContext && !ctx)) return Promise.resolve();
    loading = Promise.all(anchors.map(async ([name, frequency], index) => {
      if (samples.has(index * 3)) return;
      try {
        const response = await fetch(new URL(name + '.mp3', sampleRoot));
        if (!response.ok) throw new Error(response.statusText);
        const buffer = await decodeBuffer(await response.arrayBuffer());
        // Balance recorded levels without flattening the attack and decay of each note.
        const frames = Math.min(buffer.length, 22050);
        let energy = 0;
        for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
          const data = buffer.getChannelData(channel);
          for (let i = 0; i < frames; i++) energy += data[i] * data[i];
        }
        const rms = Math.sqrt(energy / frames / buffer.numberOfChannels);
        const gain = Math.min(3.5, 0.085 / rms);
        samples.set(index * 3, { buffer, gain, frequency });
      } catch (error) {
        console.warn('Piano sample unavailable:', name, error);
      }
    })).finally(() => {
      if (samples.size < anchors.length) loading = null;
    });
    return loading;
  }
  if (document.querySelector('#heroPadGrid, #demoPianoGrid, #pianoCanvas, #presetSelect, #quizQuestionsContainer, #songsPreviewList, #songSearchInput') ||
      (currentPreset === 'grand-piano' && document.getElementById('app-shell'))) loadPiano();

  const held = new Map();
  function releaseKey(key) {
    const voice = held.get(key);
    if (!voice || !ctx) return;
    held.delete(key);
    try {
      const when = Math.max(ctx.currentTime, voice.start + 0.16);
      voice.noteGain.gain.setTargetAtTime(0, when, 0.105);
      voice.source.stop(when + 0.75);
    } catch {}
  }
  function releaseAll() {
    for (const key of held.keys()) releaseKey(key);
  }

  function nearestSample(info) {
    const pitch = Math.round(12 * Math.log2(info.freq / 220));
    const nearest = [...samples.keys()].sort((a,b) => Math.abs(a-pitch) - Math.abs(b-pitch))[0];
    return samples.get(nearest);
  }

  function playPiano(info, duration, key) {
    const sample = nearestSample(info);
    const source = ctx.createBufferSource();
    const noteGain = ctx.createGain();
    const start = ctx.currentTime;
    if (sample) {
      source.buffer = sample.buffer;
      source.playbackRate.value = info.freq / sample.frequency;
      noteGain.gain.value = sample.gain;
    } else {
      // Soft harmonic fallback for file://, a cold start or an unavailable sample bank.
      const frames = Math.ceil(ctx.sampleRate * 3);
      source.buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
      const data = source.buffer.getChannelData(0);
      for (let i = 0; i < frames; i++) {
        const t = i / ctx.sampleRate;
        const x = 2 * Math.PI * info.freq * t;
        data[i] = Math.min(1,t*250) * (0.18*Math.sin(x)*Math.exp(-2*t)
          + 0.09*Math.sin(2.001*x)*Math.exp(-4*t) + 0.045*Math.sin(3.004*x)*Math.exp(-7*t));
      }
    }
    source.connect(noteGain).connect(masterGain);
    source.start(start, sample ? 0.007 : 0);
    const voice = { source, noteGain, start, key };
    voices.add(voice);
    source.onended = () => {
      voices.delete(voice);
      if (held.get(key) === voice) held.delete(key);
    };
    if (key) {
      releaseKey(key);
      held.set(key, voice);
    } else {
      noteGain.gain.setTargetAtTime(0, start + duration, 0.095);
      source.stop(start + duration + 0.75);
    }
  }

  function forcePlaybackAudioSession() {
    try {
      if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    } catch {}
    // Use the silent media workaround only on legacy iOS.
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!ios || navigator.audioSession?.type === 'playback') {
      unlocked = true;
      return;
    }
    if (!unlocked) {
      try {
        if (!silentMediaEl) {
          silentMediaEl = new Audio(SILENT_WAV);
          silentMediaEl.setAttribute('playsinline', '');
          silentMediaEl.volume = 0.01;
        }
        const p = silentMediaEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => { unlocked = true; }).catch(() => {});
        } else {
          unlocked = true;
        }
      } catch {}
    }
  }

  function ensureContext() {
    forcePlaybackAudioSession();
    if (ctx?.state === 'closed') {
      voices.clear();
      held.clear();
      ctx = masterGain = analyser = null;
    }
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try { ctx = new AudioCtx(); } catch { return null; }
      masterGain = ctx.createGain();
      masterGain.gain.value = masterVolume;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -5;
      limiter.knee.value = 5;
      limiter.ratio.value = 10;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.16;
      masterGain.connect(limiter).connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state !== 'running') {
      try {
        const resPromise = ctx.resume();
        if (resPromise && typeof resPromise.catch === 'function') resPromise.catch(() => {});
      } catch {}
      // Wake WebKit / Android hardware output pipeline with a 1-frame silent buffer
      try {
        const warm = ctx.createBufferSource();
        warm.buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
        warm.connect(ctx.destination);
        warm.start(0);
      } catch {}
    }
    return ctx;
  }

  function restorePlayback() {
    if (document.hidden) return;
    if (media) {
      if (!media.player.ended && media.player.paused) media.resume();
    } else if (ctx) {
      if (ctx.state !== 'running' || !unlocked) ensureContext();
      resumeSequence?.();
    }
  }

  // An interruption can outlast a tab switch or a phone call.
  for (const event of ['touchend', 'click', 'keydown']) {
    document.addEventListener(event, restorePlayback, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      unlocked = false;
      releaseAll();
      media?.player.pause();
    } else restorePlayback();
  });
  window.addEventListener('pageshow', restorePlayback);
  window.addEventListener('focus', restorePlayback);

  function playNote(noteName, duration = 0.55, presetOverride = null, key = null) {
    const info = NOTE_TABLE[noteName];
    if (!info) return null;
    const audioCtx = ensureContext();
    if (!audioCtx) return null;
    const now = audioCtx.currentTime;
    const preset = presetOverride || currentPreset;
    if (preset === 'grand-piano') {
      loadPiano();
      playPiano(info, duration, key);
      return info;
    }

    const noteGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();

    if (preset === 'cyber-lead') {
      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(info.freq, now);
      osc2.frequency.setValueAtTime(info.freq * 1.006, now); // Supersaw detune
      filter.frequency.setValueAtTime(2600, now);
      filter.frequency.exponentialRampToValueAtTime(750, now + duration);
      filter.Q.value = 4;
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.36, now + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    } else if (preset === 'space-pad') {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(info.freq, now);
      osc2.frequency.setValueAtTime(info.freq * 2, now);
      filter.frequency.setValueAtTime(1600, now);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.38, now + 0.09);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.25);
    } else if (preset === 'electro-pluck') {
      osc1.type = 'square';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(info.freq, now);
      osc2.frequency.setValueAtTime(info.freq * 0.5, now);
      filter.frequency.setValueAtTime(3200, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + duration * 0.8);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.32, now + 0.01);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.85);
    } else {
      // pure-sine
      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(info.freq, now);
      osc2.frequency.setValueAtTime(info.freq, now);
      filter.frequency.setValueAtTime(4000, now);
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.4, now + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    }

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    const voice = { source: osc1, osc2, noteGain, key };
    voices.add(voice);
    osc1.onended = () => voices.delete(voice);
    const stopAt = now + duration + 0.3;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    return info;
  }

  function stopSequence(keepKeys = false) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
    resumeSequence = null;
    if (media) {
      const { player, url } = media;
      media = null;
      player.onended = player.onerror = player.onpause = player.onplaying = null;
      player.pause();
      player.removeAttribute('src');
      player.load();
      URL.revokeObjectURL(url);
    }
    if (!ctx) {
      if (keepKeys !== true) held.clear();
      voices.clear();
      return;
    }
    for (const voice of voices) {
      if (keepKeys === true && voice.key) continue;
      try {
        const now = ctx.currentTime;
        voice.noteGain.gain.cancelScheduledValues(now);
        voice.noteGain.gain.setTargetAtTime(0, now, .008);
        voice.source.stop(now + .04);
        voice.osc2?.stop(now + .04);
      } catch {}
      voices.delete(voice);
    }
    if (keepKeys !== true) held.clear();
  }

  /**
   * Phát chuỗi nốt theo BPM. Hỗ trợ mảng chuỗi ['C4','E4'] hoặc mảng object [{note:'C4', duration:0.5}]
   */
  function playSequence(items, bpm = 110, onStep = null, onDone = null, preset = null) {
    stopSequence();
    if (!items || !items.length) return;
    let audio = ensureContext();
    const beat = 60 / (Number(bpm) > 0 ? Number(bpm) : 110);
    let index = 0;
    let nextTime;
    let waitingSince;
    let previousClock;
    let lastAdvance = performance.now();

    function wake() {
      clearTimeout(sequenceTimer);
      waitingSince = null;
      lastAdvance = performance.now();
      tick();
    }
    resumeSequence = wake;

    function fail(message) {
      stopSequence();
      onDone?.(false);
      window.MelodUI?.toast(message, 'error');
    }

    // Only advance on the audio clock. A suspended tab must not consume notes.
    function tick() {
      sequenceTimer = null;
      if (document.hidden) return;
      if (audio !== ctx || audio?.state === 'closed') {
        audio = ensureContext();
        nextTime = null;
        previousClock = undefined;
        index = Math.max(0, index - 1);
      }
      if (!audio) return fail('Không mở được âm thanh. Hãy thử bằng Safari hoặc Chrome.');
      const now = audio.currentTime;
      if (previousClock !== now) lastAdvance = performance.now();
      previousClock = now;
      if (audio.state !== 'running' || performance.now() - lastAdvance > 1000) {
        if (!waitingSince) {
          waitingSince = performance.now();
          if (audio.state === 'running') {
            // WebKit can report running while the device clock has stopped.
            audio.suspend().then(() => {
              if (resumeSequence === wake) ensureContext();
            }).catch(() => {});
          } else ensureContext();
        }
        if (performance.now() - waitingSince > 2000) {
          window.MelodUI?.toast('Âm thanh tạm ngưng. Chạm màn hình để tiếp tục.', 'info');
          return;
        }
        sequenceTimer = setTimeout(tick, 120);
        return;
      }
      waitingSince = null;
      if (nextTime == null) nextTime = now;
      if (nextTime > now + 0.005) {
        sequenceTimer = setTimeout(tick, Math.min(250, (nextTime - now) * 1000));
        return;
      }
      if (index === items.length) {
        resumeSequence = null;
        onDone?.();
        return;
      }
      const entry = items[index];
      const name = typeof entry === 'string' ? entry : entry.note;
      const length = noteSeconds(entry, beat);
      const info = playNote(name, Math.max(0.22, length * 0.9), preset);
      nextTime = Math.max(nextTime, now - 0.04) + length;
      if (index + 1 === items.length) nextTime += 0.12;
      sequenceTimer = setTimeout(tick, Math.min(250, length * 1000));
      onStep?.(name, index++, entry, info);
    }
    showMuteNotice();
    tick();
  }

  function showMuteNotice() {
    if (!masterVolume) {
      const notice = window.MelodUI?.toast('Trang đang tắt tiếng. ', 'info');
      if (notice) {
        const button = document.createElement('button');
        button.className = 'btn btn-sm btn-cyber';
        button.textContent = 'Bật tiếng';
        button.onclick = () => {
          ensureContext();
          const slider = document.getElementById('masterLevel') || document.getElementById('volRange');
          if (slider) {
            slider.value = slider.id === 'masterLevel' ? 70 : 0.7;
            slider.dispatchEvent(new Event('input'));
          } else {
            window.CyberAudio.setVolume(0.7);
          }
          notice.remove();
        };
        notice.append(button);
      }
    }
  }

  function playMetronomeClick(isAccent = false) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = isAccent ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isAccent ? 1180 : 760, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.065);
    gain.gain.setValueAtTime(isAccent ? 0.5 : 0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  function noteSeconds(entry, beat) {
    return beat * (entry.duration > 0 ? entry.duration * 2 : 1);
  }

  // Render short piano previews from the existing score and decoded samples.
  // A single media element keeps the rhythm independent of mobile JS timers.
  function renderPreview(items, bpm) {
    if (!items.length || samples.size !== anchors.length || !(bpm > 0)) return null;
    const rate = 24000;
    const timeline = [];
    let seconds = 0;
    for (const item of items) {
      const name = item.note || item;
      const info = NOTE_TABLE[name];
      const length = noteSeconds(item, 60 / bpm);
      if (!info || !(length > 0) || seconds + length > 45) return null;
      timeline.push({ name, info, item, start: seconds, length });
      seconds += length;
    }
    const pcm = new Float32Array(Math.ceil((seconds + 0.12) * rate));
    for (const { info, start, length } of timeline) {
      const { buffer, frequency, gain } = nearestSample(info);
      const left = buffer.getChannelData(0);
      const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;
      const stride = buffer.sampleRate * info.freq / (frequency * rate);
      // The C4 recording has a strong second harmonic. A half-period delay
      // attenuates even harmonics without changing the note or its tuning.
      const halfPeriod = Math.round(buffer.sampleRate / (2 * frequency));
      const balance = frequency === 261.1 ? 0.32 : 0;
      const offset = Math.round(start * rate);
      const end = Math.min(pcm.length - offset, Math.floor((length + 0.12) * rate));
      for (let i = 0; i < end; i++) {
        const pos = 0.007 * buffer.sampleRate + i * stride;
        const k = Math.floor(pos);
        if (k + 1 >= left.length) break;
        const x = (left[k] + right[k]) * 0.5;
        const y = (left[k+1] + right[k+1]) * 0.5;
        const envelope = Math.min(1, i / 48) * Math.exp(-Math.max(0, i/rate - length*0.84) / 0.048);
        const delayed = (left[k-halfPeriod] + right[k-halfPeriod]) * 0.5;
        pcm[offset+i] += (x + (y-x) * (pos-k) - balance*delayed) * gain * envelope * 1.45;
      }
    }
    const data = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    function tag(i, word) {
      for (let j = 0; j < word.length; j++) data.setUint8(i+j, word.charCodeAt(j));
    }
    tag(0, 'RIFF');
    data.setUint32(4, data.byteLength-8, true);
    tag(8, 'WAVEfmt ');
    data.setUint32(16, 16, true);
    data.setUint16(20, 1, true);
    data.setUint16(22, 1, true);
    data.setUint32(24, rate, true);
    data.setUint32(28, rate*2, true);
    data.setUint16(32, 2, true);
    data.setUint16(34, 16, true);
    tag(36, 'data');
    data.setUint32(40, pcm.length*2, true);
    for (let i = 0; i < pcm.length; i++) {
      data.setInt16(44+i*2, Math.round(32767 * Math.max(-1, Math.min(1, pcm[i]))), true);
    }
    return { timeline, pcm, rate, blob: new Blob([data.buffer], {type: 'audio/wav'}) };
  }

  function playMedia(render, onStep, onDone, fallback) {
    stopSequence();
    // Reuse the element that received the gesture on iOS.
    const player = previewPlayer ??= new Audio();
    const url = URL.createObjectURL(render.blob);
    let index = 0;
    let lastTime = -1;
    let lastAdvance;
    function fail() {
      if (media?.url === url) fallback();
    }
    function resume() {
      if (document.hidden || media?.url !== url) return;
      lastAdvance = performance.now();
      player.play()?.catch(error => {
        if (error.name !== 'AbortError') fail();
      });
      clearTimeout(sequenceTimer);
      sequenceTimer = setTimeout(update, 50);
    }
    function update() {
      if (media?.url !== url || document.hidden || player.paused) return;
      if (player.currentTime !== lastTime) lastAdvance = performance.now();
      lastTime = player.currentTime;
      if (performance.now() - lastAdvance > 1800) return fail();
      while (index < render.timeline.length && render.timeline[index].start <= player.currentTime + 0.005) {
        const {name, item, info} = render.timeline[index];
        onStep?.(name, index, item, info);
        index++;
        if (media?.url !== url) return;
      }
      sequenceTimer = setTimeout(update, 35);
    }
    media = { player, url, resume, render };
    player.setAttribute('playsinline', '');
    player.src = url;
    player.muted = !masterVolume;
    player.volume = masterVolume;
    player.onerror = fail;
    player.onended = () => {
      if (!player.ended || media?.url !== url) return;
      stopSequence();
      onDone?.();
    };
    player.onpause = () => {
      if (!document.hidden && player.paused && !player.ended && media?.url === url)
        window.MelodUI?.toast('Chạm màn hình để tiếp tục nghe.', 'info');
    };
    player.onplaying = () => {
      if (media?.url !== url) return;
      clearTimeout(sequenceTimer);
      update();
    };
    showMuteNotice();
    resume();
  }

  function getWaveformData() {
    if (media) {
      const { player, render } = media;
      if (player.paused || player.muted) return null;
      const start = Math.floor(player.currentTime * render.rate);
      return Uint8Array.from(render.pcm.subarray(start, start + 128),
        v => Math.max(0, Math.min(255, 128 + 128 * v * masterVolume)));
    }
    if (!analyser) return null;
    const arr = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteTimeDomainData(arr);
    return arr;
  }

  function playSong(song, onStep, onDone, instrument = 'grand-piano') {
    const presets = { sawtooth:'cyber-lead', square:'electro-pluck', triangle:'space-pad', sine:'pure-sine' };
    const sequence = window.MelodAPI?.songSequence?.(song) || song.notes;
    const preset = instrument === 'synth' ? presets[song.waveType] : instrument;
    const playLive = () => playSequence(sequence, song.bpm, onStep, onDone, preset);
    if (mobile && preset === 'grand-piano') {
      const render = renderPreview(sequence, song.bpm);
      if (render) return playMedia(render, onStep, onDone, playLive);
    }
    playLive();
  }
  window.addEventListener('blur', releaseAll);
  window.addEventListener('pagehide', e => { if (!e.persisted) stopSequence(); });
  window.CyberAudio = {
    unlock: ensureContext,
    playSong,
    pressKey(note, key) { return playNote(note, 0.85, null, key); },
    releaseKey,
    NOTE_TABLE,
    playNote,
    playSequence,
    stopSequence,
    playMetronomeClick,
    getWaveformData,
    setPreset(p) {
      currentPreset = p;
      localStorage.setItem(presetKey, p);
      if (p === 'grand-piano') loadPiano();
    },
    getPreset() {
      return currentPreset;
    },
    setVolume(v) {
      masterVolume = Math.max(0, Math.min(1, parseFloat(v)));
      localStorage.setItem('MELODEDU_VOLUME', String(masterVolume));
      if (media) {
        media.player.muted = !masterVolume;
        media.player.volume = masterVolume;
      }
      if (masterGain && ctx) masterGain.gain.setValueAtTime(masterVolume, ctx.currentTime);
    },
    getVolume() {
      return masterVolume;
    }
  };
})();
