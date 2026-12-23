/**
 * MelodEdu Cyber-Synth — Web Audio API Electronic Synthesizer Engine
 * Phát âm nốt nhạc thật, hỗ trợ nhiều âm sắc điện tử (Cyber Lead, Space Pad, Pluck, Sine),
 * phát chuỗi giai điệu theo từng bước và tạo xung nhịp Metronome điện tử.
 */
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
  let currentPreset = localStorage.getItem('MELODEDU_SYNTH_PRESET') || 'cyber-lead';
  let masterVolume = parseFloat(localStorage.getItem('MELODEDU_VOLUME') || '0.7');
  let seqTimers = [];
  const voices = new Set();

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = masterVolume;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playNote(noteName, duration = 0.55, presetOverride = null) {
    const info = NOTE_TABLE[noteName];
    if (!info) return null;
    const audioCtx = ensureContext();
    const now = audioCtx.currentTime;
    const preset = presetOverride || currentPreset;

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
    const voice = { osc1, osc2, noteGain };
    voices.add(voice);
    osc1.onended = () => voices.delete(voice);
    const stopAt = now + duration + 0.3;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    return info;
  }

  function stopSequence() {
    seqTimers.forEach((t) => clearTimeout(t));
    seqTimers = [];
    for (const voice of voices) {
      const now = ctx.currentTime;
      voice.noteGain.gain.cancelScheduledValues(now);
      voice.noteGain.gain.setTargetAtTime(0, now, .008);
      voice.osc1.stop(now + .04);
      voice.osc2.stop(now + .04);
    }
    voices.clear();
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
  window.addEventListener('pagehide', stopSequence);
  window.CyberAudio = {
    playSong,
    NOTE_TABLE,
    playNote,
    playSequence,
    stopSequence,
    playMetronomeClick,
    getWaveformData,
    setPreset(p) {
      currentPreset = p;
      localStorage.setItem('MELODEDU_SYNTH_PRESET', p);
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
