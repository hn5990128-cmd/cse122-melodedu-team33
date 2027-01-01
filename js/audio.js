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
  let seqTimers = [];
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
  function loadPiano() {
    if (loading) return loading;
    if (location.protocol === 'file:' || !window.OfflineAudioContext) return Promise.resolve();
    const decoder = new OfflineAudioContext(2, 1, 44100);
    loading = Promise.all(anchors.map(async ([name, frequency], index) => {
      try {
        const response = await fetch(new URL(name + '.mp3', sampleRoot));
        if (!response.ok) throw new Error(response.statusText);
        const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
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
    }));
    return loading;
  }
  if (document.querySelector('#heroPadGrid, #demoPianoGrid, #pianoCanvas, #presetSelect, #quizQuestionsContainer') ||
      (currentPreset === 'grand-piano' && document.getElementById('app-shell'))) loadPiano();

  const held = new Map();
  function releaseKey(key) {
    const voice = held.get(key);
    if (!voice) return;
    held.delete(key);
    const when = Math.max(ctx.currentTime, voice.start + 0.16);
    voice.noteGain.gain.setTargetAtTime(0, when, 0.105);
    voice.source.stop(when + 0.75);
  }
  function releaseAll() {
    for (const key of held.keys()) releaseKey(key);
  }

  function playPiano(info, duration, key) {
    const pitch = Math.round(12 * Math.log2(info.freq / 220));
    const nearest = [...samples.keys()].sort((a,b) => Math.abs(a-pitch) - Math.abs(b-pitch))[0];
    const sample = samples.get(nearest);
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

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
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
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playNote(noteName, duration = 0.55, presetOverride = null, key = null) {
    const info = NOTE_TABLE[noteName];
    if (!info) return null;
    const audioCtx = ensureContext();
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
    seqTimers.forEach((t) => clearTimeout(t));
    seqTimers = [];
    for (const voice of voices) {
      if (keepKeys === true && voice.key) continue;
      const now = ctx.currentTime;
      voice.noteGain.gain.cancelScheduledValues(now);
      voice.noteGain.gain.setTargetAtTime(0, now, .008);
      voice.source.stop(now + .04);
      voice.osc2?.stop(now + .04);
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
    ensureContext();
    const beatMs = (60 / bpm) * 1000;
    let elapsedMs = 0;

    items.forEach((entry, index) => {
      const noteName = typeof entry === 'string' ? entry : entry.note;
      const beats = typeof entry === 'object' && entry.duration ? entry.duration * 2 : 1;
      const noteDurSec = Math.max(0.22, (beats * beatMs) / 1000 * 0.9);

      const timer = setTimeout(() => {
        const info = playNote(noteName, noteDurSec, preset);
        if (onStep) onStep(noteName, index, entry, info);
      }, elapsedMs);
      seqTimers.push(timer);

      elapsedMs += beats * beatMs;
    });

    const endTimer = setTimeout(() => {
      if (onDone) onDone();
    }, elapsedMs + 120);
    seqTimers.push(endTimer);
  }

  function playMetronomeClick(isAccent = false) {
    const audioCtx = ensureContext();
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

  function getWaveformData() {
    if (!analyser) return null;
    const arr = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteTimeDomainData(arr);
    return arr;
  }

  function playSong(song, onStep, onDone) {
    const presets = { sawtooth:'cyber-lead', square:'electro-pluck', triangle:'space-pad', sine:'pure-sine' };
    playSequence(song.notes, song.bpm, onStep, onDone, presets[song.waveType]);
  }
  window.addEventListener('blur', releaseAll);
  window.addEventListener('pagehide', stopSequence);
  window.CyberAudio = {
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
      if (masterGain && ctx) masterGain.gain.setValueAtTime(masterVolume, ctx.currentTime);
    },
    getVolume() {
      return masterVolume;
    }
  };
})();
