var CardboardGame = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // <stdin>
  var stdin_exports = {};
  __export(stdin_exports, {
    CREDIT_CAST: () => CREDIT_CAST,
    CREDIT_FOOTER: () => CREDIT_FOOTER,
    CREDIT_JOKES: () => CREDIT_JOKES,
    CREDIT_ROLES: () => CREDIT_ROLES,
    CREDIT_STORY: () => CREDIT_STORY,
    CardboardGameEngine: () => CardboardGameEngine,
    DIFFICULTY_LABEL: () => DIFFICULTY_LABEL,
    DIFFICULTY_LIVES: () => DIFFICULTY_LIVES,
    DIFFICULTY_OPTIONS: () => DIFFICULTY_OPTIONS,
    POSTCARDS: () => POSTCARDS,
    audio: () => audio,
    inputManager: () => inputManager,
    livesWord: () => livesWord
  });

  // src/game/music.ts
  var MAJOR = [0, 2, 4, 5, 7, 9, 11];
  var MINOR = [0, 2, 3, 5, 7, 8, 10];
  var DORIAN = [0, 2, 3, 5, 7, 9, 10];
  var MIXOLYDIAN = [0, 2, 4, 5, 7, 9, 10];
  var LYDIAN = [0, 2, 4, 6, 7, 9, 11];
  var HARMONIC = [0, 2, 3, 5, 7, 8, 11];
  var PHRYGIAN = [0, 1, 3, 5, 7, 8, 10];
  var MINOR_PENT = [0, 3, 5, 7, 10];
  var MAJOR_PENT = [0, 2, 4, 7, 9];
  var TRACKS = [
    {
      name: "Опушка Мастерской",
      bpm: 96,
      root: 293.66,
      scale: MAJOR,
      cutoff: 6e3,
      echo: 0,
      density: 0.55,
      seed: 11,
      chords: [0, 3, 4, 0],
      lead: { wave: "triangle", peak: 0.16, attack: 0.01, release: 0.4, octave: 1 },
      bass: { wave: "sine", peak: 0.2, attack: 0.01, release: 0.25, pattern: "walk" },
      perc: "tick"
    },
    {
      name: "Бумажные Кроны",
      bpm: 112,
      root: 196,
      scale: MIXOLYDIAN,
      cutoff: 5200,
      echo: 0.18,
      density: 0.6,
      seed: 23,
      chords: [0, 5, 3, 4],
      lead: { wave: "triangle", peak: 0.15, attack: 5e-3, release: 0.18, octave: 1 },
      bass: { wave: "triangle", peak: 0.16, attack: 0.01, release: 0.2, pattern: "pulse" },
      perc: "shaker"
    },
    {
      name: "Чернильное Болото",
      bpm: 84,
      root: 164.81,
      scale: DORIAN,
      cutoff: 3600,
      echo: 0.3,
      density: 0.42,
      seed: 37,
      chords: [0, 3, 0, 6],
      lead: { wave: "sine", peak: 0.16, attack: 0.04, release: 0.8, octave: 1 },
      bass: { wave: "sine", peak: 0.18, attack: 0.05, release: 0.5, pattern: "walk" },
      pad: { wave: "sawtooth", peak: 0.03, attack: 0.5, release: 0.6 },
      perc: "drip"
    },
    {
      name: "Полёт над Бумажными Вершинами",
      bpm: 138,
      root: 329.63,
      scale: MAJOR_PENT,
      cutoff: 6800,
      echo: 0.28,
      density: 0.68,
      seed: 39,
      chords: [0, 3, 4, 0],
      lead: { wave: "triangle", peak: 0.14, attack: 5e-3, release: 0.22, octave: 1 },
      bass: { wave: "sine", peak: 0.17, attack: 5e-3, release: 0.12, pattern: "drive" },
      arp: { wave: "sine", peak: 0.045, attack: 2e-3, release: 0.08 },
      perc: "shaker"
    },
    {
      name: "Затонувший Архив",
      bpm: 92,
      root: 220,
      scale: MINOR_PENT,
      cutoff: 2600,
      echo: 0.12,
      density: 0.5,
      seed: 41,
      chords: [0, 2, 3, 0],
      lead: { wave: "square", peak: 0.08, attack: 0.01, release: 0.3, octave: 1 },
      bass: { wave: "triangle", peak: 0.18, attack: 0.01, release: 0.25, pattern: "walk" },
      perc: "tick"
    },
    {
      name: "Недорисованная Опушка",
      bpm: 78,
      root: 246.94,
      scale: MAJOR,
      cutoff: 4100,
      echo: 0.34,
      density: 0.32,
      seed: 53,
      chords: [0, 1, 4, 3],
      lead: { wave: "sine", peak: 0.13, attack: 0.035, release: 0.75, octave: 1 },
      bass: { wave: "triangle", peak: 0.12, attack: 0.02, release: 0.5, pattern: "walk" },
      pad: { wave: "sine", peak: 0.025, attack: 0.7, release: 0.8 },
      perc: "tick"
    },
    {
      name: "Башня Шепчущего Бора",
      bpm: 120,
      root: 261.63,
      scale: LYDIAN,
      cutoff: 7e3,
      echo: 0.2,
      density: 0.5,
      seed: 59,
      chords: [0, 4, 1, 3],
      lead: { wave: "sine", peak: 0.14, attack: 5e-3, release: 0.9, octave: 1 },
      bass: { wave: "sine", peak: 0.18, attack: 0.01, release: 0.3, pattern: "walk" },
      arp: { wave: "triangle", peak: 0.05, attack: 3e-3, release: 0.05 },
      perc: "shaker"
    },
    {
      name: "Ночной Бор Фонарей",
      bpm: 66,
      root: 110,
      scale: MINOR,
      cutoff: 2400,
      echo: 0.42,
      density: 0.28,
      seed: 67,
      chords: [0, 5, 3, 6],
      lead: { wave: "sine", peak: 0.14, attack: 0.02, release: 1.6, octave: 1 },
      bass: { wave: "sine", peak: 0.1, attack: 0.2, release: 1, pattern: "walk" },
      pad: { wave: "triangle", peak: 0.05, attack: 0.8, release: 1 },
      perc: "drip"
    },
    {
      name: "Лес Бабы Яги",
      bpm: 72,
      root: 110,
      scale: PHRYGIAN,
      cutoff: 1900,
      echo: 0.36,
      density: 0.4,
      seed: 73,
      chords: [0, 1, 5, 4],
      lead: { wave: "triangle", peak: 0.12, attack: 0.03, release: 0.7, octave: 1 },
      bass: { wave: "triangle", peak: 0.15, attack: 0.02, release: 0.35, pattern: "pulse" },
      pad: { wave: "sine", peak: 0.03, attack: 0.8, release: 0.9 },
      perc: "tick"
    },
    {
      name: "Подземелье под Шепчущим Бором",
      bpm: 58,
      root: 98,
      scale: HARMONIC,
      cutoff: 1500,
      echo: 0.5,
      density: 0.22,
      seed: 61,
      chords: [0, 5, 3, 4],
      lead: { wave: "sine", peak: 0.12, attack: 0.06, release: 1.5, octave: 1 },
      bass: { wave: "sine", peak: 0.17, attack: 0.08, release: 1.1, pattern: "walk" },
      pad: { wave: "sawtooth", peak: 0.022, attack: 0.9, release: 1.2 },
      perc: "drip"
    },
    {
      name: "Закулисье Театра Теней",
      bpm: 128,
      root: 146.83,
      scale: HARMONIC,
      cutoff: 2200,
      echo: 0.08,
      density: 0.65,
      seed: 71,
      chords: [0, 0, 5, 4],
      lead: { wave: "square", peak: 0.06, attack: 5e-3, release: 0.12, octave: 1 },
      bass: { wave: "sawtooth", peak: 0.07, attack: 5e-3, release: 0.1, pattern: "drive" },
      perc: "kick"
    },
    {
      name: "Сердце Театра Теней",
      bpm: 144,
      root: 146.83,
      scale: MINOR,
      cutoff: 3200,
      echo: 0.22,
      density: 0.72,
      seed: 83,
      chords: [0, 5, 6, 4],
      lead: { wave: "sawtooth", peak: 0.06, attack: 5e-3, release: 0.14, octave: 1 },
      bass: { wave: "sawtooth", peak: 0.07, attack: 3e-3, release: 0.08, pattern: "drive" },
      arp: { wave: "square", peak: 0.025, attack: 2e-3, release: 0.04 },
      perc: "kick"
    },
    {
      name: "Горящий Картон",
      bpm: 152,
      root: 146.83,
      scale: HARMONIC,
      cutoff: 3e3,
      echo: 0.1,
      density: 0.8,
      seed: 89,
      chords: [0, 3, 4, 5],
      lead: { wave: "sawtooth", peak: 0.05, attack: 4e-3, release: 0.1, octave: 1 },
      bass: { wave: "sawtooth", peak: 0.06, attack: 3e-3, release: 0.07, pattern: "drive" },
      arp: { wave: "square", peak: 0.022, attack: 2e-3, release: 0.04 },
      perc: "kick"
    },
    {
      name: "Угольная опушка",
      bpm: 64,
      root: 130.81,
      scale: PHRYGIAN,
      cutoff: 1700,
      echo: 0.4,
      density: 0.35,
      seed: 101,
      chords: [0, 1, 4, 5],
      lead: { wave: "sine", peak: 0.13, attack: 0.03, release: 0.8, octave: 1 },
      bass: { wave: "sine", peak: 0.18, attack: 0.05, release: 0.6, pattern: "walk" },
      perc: "drip"
    },
    {
      name: "Перепутанные тропы",
      bpm: 70,
      root: 116.54,
      scale: HARMONIC,
      cutoff: 2000,
      echo: 0.3,
      density: 0.4,
      seed: 103,
      chords: [0, 5, 3, 4],
      lead: { wave: "triangle", peak: 0.12, attack: 0.02, release: 0.5, octave: 1 },
      bass: { wave: "triangle", peak: 0.15, attack: 0.02, release: 0.3, pattern: "pulse" },
      perc: "tick"
    },
    {
      name: "Лестница наизнанку",
      bpm: 84,
      root: 146.83,
      scale: MINOR,
      cutoff: 2600,
      echo: 0.25,
      density: 0.5,
      seed: 107,
      chords: [0, 3, 5, 4],
      lead: { wave: "triangle", peak: 0.13, attack: 0.01, release: 0.4, octave: 1 },
      bass: { wave: "sine", peak: 0.17, attack: 0.01, release: 0.3, pattern: "walk" },
      perc: "tick"
    },
    {
      name: "Полёт на метле",
      bpm: 150,
      root: 196,
      scale: MINOR,
      cutoff: 4200,
      echo: 0.15,
      density: 0.7,
      seed: 109,
      chords: [0, 5, 6, 4],
      lead: { wave: "sawtooth", peak: 0.05, attack: 0.004, release: 0.12, octave: 1 },
      bass: { wave: "sawtooth", peak: 0.06, attack: 0.003, release: 0.07, pattern: "drive" },
      arp: { wave: "square", peak: 0.022, attack: 0.002, release: 0.04 },
      perc: "kick"
    },
    {
      name: "Логово Ведьмы",
      bpm: 140,
      root: 110,
      scale: PHRYGIAN,
      cutoff: 2800,
      echo: 0.3,
      density: 0.66,
      seed: 113,
      chords: [0, 1, 4, 5],
      lead: { wave: "sawtooth", peak: 0.055, attack: 0.005, release: 0.14, octave: 1 },
      bass: { wave: "sawtooth", peak: 0.065, attack: 0.003, release: 0.08, pattern: "drive" },
      arp: { wave: "square", peak: 0.022, attack: 0.002, release: 0.04 },
      perc: "kick"
    },
    {
      name: "Заставка",
      bpm: 76,
      root: 174.61,
      scale: MAJOR_PENT,
      cutoff: 5e3,
      echo: 0.25,
      density: 0.45,
      seed: 97,
      chords: [0, 3, 4, 0],
      lead: { wave: "triangle", peak: 0.15, attack: 0.02, release: 0.6, octave: 1 },
      bass: { wave: "sine", peak: 0.16, attack: 0.02, release: 0.5, pattern: "walk" },
      pad: { wave: "sine", peak: 0.03, attack: 0.6, release: 0.8 },
      perc: "none"
    }
  ];
  var SLOTS = 32;
  function mulberry32(seed) {
    let a = seed | 0;
    return () => {
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function buildMelody(def) {
    const rnd = mulberry32(def.seed);
    const out = [];
    let deg = 0;
    for (let i = 0; i < SLOTS; i++) {
      const strong = i % 8 === 0 || i % 8 === 4;
      const sounding = i === 0 || i === SLOTS - 1 || rnd() < def.density + (strong ? 0.2 : -0.05);
      if (!sounding) {
        out.push(null);
        continue;
      }
      const p = rnd();
      const step = p < 0.34 ? 1 : p < 0.6 ? -1 : p < 0.72 ? 2 : p < 0.84 ? -2 : p < 0.92 ? 0 : rnd() < 0.5 ? 4 : -4;
      deg = Math.max(-3, Math.min(6, deg + step));
      out.push(deg);
    }
    out[0] = 0;
    out[SLOTS - 1] = 0;
    return out;
  }
  function freqOf(def, deg, octave = 0) {
    const n = def.scale.length;
    const oct = Math.floor(deg / n);
    const idx = (deg % n + n) % n;
    return def.root * Math.pow(2, (def.scale[idx] + 12 * (oct + octave)) / 12);
  }
  var MusicPlayer = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "out", null);
      __publicField(this, "noise", null);
      __publicField(this, "wanted", null);
      __publicField(this, "live", null);
      __publicField(this, "timer", null);
    }
    attach(ctx, out) {
      this.ctx = ctx;
      this.out = out;
      const len = Math.floor(ctx.sampleRate * 0.5);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noise = buf;
      if (this.wanted !== null) this.play(this.wanted);
    }
    play(index) {
      this.wanted = index;
      if (!this.ctx || !this.out) return;
      if (this.live && this.live.index === index) return;
      if (this.live) this.fadeOut(this.live);
      this.live = this.startTrack(index);
      if (this.timer === null) {
        this.timer = window.setInterval(() => this.schedule(), 25);
      }
    }
    stop() {
      this.wanted = null;
      if (this.live) {
        this.fadeOut(this.live);
        this.live = null;
      }
      if (this.timer !== null) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }
    startTrack(index) {
      const ctx = this.ctx;
      const out = this.out;
      const def = TRACKS[index] ?? TRACKS[18];
      const now = ctx.currentTime;
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(1e-4, now);
      bus.gain.exponentialRampToValueAtTime(1, now + 1);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = def.cutoff;
      filter.Q.value = 0.4;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      bus.connect(filter);
      filter.connect(master);
      master.connect(out);
      const nodes = [bus, filter, master];
      if (def.echo > 0) {
        const delay = ctx.createDelay(2);
        delay.delayTime.value = 60 / def.bpm * 0.75;
        const feedback = ctx.createGain();
        feedback.gain.value = def.echo;
        const wet = ctx.createGain();
        wet.gain.value = 0.55;
        filter.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wet);
        wet.connect(out);
        nodes.push(delay, feedback, wet);
      }
      return {
        index,
        def,
        bus,
        nodes,
        melody: buildMelody(def),
        slot: 0,
        nextTime: now + 0.15,
        eighth: 60 / def.bpm / 2,
        rnd: mulberry32(def.seed * 7 + 3)
      };
    }
    fadeOut(track) {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      track.bus.gain.cancelScheduledValues(now);
      track.bus.gain.setValueAtTime(Math.max(1e-4, track.bus.gain.value), now);
      track.bus.gain.exponentialRampToValueAtTime(1e-4, now + 0.9);
      window.setTimeout(() => {
        track.nodes.forEach((n) => n.disconnect());
      }, 1300);
    }
    schedule() {
      const ctx = this.ctx;
      const track = this.live;
      if (!ctx || !track) return;
      const horizon = ctx.currentTime + 0.18;
      while (track.nextTime < horizon) {
        this.playSlot(track, track.nextTime, track.slot);
        track.nextTime += track.eighth;
        track.slot = (track.slot + 1) % SLOTS;
      }
    }
    playSlot(tr, t, slot) {
      const def = tr.def;
      const bus = tr.bus;
      const beat = slot % 8;
      const chord = def.chords[Math.floor(slot / 8) % def.chords.length];
      const lead = tr.melody[slot];
      if (lead !== null) {
        this.voice(bus, def.lead, t, freqOf(def, lead, def.lead.octave), tr.eighth * 1.6);
      }
      const bassDeg = chord - 7;
      if (def.bass.pattern === "walk" && (beat === 0 || beat === 4)) {
        this.voice(bus, def.bass, t, freqOf(def, beat === 0 ? bassDeg : bassDeg + 4), tr.eighth * 3.2);
      }
      if (def.bass.pattern === "pulse" && beat % 2 === 0) {
        this.voice(bus, def.bass, t, freqOf(def, bassDeg + (beat % 4 === 2 ? 4 : 0)), tr.eighth * 1.7);
      }
      if (def.bass.pattern === "drive") {
        this.voice(bus, def.bass, t, freqOf(def, bassDeg + (beat % 2 === 1 ? 7 : 0)), tr.eighth * 0.9);
      }
      if (def.pad && beat === 0) {
        for (const off of [0, 2, 4]) {
          this.voice(bus, def.pad, t, freqOf(def, chord + off), tr.eighth * 8);
        }
      }
      if (def.arp) {
        const offs = [0, 2, 4, 2];
        for (let k = 0; k < 2; k++) {
          const off = offs[(slot * 2 + k) % 4];
          this.voice(bus, def.arp, t + k * tr.eighth / 2, freqOf(def, chord + off + 7), tr.eighth * 0.45);
        }
      }
      switch (def.perc) {
        case "tick":
          if (beat % 2 === 1) this.click(bus, t, 1800, 0.05, 0.03);
          break;
        case "shaker":
          this.hit(bus, t, 6500, beat % 2 === 0 ? 0.05 : 0.025, 0.03);
          break;
        case "kick":
          if (beat === 0 || beat === 4 || def.bass.pattern === "drive" && beat === 6) {
            this.kick(bus, t);
          } else if (beat === 2 || beat === 6) {
            this.hit(bus, t, 2500, 0.05, 0.05);
          }
          break;
        case "drip":
          if (tr.rnd() < 0.14) this.drip(bus, t + tr.rnd() * tr.eighth);
          break;
        default:
          break;
      }
    }
    voice(bus, v, t, freq, dur) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.wave;
      osc.frequency.setValueAtTime(freq, t);
      const end = t + Math.max(dur, v.attack) + v.release;
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(v.peak, t + v.attack);
      g.gain.exponentialRampToValueAtTime(1e-4, end);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(end + 0.05);
    }
    click(bus, t, freq, peak, dur) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(peak, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
    hit(bus, t, highpass, peak, dur) {
      const ctx = this.ctx;
      if (!this.noise) return;
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = highpass;
      const g = ctx.createGain();
      g.gain.setValueAtTime(peak, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      src.connect(f);
      f.connect(g);
      g.connect(bus);
      src.start(t, Math.random() * 0.4, dur + 0.02);
    }
    kick(bus, t) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.18);
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.22);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.24);
    }
    drip(bus, t) {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1200, t);
      osc.frequency.exponentialRampToValueAtTime(2300, t + 0.2);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.25);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.27);
    }
  };
  var music = new MusicPlayer();

  // src/game/audio.ts
  var CardboardAudio = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "masterGain", null);
      __publicField(this, "musicGain", null);
      __publicField(this, "sfxGain", null);
      __publicField(this, "muted", false);
      __publicField(this, "noiseBuffer", null);
    }
    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);
        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.42;
        this.musicGain.connect(this.masterGain);
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.65;
        this.sfxGain.connect(this.masterGain);
        const length = this.ctx.sampleRate * 0.6;
        const buf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * (0.7 + 0.3 * Math.sin(i * 0.08));
        }
        this.noiseBuffer = buf;
        music.attach(this.ctx, this.musicGain);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
    }
    isMuted() {
      return this.muted;
    }
    toggleMute() {
      this.muted = !this.muted;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.04);
      }
      return this.muted;
    }
    /** Starts the soundtrack of a level (0..12) or the title theme (13). */
    requestMusic(trackIndex) {
      music.play(trackIndex);
    }
    stopMusic() {
      music.stop();
    }
    playPaperNoise(duration, filterFreq, gainPeak, q = 1.6) {
      if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.value = q;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(now, Math.random() * 0.25, duration);
    }
    playTone(type, startFreq, endFreq, duration, peak) {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration * 0.8);
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }
    playStep() {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      this.playTone("sine", 145 + Math.random() * 35, 68, 0.05, 0.11);
      this.playPaperNoise(0.04, 1500 + Math.random() * 400, 0.06);
    }
    playJump() {
      this.playTone("triangle", 220, 480, 0.16, 0.16);
      this.playPaperNoise(0.09, 2100, 0.1);
    }
    playLand() {
      this.playTone("sine", 125, 48, 0.09, 0.22);
      this.playPaperNoise(0.06, 950, 0.11);
    }
    playBounce() {
      this.playTone("sine", 190, 640, 0.26, 0.24);
    }
    playGlideOpen() {
      this.playPaperNoise(0.18, 2500, 0.14, 1.1);
    }
    playCardboardFold() {
      this.playPaperNoise(0.16, 1100, 0.18, 2);
    }
    playLanternPulse() {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.035);
        gain.gain.setValueAtTime(1e-3, now + i * 0.035);
        gain.gain.linearRampToValueAtTime(0.15, now + i * 0.035 + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.035 + 0.55);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + i * 0.035);
        osc.stop(now + i * 0.035 + 0.6);
      });
      this.playPaperNoise(0.14, 3400, 0.07);
    }
    playStarPickup() {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      const now = this.ctx.currentTime;
      [784, 987.77, 1318.5].forEach((f, i) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + i * 0.06);
        gain.gain.setValueAtTime(0.16, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.06 + 0.32);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.34);
      });
    }
    playThreadCollect() {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + i * 0.08);
        gain.gain.setValueAtTime(1e-3, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.2, now + i * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.08 + 0.9);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.95);
      });
    }
    playHurt() {
      this.playTone("sawtooth", 210, 92, 0.24, 0.16);
      this.playPaperNoise(0.14, 1300, 0.2);
    }
    playUiClick() {
      this.playPaperNoise(0.045, 2200, 0.1);
    }
    playVoiceBlip(speaker) {
      if (!this.ctx || !this.sfxGain || this.muted) return;
      const now = this.ctx.currentTime;
      const pitchMap = {
        nastya: 520,
        fyodor: 270,
        arkadiy: 195,
        shurshik: 660,
        matryona: 330,
        crow: 230,
        leviathan: 165,
        tailor: 290,
        yaga: 245,
        witch: 200,
        narrator: 410
      };
      const base = pitchMap[speaker] || 420;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = speaker === "arkadiy" ? "sawtooth" : speaker === "matryona" ? "sine" : "triangle";
      const freq = base + (Math.random() - 0.5) * 65;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.07, now + 0.045);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.052);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.055);
    }
  };
  var audio = new CardboardAudio();

  // src/game/difficulty.ts
  var DIFFICULTY_LIVES = {
    easy: 5,
    normal: 3,
    hard: 1
  };
  var DIFFICULTY_LABEL = {
    easy: "Лёгкий",
    normal: "Нормальный",
    hard: "Сложный"
  };
  var DIFFICULTY_OPTIONS = [
    {
      id: "easy",
      title: "Лёгкий",
      description: "5 жизней на всю игру: 3 основные и ещё 2 запасные.",
      lives: 5
    },
    {
      id: "normal",
      title: "Нормальный",
      description: "3 жизни на всю игру — обычный режим без изменений.",
      lives: 3
    },
    {
      id: "hard",
      title: "Сложный",
      description: "Всего 1 жизнь на всю игру. Любая потеря сердец ведёт к концу.",
      lives: 1
    }
  ];
  function livesWord(count) {
    const n = Math.abs(count) % 100;
    const last = n % 10;
    if (n > 10 && n < 20) return "жизней";
    if (last > 1 && last < 5) return "жизни";
    if (last === 1) return "жизнь";
    return "жизней";
  }

  // src/game/eggGame.ts
  var EGG_CHUTES = [330, 480, 620, 770];
  var EGG_START_Y = 178;
  var EGG_FLOOR = 560;
  var EGG_GOAL = 15;
  var EGG_MAX_MISSED = 3;
  var EGG_MIN_X = 250;
  var EGG_MAX_X = 850;
  var EGG_BASKET_SPEED = 470;
  function newEggGame() {
    return { caught: 0, missed: 0, basket: 0.5, spawn: 0.8, time: 0, eggs: [], flash: 0 };
  }

  // src/game/flight.ts
  function flightObstaclePosition(obstacle, time) {
    return {
      x: obstacle.x + Math.sin(time * 0.78 + obstacle.phase) * (obstacle.driftX ?? 0),
      y: obstacle.y + Math.sin(time * obstacle.frequency + obstacle.phase) * obstacle.amplitude
    };
  }

  // src/game/input.ts
  var InputManager = class {
    constructor() {
      __publicField(this, "keysDown", /* @__PURE__ */ new Set());
      __publicField(this, "keysTapped", /* @__PURE__ */ new Set());
      __publicField(this, "prevKeysDown", /* @__PURE__ */ new Set());
      __publicField(this, "prevPadButtons", []);
      __publicField(this, "prevStickUp", false);
      __publicField(this, "prevStickDown", false);
      __publicField(this, "prevStickLeft", false);
      __publicField(this, "prevStickRight", false);
      __publicField(this, "inputMode", "keyboard");
      __publicField(this, "gamepadConnected", false);
      __publicField(this, "gamepadName", "");
      __publicField(this, "activeGamepadIndex", null);
      __publicField(this, "attached", false);
      __publicField(this, "onKeyDown", (e) => {
        const code = e.code;
        if (code === "Space" || code === "ArrowUp" || code === "ArrowDown" || code === "ArrowLeft" || code === "ArrowRight") {
          e.preventDefault();
        }
        this.keysDown.add(code);
        this.keysTapped.add(code);
        this.inputMode = "keyboard";
      });
      __publicField(this, "onKeyUp", (e) => {
        this.keysDown.delete(e.code);
      });
      __publicField(this, "onBlur", () => {
        this.keysDown.clear();
        this.keysTapped.clear();
      });
      __publicField(this, "onGamepadConnected", (e) => {
        this.gamepadConnected = true;
        this.activeGamepadIndex = e.gamepad.index;
        this.gamepadName = this.formatGamepadName(e.gamepad.id);
        this.inputMode = "gamepad";
        this.rumble(0.25, 0.45, 140);
      });
      __publicField(this, "onGamepadDisconnected", (e) => {
        if (this.activeGamepadIndex === e.gamepad.index) {
          this.activeGamepadIndex = null;
        }
        this.refreshGamepadList();
      });
    }
    formatGamepadName(raw) {
      if (!raw) return "Геймпад";
      const lower = raw.toLowerCase();
      if (lower.includes("dualsense") || lower.includes("054c")) return "PlayStation Контроллер";
      if (lower.includes("xbox") || lower.includes("xinput") || lower.includes("045e")) return "Xbox Геймпад";
      if (lower.includes("pro controller") || lower.includes("nintendo")) return "Switch Pro Контроллер";
      const clean = raw.replace(/\s*\(.*?\)\s*/g, "").trim();
      return clean.length > 24 ? clean.slice(0, 24) + "…" : clean || "Геймпад";
    }
    refreshGamepadList() {
      if (!navigator.getGamepads) return null;
      let pads = [];
      try {
        pads = navigator.getGamepads();
      } catch {
      }
      let chosen = null;
      if (this.activeGamepadIndex !== null && pads[this.activeGamepadIndex]) {
        chosen = pads[this.activeGamepadIndex];
      } else {
        for (let i = 0; i < pads.length; i++) {
          if (pads[i] && pads[i].connected) {
            chosen = pads[i];
            this.activeGamepadIndex = i;
            break;
          }
        }
      }
      if (chosen) {
        this.gamepadConnected = true;
        this.gamepadName = this.formatGamepadName(chosen.id);
      } else {
        this.gamepadConnected = false;
        this.gamepadName = "";
        this.activeGamepadIndex = null;
      }
      return chosen;
    }
    attach() {
      if (this.attached) return;
      this.attached = true;
      window.addEventListener("keydown", this.onKeyDown, { passive: false });
      window.addEventListener("keyup", this.onKeyUp);
      window.addEventListener("blur", this.onBlur);
      window.addEventListener("gamepadconnected", this.onGamepadConnected);
      window.addEventListener("gamepaddisconnected", this.onGamepadDisconnected);
      this.refreshGamepadList();
    }
    detach() {
      if (!this.attached) return;
      this.attached = false;
      window.removeEventListener("keydown", this.onKeyDown);
      window.removeEventListener("keyup", this.onKeyUp);
      window.removeEventListener("blur", this.onBlur);
      window.removeEventListener("gamepadconnected", this.onGamepadConnected);
      window.removeEventListener("gamepaddisconnected", this.onGamepadDisconnected);
    }
    rumble(strong = 0.35, weak = 0.5, duration = 120) {
      const pad = this.refreshGamepadList();
      if (!pad) return;
      const actuator = pad.vibrationActuator;
      if (actuator && typeof actuator.playEffect === "function") {
        actuator.playEffect("dual-rumble", {
          startDelay: 0,
          duration,
          weakMagnitude: Math.min(1, Math.max(0, weak)),
          strongMagnitude: Math.min(1, Math.max(0, strong))
        }).catch(() => {
        });
      }
    }
    keyJustPressed(codes) {
      return codes.some((c) => this.keysTapped.has(c) || this.keysDown.has(c) && !this.prevKeysDown.has(c));
    }
    keyHeld(codes) {
      return codes.some((c) => this.keysDown.has(c));
    }
    poll() {
      const pad = this.refreshGamepadList();
      let moveX = 0;
      if (this.keyHeld(["ArrowLeft", "KeyA"])) moveX -= 1;
      if (this.keyHeld(["ArrowRight", "KeyD"])) moveX += 1;
      let moveY = 0;
      if (this.keyHeld(["ArrowUp", "KeyW"])) moveY -= 1;
      if (this.keyHeld(["ArrowDown", "KeyS"])) moveY += 1;
      let jumpHeld = this.keyHeld(["Space", "ArrowUp", "KeyW", "KeyZ"]);
      let jumpPressed = this.keyJustPressed(["Space", "ArrowUp", "KeyW", "KeyZ"]);
      let lanternPressed = this.keyJustPressed(["KeyE", "KeyX", "ShiftLeft", "ShiftRight", "KeyK"]);
      let interactPressed = this.keyJustPressed(["KeyE", "KeyF", "Enter", "ArrowUp", "KeyW"]);
      let pausePressed = this.keyJustPressed(["Escape", "KeyP"]);
      let navUp = this.keyJustPressed(["ArrowUp", "KeyW"]);
      let navDown = this.keyJustPressed(["ArrowDown", "KeyS"]);
      let navLeft = this.keyJustPressed(["ArrowLeft", "KeyA"]);
      let navRight = this.keyJustPressed(["ArrowRight", "KeyD"]);
      let navConfirm = this.keyJustPressed(["Enter", "Space", "KeyE"]);
      let navBack = this.keyJustPressed(["Escape", "Backspace"]);
      if (pad) {
        const btn = (idx) => Boolean(pad.buttons[idx]?.pressed);
        const btnJust = (idx) => btn(idx) && !this.prevPadButtons[idx];
        const rawAxisX = pad.axes[0] ?? 0;
        const rawAxisY = pad.axes[1] ?? 0;
        const deadzone = 0.22;
        let padMoveX = 0;
        if (Math.abs(rawAxisX) > deadzone) {
          padMoveX = (Math.abs(rawAxisX) - deadzone) / (1 - deadzone) * Math.sign(rawAxisX);
        }
        if (btn(14)) padMoveX = -1;
        if (btn(15)) padMoveX = 1;
        const stickUp = rawAxisY < -0.55 || btn(12);
        const stickDown = rawAxisY > 0.55 || btn(13);
        const stickLeft = rawAxisX < -0.55 || btn(14);
        const stickRight = rawAxisX > 0.55 || btn(15);
        const anyPadActivity = Math.abs(padMoveX) > 0.1 || stickUp || stickDown || pad.buttons.some((b) => b.pressed);
        if (anyPadActivity) {
          this.inputMode = "gamepad";
        }
        if (Math.abs(padMoveX) > Math.abs(moveX)) {
          moveX = padMoveX;
        }
        if (Math.abs(rawAxisY) > deadzone) {
          moveY = (Math.abs(rawAxisY) - deadzone) / (1 - deadzone) * Math.sign(rawAxisY);
        }
        if (btn(12)) moveY = -1;
        if (btn(13)) moveY = 1;
        if (btn(0)) jumpHeld = true;
        if (btnJust(0)) jumpPressed = true;
        if (btnJust(2) || btnJust(5) || btnJust(7)) {
          lanternPressed = true;
        }
        if (btnJust(3) || btnJust(1) || btnJust(12)) {
          interactPressed = true;
        }
        if (btnJust(9)) {
          pausePressed = true;
        }
        if (stickUp && !this.prevStickUp) navUp = true;
        if (stickDown && !this.prevStickDown) navDown = true;
        if (stickLeft && !this.prevStickLeft) navLeft = true;
        if (stickRight && !this.prevStickRight) navRight = true;
        if (btnJust(0) || btnJust(2)) navConfirm = true;
        if (btnJust(1)) navBack = true;
        this.prevPadButtons = pad.buttons.map((b) => b.pressed);
        this.prevStickUp = stickUp;
        this.prevStickDown = stickDown;
        this.prevStickLeft = stickLeft;
        this.prevStickRight = stickRight;
      } else {
        this.prevPadButtons = [];
        this.prevStickUp = false;
        this.prevStickDown = false;
        this.prevStickLeft = false;
        this.prevStickRight = false;
      }
      this.prevKeysDown = new Set(this.keysDown);
      this.keysTapped.clear();
      return {
        moveX: Math.max(-1, Math.min(1, moveX)),
        moveY: Math.max(-1, Math.min(1, moveY)),
        jumpHeld,
        jumpPressed,
        lanternPressed,
        interactPressed,
        pausePressed,
        navUp,
        navDown,
        navLeft,
        navRight,
        navConfirm,
        navBack,
        inputMode: this.inputMode,
        gamepadConnected: this.gamepadConnected,
        gamepadName: this.gamepadName
      };
    }
  };
  var inputManager = new InputManager();

  // src/game/specialLevels.ts
  function enemy(id, kind, x, y, range, speed) {
    const flying = kind === "paper_crow" || kind === "paper_moth" || kind === "shadow_bat";
    const hp = kind === "folded_spider" || flying && kind !== "paper_moth" ? 2 : 1;
    return {
      id,
      kind,
      x,
      y,
      w: flying ? 46 : 40,
      h: flying ? 34 : 38,
      originX: x,
      originY: y,
      patrolRange: range,
      speed,
      dir: 1,
      stunTimer: 0,
      hp,
      maxHp: hp,
      purified: false,
      animPhase: x * 0.013
    };
  }
  function buildParagliderLevel() {
    const obstacles = [];
    const lanes = [150, 315, 485, 235, 405, 560, 285, 190, 440];
    const gapCenters = [225, 365, 475, 285, 405, 175, 345, 500];
    for (let i = 0; i < 34; i++) {
      const x = 820 + i * 330;
      const y = lanes[i % lanes.length];
      const phase = i * 0.71;
      if (i % 7 === 2 || i % 7 === 6) {
        const gapY = gapCenters[i % gapCenters.length];
        const amp = i < 10 ? 0 : 22 + i % 3 * 12;
        obstacles.push({ id: `flight_gate_top_${i}`, kind: "scissor_gate", x, y: -80, w: 58, h: gapY - 35, amplitude: amp, frequency: 1.05, phase });
        obstacles.push({ id: `flight_gate_bottom_${i}`, kind: "scissor_gate", x, y: gapY + 175, w: 58, h: 660 - gapY, amplitude: amp, frequency: 1.05, phase });
      } else if (i % 7 === 0 || i % 7 === 5) {
        obstacles.push({ id: `flight_flock_${i}`, kind: "bird_flock", x, y, w: 132, h: 66, amplitude: 65 + i % 3 * 13, frequency: 1.3 + i % 4 * 0.18, phase, driftX: 22 });
      } else if (i % 7 === 3) {
        obstacles.push({ id: `flight_balloon_${i}`, kind: "paper_balloon", x, y, w: 82, h: 120, amplitude: 76, frequency: 1.1, phase, driftX: 16 });
      } else if (i % 7 === 4) {
        obstacles.push({ id: `flight_branch_${i}`, kind: "branch", x, y: i % 2 ? 85 : 600, w: 180, h: 48, amplitude: 20, frequency: 0.8, phase });
      } else {
        obstacles.push({ id: `flight_cloud_${i}`, kind: "ink_cloud", x, y, w: 142, h: 94, amplitude: 30 + i % 4 * 12, frequency: 0.85 + i % 3 * 0.2, phase });
      }
    }
    const collectibles = Array.from({ length: 10 }, (_, i) => ({
      id: `flight_star_${i}`,
      kind: "star",
      x: 1120 + i * 1010,
      y: lanes[(i * 2 + 1) % lanes.length] - 38,
      collected: false,
      bobPhase: i * 0.63
    }));
    collectibles.push({ id: "flight_postcard", kind: "postcard", postcardId: "pc_flight", x: 6420, y: 105, collected: false, bobPhase: 0.8 });
    const props = [];
    for (let i = 0; i < 15; i++) {
      props.push({ kind: "hanging_cloud", x: 300 + i * 780, y: 120 + i % 3 * 115, scale: 0.8 + i % 3 * 0.15, layer: "far", stringLen: 170 });
      if (i % 3 === 0) props.push({ kind: "hanging_star", x: 640 + i * 780, y: 105, scale: 0.85, layer: "far", stringLen: 120 });
    }
    const platforms = [
      { id: "flight_valley_floor", x: -300, y: 715, w: 12700, h: 180, kind: "ground", colorTheme: "marsh", hasGrass: true }
    ];
    return {
      index: 3,
      worldIndex: 1,
      stageInWorld: 2,
      roman: "Мир II / Особый уровень",
      title: "Полёт над Бумажными Вершинами",
      subtitle: "Весь уровень на Оригами-Планере: лавируй между препятствиями",
      worldWidth: 12300,
      worldHeight: 880,
      spawnX: 110,
      spawnY: 330,
      skyTop: "#294758",
      skyBottom: "#91a995",
      ambientTint: "rgba(218, 234, 193, 0.11)",
      flight: true,
      flightObstacles: obstacles,
      sealsRequired: 0,
      introDialogueId: "ch2_flight_intro",
      platforms,
      windDrafts: [
        { id: "flight_lift_1", x: 2550, y: 170, w: 360, h: 460, strength: 500, active: true, bellowsPhase: 0 },
        { id: "flight_lift_2", x: 7040, y: 190, w: 350, h: 440, strength: 500, active: true, bellowsPhase: 1.4 },
        { id: "flight_lift_3", x: 10100, y: 180, w: 330, h: 450, strength: 500, active: true, bellowsPhase: 2.4 }
      ],
      hazards: [],
      enemies: [],
      collectibles,
      npcs: [],
      checkpoints: [],
      props
    };
  }
  function buildUnfinishedLevel() {
    const platforms = [
      { id: "sketch_ground_1", x: 0, y: 590, w: 590, h: 230, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "sketch_chalk_1", x: 660, y: 530, w: 140, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "sketch_ground_2", x: 875, y: 565, w: 500, h: 255, kind: "ground", colorTheme: "bark", hasGrass: true },
      { id: "sketch_mushroom_1", x: 1e3, y: 520, w: 84, h: 45, kind: "mushroom" },
      { id: "sketch_branch_1", x: 1130, y: 365, w: 205, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "sketch_fold_1", x: 1450, y: 510, w: 125, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "sketch_branch_2", x: 1645, y: 440, w: 155, h: 28, kind: "branch", colorTheme: "birch" },
      { id: "sketch_ground_3", x: 1875, y: 590, w: 510, h: 230, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "sketch_mushroom_2", x: 2220, y: 545, w: 84, h: 45, kind: "mushroom" },
      { id: "sketch_branch_3", x: 2070, y: 335, w: 205, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      { id: "sketch_chalk_2", x: 2455, y: 455, w: 125, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "sketch_moving_1", x: 2650, y: 500, w: 130, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 70, moveSpeed: 1.45, movePhase: 0, originX: 2700, originY: 500 },
      { id: "sketch_ground_4", x: 2950, y: 560, w: 465, h: 260, kind: "ground", colorTheme: "bark", hasGrass: true },
      { id: "sketch_fold_2", x: 3490, y: 500, w: 120, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "sketch_branch_4", x: 3670, y: 365, w: 205, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "sketch_ground_5", x: 3650, y: 575, w: 680, h: 245, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true }
    ];
    return {
      index: 5,
      worldIndex: 2,
      stageInWorld: 1,
      roman: "Мир III / Набросок",
      title: "Недорисованная Опушка",
      subtitle: "Мир ещё не раскрашен: найди Знаки среди карандашных контуров",
      worldWidth: 4330,
      worldHeight: 820,
      spawnX: 110,
      spawnY: 500,
      skyTop: "#d7d8cc",
      skyBottom: "#aab5ab",
      ambientTint: "rgba(242, 235, 213, 0.12)",
      unfinished: true,
      sealsRequired: 2,
      introDialogueId: "ch3_unfinished_intro",
      platforms,
      windDrafts: [{ id: "sketch_wind", x: 3190, y: 235, w: 95, h: 325, strength: 900, active: true, bellowsPhase: 0.4 }],
      hazards: [
        { id: "sketch_thorn_1", x: 1240, y: 542, w: 70, h: 23, kind: "bramble" },
        { id: "sketch_ink_1", x: 2385, y: 770, w: 565, h: 50, kind: "ink_puddle" },
        { id: "sketch_thorn_2", x: 3050, y: 537, w: 80, h: 23, kind: "bramble" }
      ],
      enemies: [
        enemy("sketch_e1", "ink_blot", 1010, 527, 85, 98),
        enemy("sketch_e2", "paper_moth", 1225, 290, 95, 110),
        enemy("sketch_e3", "folded_spider", 1985, 552, 95, 116),
        enemy("sketch_e4", "paper_crow", 2170, 255, 110, 122),
        enemy("sketch_e5", "paper_moth", 2540, 340, 120, 124),
        enemy("sketch_e6", "folded_spider", 3130, 522, 85, 124),
        enemy("sketch_e7", "paper_crow", 3760, 285, 105, 130),
        enemy("sketch_e8", "ink_blot", 3890, 537, 85, 126),
        enemy("sketch_e9", "paper_moth", 4030, 435, 105, 128)
      ],
      collectibles: [
        { id: "sketch_s1", kind: "star", x: 730, y: 470, collected: false, bobPhase: 0.2 },
        { id: "sketch_pc", kind: "postcard", postcardId: "pc_unfinished", x: 1235, y: 310, collected: false, bobPhase: 0.7 },
        { id: "sketch_seal_1", kind: "seal", x: 2180, y: 280, collected: false, bobPhase: 1.1 },
        { id: "sketch_s2", kind: "star", x: 1730, y: 385, collected: false, bobPhase: 1.6 },
        { id: "sketch_s3", kind: "star", x: 2520, y: 395, collected: false, bobPhase: 2.1 },
        { id: "sketch_s4", kind: "star", x: 3270, y: 310, collected: false, bobPhase: 2.6 },
        { id: "sketch_seal_2", kind: "seal", x: 3770, y: 310, collected: false, bobPhase: 3.1 },
        { id: "sketch_s5", kind: "star", x: 4070, y: 510, collected: false, bobPhase: 3.6 }
      ],
      npcs: [],
      checkpoints: [
        { id: "sketch_cp1", x: 1940, y: 590, activated: false, name: "Карандашный скворечник" },
        { id: "sketch_cp2", x: 3020, y: 560, activated: false, name: "Неокрашенный причал" }
      ],
      portal: { x: 4150, y: 457, w: 96, h: 118, label: "В Башню Шепчущего Бора" },
      props: [
        { kind: "pine_tree", x: 190, y: 590, scale: 1.15, layer: "mid" },
        { kind: "birch_tree", x: 510, y: 590, scale: 1.05, layer: "mid" },
        { kind: "lantern_post", x: 260, y: 590, scale: 0.95, layer: "play" },
        { kind: "signpost", x: 465, y: 590, scale: 0.9, layer: "play", text: "Черновик леса →" },
        { kind: "pine_tree", x: 1030, y: 565, scale: 1.2, layer: "mid" },
        { kind: "birch_tree", x: 2010, y: 590, scale: 1.15, layer: "mid" },
        { kind: "giant_mushroom", x: 3010, y: 560, scale: 0.9, layer: "mid" },
        { kind: "lantern_post", x: 2990, y: 560, scale: 0.95, layer: "play" },
        { kind: "signpost", x: 3380, y: 560, scale: 0.9, layer: "play", text: "Знак наверху ↑" },
        { kind: "birch_tree", x: 3950, y: 575, scale: 1.2, layer: "mid" },
        { kind: "hanging_cloud", x: 420, y: 125, scale: 0.9, layer: "far", stringLen: 130 },
        { kind: "hanging_cloud", x: 1250, y: 105, scale: 1.1, layer: "far", stringLen: 150 },
        { kind: "hanging_cloud", x: 2350, y: 145, scale: 0.85, layer: "far", stringLen: 145 },
        { kind: "hanging_cloud", x: 3370, y: 115, scale: 1, layer: "far", stringLen: 130 }
      ]
    };
  }

  // src/game/burningLevel.ts
  function runnerEnemy(id, kind, x, y, speed, patrolRange = 45) {
    const flying = kind === "paper_crow" || kind === "paper_moth" || kind === "shadow_bat";
    const hp = flying && kind !== "paper_moth" ? 2 : 1;
    return {
      id,
      kind,
      x,
      y,
      w: flying ? 46 : 40,
      h: flying ? 34 : 38,
      originX: x,
      originY: y,
      patrolRange,
      speed,
      dir: 1,
      stunTimer: 0,
      hp,
      maxHp: hp,
      purified: false,
      animPhase: x * 0.01
    };
  }
  function buildBurningParkourLevel() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    platforms.push({
      id: "burn_start",
      x: 0,
      y: 585,
      w: 210,
      h: 205,
      kind: "ground",
      colorTheme: "crimson",
      hasGrass: true,
      hasTape: true
    });
    props.push({ kind: "lantern_post", x: 46, y: 585, scale: 0.8, layer: "play" });
    for (let i = 0; i < 12; i++) {
      const x = 180 + i * 650;
      const baseY = 585 - i % 3 * 26;
      platforms.push({
        id: `burn_ground_${i}`,
        x,
        y: baseY,
        w: 450,
        h: 205,
        kind: "ground",
        colorTheme: i % 3 === 0 ? "crimson" : "bark",
        hasGrass: i % 2 === 0,
        hasTape: i % 3 === 1,
        hasBrads: i % 3 === 2
      });
      platforms.push({
        id: `burn_mushroom_${i}`,
        x: x + 170,
        y: baseY - 46,
        w: 84,
        h: 46,
        kind: "mushroom"
      });
      platforms.push({
        id: `burn_upper_${i}`,
        x: x + 190,
        y: baseY - 175,
        w: 190,
        h: 27,
        kind: "branch",
        colorTheme: "birch",
        hasTape: true,
        hasBrads: i % 2 === 0
      });
      if (i > 0 && i % 3 !== 0) {
        platforms.push({
          id: `burn_chalk_${i}`,
          x: x - 118,
          y: baseY - 78,
          w: 96,
          h: 24,
          kind: "chalk",
          colorTheme: "birch"
        });
      } else if (i > 0) {
        platforms.push({
          id: `burn_fold_${i}`,
          x: x - 126,
          y: baseY - 40,
          w: 105,
          h: 25,
          kind: "folding",
          colorTheme: "birch",
          foldState: "solid",
          foldTimer: 0,
          foldAngle: 0,
          hasTape: true
        });
      }
      hazards.push({
        id: `burn_gap_${i}`,
        x: x + 450,
        y: 730,
        w: 200,
        h: 65,
        kind: "ink_puddle"
      });
      if (i % 3 === 2) {
        hazards.push({
          id: `burn_thorn_${i}`,
          x: x + 300,
          y: baseY - 23,
          w: 60,
          h: 23,
          kind: "bramble"
        });
      }
      if (i > 0) {
        enemies.push(runnerEnemy(
          `burn_e_ground_${i}`,
          i % 3 === 0 ? "ink_blot" : "folded_spider",
          x + 110,
          baseY - 38,
          88 + i * 6,
          40
        ));
      }
      if (i % 2 === 1) {
        enemies.push(runnerEnemy(
          `burn_e_air_${i}`,
          i % 4 === 1 ? "paper_crow" : "shadow_bat",
          x + 210,
          baseY - 250,
          116 + i * 4,
          60
        ));
      }
      if (i % 2 === 0) {
        collectibles.push({
          id: `burn_star_${i}`,
          kind: "star",
          x: x + 285,
          y: baseY - 210,
          collected: false,
          bobPhase: i * 0.6
        });
      }
      if (i === 5) {
        collectibles.push({
          id: "burn_postcard",
          kind: "postcard",
          postcardId: "pc_burning",
          x: x + 262,
          y: baseY - 212,
          collected: false,
          bobPhase: 1.1
        });
      }
      props.push({
        kind: i % 2 === 0 ? "pine_tree" : "birch_tree",
        x: x + 42,
        y: baseY,
        scale: 0.8,
        layer: "mid"
      });
      props.push({
        kind: "lantern_post",
        x: x + 420,
        y: baseY,
        scale: 0.8,
        layer: "play"
      });
    }
    const finishX = 180 + 12 * 650;
    platforms.push({
      id: "burn_finish",
      x: finishX,
      y: 570,
      w: 720,
      h: 250,
      kind: "stage",
      colorTheme: "birch",
      hasTape: true,
      hasBrads: true
    });
    collectibles.push({ id: "burn_star_final", kind: "star", x: finishX + 340, y: 430, collected: false, bobPhase: 3.4 });
    props.push({ kind: "lantern_post", x: finishX + 120, y: 570, scale: 1, layer: "play" });
    return {
      index: 8,
      worldIndex: 3,
      stageInWorld: 2,
      roman: "Мир IV / Погоня",
      title: "Горящий Картон",
      subtitle: "Сцена горит! Беги к выходу, пока огонь не догнал Настю",
      worldWidth: finishX + 760,
      worldHeight: 960,
      spawnX: 70,
      spawnY: 520,
      skyTop: "#2c1210",
      skyBottom: "#9b3d22",
      ambientTint: "rgba(255, 132, 64, 0.14)",
      burning: true,
      timeLimit: 75,
      sealsRequired: 0,
      introDialogueId: "ch4_burning_intro",
      platforms,
      windDrafts: [],
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [],
      portal: {
        x: finishX + 520,
        y: 450,
        w: 100,
        h: 118,
        label: "Спастись из пожара",
        finalDialogueId: "ch4_burning_escape"
      },
      props
    };
  }

  // src/game/extraLevels.ts
  function makeEnemy(id, kind, x, y, patrolRange, speed) {
    const flying = kind === "paper_crow" || kind === "paper_moth" || kind === "shadow_bat";
    const armored = kind === "folded_spider" || kind === "shadow_bat" || kind === "paper_crow" || kind === "mud_blob";
    const hp = armored ? 2 : 1;
    return {
      id,
      kind,
      x,
      y,
      w: flying ? 46 : 40,
      h: flying ? 34 : 38,
      originX: x,
      originY: y,
      patrolRange,
      speed,
      dir: 1,
      stunTimer: 0,
      hp,
      maxHp: hp,
      purified: false,
      animPhase: x * 0.013
    };
  }
  function rock(id, x, topY, bottomY, interval, delay) {
    return { id, x, y: topY, topY, bottomY, vy: 0, state: "hanging", timer: delay, interval };
  }
  function spikes(id, x, y, w, period, phase = 0) {
    return { id, x, y, w, h: 24, kind: "spikes", period, phase, active: true };
  }
  var CEILING_Y = 150;
  var CEILING_BOTTOM = 212;
  function ceiling(platforms, id, x, w) {
    platforms.push({ id, x, y: CEILING_Y, w, h: CEILING_BOTTOM - CEILING_Y, kind: "ground", colorTheme: "bark", hasBrads: true });
  }
  function spiderArena(arenaX, platforms, props, falling) {
    const arenaWidth = 1560;
    const floorY = 600;
    platforms.push({
      id: "cave_arena_floor",
      x: arenaX,
      y: floorY,
      w: arenaWidth + 40,
      h: 260,
      kind: "stage",
      colorTheme: "bark",
      hasTape: true,
      hasBrads: true
    });
    const ledges = [[220, 475, 200], [520, 400, 200], [850, 475, 200], [1150, 400, 200]];
    for (const [offset, y, width] of ledges) {
      platforms.push({ id: `cave_arena_ledge_${offset}`, x: arenaX + offset, y, w: width, h: 28, kind: "stage", colorTheme: "birch", hasTape: true, hasBrads: true });
    }
    platforms.push({ id: "cave_arena_shroom_1", x: arenaX + 120, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
    platforms.push({ id: "cave_arena_shroom_2", x: arenaX + 1290, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
    platforms.push({ id: "cave_arena_chalk", x: arenaX + 690, y: 325, w: 150, h: 26, kind: "chalk", colorTheme: "birch" });
    falling.push(rock("cave_arena_rock_1", arenaX + 330, 205, floorY, 3.4, 0.8));
    falling.push(rock("cave_arena_rock_2", arenaX + 780, 205, floorY, 3, 2.1));
    falling.push(rock("cave_arena_rock_3", arenaX + 1230, 205, floorY, 3.6, 1.3));
    for (let i = 0; i < 9; i++) {
      props.push({ kind: "stalactite", x: arenaX + 90 + i * 180, y: CEILING_BOTTOM, scale: 0.9 + i % 3 * 0.2, layer: "mid" });
      if (i % 2 === 0) props.push({ kind: "glow_shroom", x: arenaX + 150 + i * 170, y: floorY, scale: 1, layer: "play" });
    }
    return { arenaWidth, floorY, bossArena: { x: arenaX, width: arenaWidth, groundY: floorY }, portalX: arenaX + arenaWidth - 165 };
  }
  function buildDungeonLevel() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const falling = [];
    const F = 600;
    platforms.push({ id: "cave_start", x: 0, y: F, w: 700, h: 260, kind: "ground", colorTheme: "bark", hasBrads: true });
    ceiling(platforms, "cave_ceil_a", -40, 760);
    hazards.push(spikes("cave_spikes_a", 400, F - 24, 110, 1.7, 0));
    falling.push(rock("cave_rock_a", 610, CEILING_BOTTOM, F, 2.7, 0.8));
    props.push({ kind: "glow_shroom", x: 70, y: F, scale: 1.1, layer: "play" });
    props.push({ kind: "lantern_post", x: 150, y: F, scale: 0.85, layer: "play" });
    props.push({ kind: "glow_shroom", x: 300, y: F, scale: 0.9, layer: "play" });
    props.push({ kind: "signpost", x: 250, y: F, scale: 0.9, layer: "play", text: "Ловушки!" });
    const stones = [[735, 590], [860, 570], [985, 585], [1110, 565]];
    stones.forEach(([x, y], i) => {
      platforms.push({ id: `cave_stone_${i}`, x, y, w: 72, h: 24, kind: "branch", colorTheme: "birch", hasBrads: true });
    });
    hazards.push({ id: "cave_pit_stones", x: 700, y: 795, w: 550, h: 65, kind: "ink_puddle" });
    ceiling(platforms, "cave_ceil_b", 700, 600);
    falling.push(rock("cave_rock_b", 1021, CEILING_BOTTOM, 585, 3.1, 1.2));
    collectibles.push({ id: "cave_star_1", kind: "star", x: 771, y: 535, collected: false, bobPhase: 0.3 });
    collectibles.push({ id: "cave_star_2", kind: "star", x: 1146, y: 510, collected: false, bobPhase: 1.3 });
    platforms.push({ id: "cave_floor_c", x: 1250, y: F, w: 250, h: 260, kind: "ground", colorTheme: "bark", hasTape: true });
    platforms.push({ id: "cave_shroom_c", x: 1265, y: F - 46, w: 84, h: 46, kind: "mushroom" });
    platforms.push({ id: "cave_post_ledge", x: 1330, y: 400, w: 170, h: 26, kind: "branch", colorTheme: "birch", hasTape: true });
    platforms.push({ id: "cave_seal_ledge", x: 1560, y: 450, w: 260, h: 26, kind: "branch", colorTheme: "birch", hasBrads: true });
    for (let i = 0; i < 3; i++) {
      platforms.push({ id: `cave_crumble_${i}`, x: 1530 + i * 130, y: F, w: 92, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    }
    hazards.push({ id: "cave_pit_crumble", x: 1500, y: 795, w: 400, h: 65, kind: "ink_puddle" });
    hazards.push(spikes("cave_spikes_c", 1400, F - 24, 90, 1.9, 0.9));
    ceiling(platforms, "cave_ceil_c", 1220, 720);
    collectibles.push({ id: "cave_postcard", kind: "postcard", postcardId: "pc_dungeon", x: 1435, y: 352, collected: false, bobPhase: 0.4 });
    collectibles.push({ id: "cave_seal_1", kind: "seal", x: 1700, y: 402, collected: false, bobPhase: 1.1 });
    collectibles.push({ id: "cave_star_3", kind: "star", x: 1850, y: 545, collected: false, bobPhase: 2 });
    enemies.push(makeEnemy("cave_e_bat_c", "shadow_bat", 1680, 330, 80, 118));
    props.push({ kind: "glow_shroom", x: 1290, y: 400, scale: 0.7, layer: "play" });
    props.push({ kind: "glow_shroom", x: 1760, y: 450, scale: 0.7, layer: "play" });
    props.push({ kind: "glow_shroom", x: 1470, y: F, scale: 0.9, layer: "play" });
    platforms.push({ id: "cave_floor_d", x: 1900, y: F, w: 250, h: 260, kind: "ground", colorTheme: "bark", hasBrads: true });
    platforms.push({ id: "cave_raft_1", x: 2230, y: 590, w: 112, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 55, moveSpeed: 1.5, movePhase: 0, originX: 2230, originY: 590, hasTape: true });
    platforms.push({ id: "cave_raft_2", x: 2500, y: 572, w: 112, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 60, moveSpeed: 1.75, movePhase: 1.4, originX: 2500, originY: 572, hasTape: true });
    platforms.push({ id: "cave_seal_ledge_2", x: 2330, y: 478, w: 190, h: 26, kind: "branch", colorTheme: "birch", hasTape: true });
    hazards.push({ id: "cave_pit_rafts", x: 2150, y: 795, w: 650, h: 65, kind: "ink_puddle" });
    hazards.push(spikes("cave_spikes_d", 1960, F - 24, 100, 1.6, 0.4));
    ceiling(platforms, "cave_ceil_d", 1900, 940);
    collectibles.push({ id: "cave_seal_2", kind: "seal", x: 2425, y: 430, collected: false, bobPhase: 0.7 });
    collectibles.push({ id: "cave_star_4", kind: "star", x: 2556, y: 505, collected: false, bobPhase: 2.7 });
    props.push({ kind: "glow_shroom", x: 1930, y: F, scale: 0.9, layer: "play" });
    props.push({ kind: "signpost", x: 2090, y: F, scale: 0.9, layer: "play", text: "Дальше — валун!" });
    const chaseStart = 2800;
    const run = (id, x, w) => {
      platforms.push({ id, x, y: F, w, h: 260, kind: "ground", colorTheme: "bark", hasTape: true, hasBrads: true });
    };
    run("cave_run_0", chaseStart, 550);
    hazards.push({ id: "cave_run_thorn_0", x: 3050, y: F - 23, w: 60, h: 23, kind: "bramble" });
    hazards.push({ id: "cave_run_pit_0", x: 3350, y: 795, w: 100, h: 65, kind: "ink_puddle" });
    run("cave_run_1", 3450, 550);
    enemies.push(makeEnemy("cave_run_e_1", "ink_blot", 3700, F - 38, 36, 96));
    hazards.push({ id: "cave_run_thorn_1", x: 3850, y: F - 23, w: 60, h: 23, kind: "bramble" });
    hazards.push({ id: "cave_run_pit_1", x: 4e3, y: 795, w: 100, h: 65, kind: "ink_puddle" });
    falling.push(rock("cave_run_rock_1", 3620, 240, F, 3.6, 1));
    run("cave_run_2", 4100, 550);
    hazards.push(spikes("cave_run_spikes_2", 4300, F - 24, 100, 1.5, 0));
    platforms.push({ id: "cave_run_fold_2", x: 4665, y: F, w: 110, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    hazards.push({ id: "cave_run_pit_2", x: 4650, y: 795, w: 140, h: 65, kind: "ink_puddle" });
    run("cave_run_3", 4790, 550);
    enemies.push(makeEnemy("cave_run_e_3", "folded_spider", 5e3, F - 38, 34, 104));
    hazards.push({ id: "cave_run_thorn_3", x: 5180, y: F - 23, w: 60, h: 23, kind: "bramble" });
    hazards.push({ id: "cave_run_pit_3", x: 5340, y: 795, w: 100, h: 65, kind: "ink_puddle" });
    run("cave_run_4", 5440, 550);
    hazards.push({ id: "cave_run_thorn_4", x: 5620, y: F - 23, w: 60, h: 23, kind: "bramble" });
    falling.push(rock("cave_run_rock_4", 5760, 240, F, 3.3, 0.5));
    hazards.push({ id: "cave_run_pit_4", x: 5990, y: 795, w: 110, h: 65, kind: "ink_puddle" });
    run("cave_run_5", 6100, 480);
    hazards.push(spikes("cave_run_spikes_5", 6250, F - 24, 100, 1.5, 0.6));
    collectibles.push({ id: "cave_star_5", kind: "star", x: 6440, y: 520, collected: false, bobPhase: 3.3 });
    hazards.push({ id: "cave_pit_boulder", x: 6580, y: 795, w: 220, h: 65, kind: "ink_puddle" });
    for (let i = 0; i < 8; i++) {
      props.push({ kind: "stalactite", x: 2950 + i * 470, y: 250, scale: 1 + i % 3 * 0.25, layer: "mid" });
      if (i % 2 === 0) props.push({ kind: "glow_shroom", x: 2880 + i * 470, y: F, scale: 1, layer: "play" });
    }
    props.push({ kind: "lantern_post", x: 2820, y: F, scale: 0.9, layer: "play" });
    const arena = spiderArena(6800, platforms, props, falling);
    return {
      index: 9,
      worldIndex: 3,
      stageInWorld: 2,
      roman: "Мир IV / Пещера",
      title: "Пещера под Колодцем",
      subtitle: "Ловушки и прыжки, затем — бегство от валуна",
      worldWidth: arena.bossArena.x + arena.arenaWidth + 40,
      worldHeight: 860,
      spawnX: 70,
      spawnY: 530,
      skyTop: "#06070a",
      skyBottom: "#141a1c",
      ambientTint: "rgba(20, 30, 34, 0.2)",
      night: true,
      dungeon: true,
      falling,
      boulder: { startX: chaseStart + 120, endX: 6650, floorY: F },
      sealsRequired: 2,
      introDialogueId: "ch3_dungeon_intro",
      platforms,
      windDrafts: [],
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "cave_cp1", x: 1275, y: F, activated: false, name: "Грибная площадка" },
        { id: "cave_cp2", x: 1925, y: F, activated: false, name: "Край ловушек" }
      ],
      portal: { x: arena.portalX, y: 482, w: 96, h: 118, label: "В Закулисье Театра" },
      props,
      hasBoss: true,
      bossKind: "spider",
      bossArena: arena.bossArena,
      bossIntroDialogueId: "boss_spider_intro",
      bossVictoryDialogueId: "boss_spider_win"
    };
  }
  function buildYagaForestLevel() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const mud = (id, x, w) => hazards.push({ id, x, y: 700, w, h: 150, kind: "mud" });
    const floor = (id, x, y, w) => {
      platforms.push({ id, x, y, w, h: 860 - y, kind: "ground", colorTheme: "bark", hasBrads: true, hasTape: true });
    };
    const shroom = (id, x, floorY) => {
      platforms.push({ id, x, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
    };
    const ledge = (id, x, y, w) => {
      platforms.push({ id, x, y, w, h: 26, kind: "branch", colorTheme: "bark", hasTape: true });
    };
    floor("yaga_floor_0", 0, 590, 520);
    shroom("yaga_shroom_0", 210, 590);
    ledge("yaga_ledge_0", 280, 395, 190);
    enemies.push(makeEnemy("yaga_e_0", "mud_blob", 410, 552, 40, 86));
    collectibles.push({ id: "yaga_postcard", kind: "postcard", postcardId: "pc_yaga", x: 375, y: 345, collected: false, bobPhase: 0.6 });
    mud("yaga_mud_0", 520, 260);
    const stumps = [[800, 585], [905, 562], [1010, 580], [1115, 560]];
    stumps.forEach(([x, y], i) => platforms.push({ id: `yaga_stump_${i}`, x, y, w: 76, h: 130, kind: "ground", colorTheme: "bark", hasBrads: true }));
    mud("yaga_mud_1", 780, 500);
    enemies.push(makeEnemy("yaga_e_bat_1", "shadow_bat", 960, 380, 90, 126));
    collectibles.push({ id: "yaga_star_1", kind: "star", x: 943, y: 505, collected: false, bobPhase: 0.4 });
    floor("yaga_floor_2", 1280, 600, 380);
    shroom("yaga_shroom_2", 1300, 600);
    ledge("yaga_ledge_2", 1385, 408, 200);
    hazards.push({ id: "yaga_thorn_2a", x: 1440, y: 577, w: 58, h: 23, kind: "bramble" });
    hazards.push({ id: "yaga_thorn_2b", x: 1560, y: 577, w: 58, h: 23, kind: "bramble" });
    enemies.push(makeEnemy("yaga_e_2", "mud_blob", 1620, 562, 30, 94));
    collectibles.push({ id: "yaga_seal_1", kind: "seal", x: 1485, y: 360, collected: false, bobPhase: 1.1 });
    mud("yaga_mud_2", 1660, 240);
    floor("yaga_floor_3", 1900, 575, 140);
    ledge("yaga_branch_3a", 2085, 505, 100);
    ledge("yaga_branch_3b", 2225, 455, 100);
    mud("yaga_mud_3", 2040, 500);
    collectibles.push({ id: "yaga_star_3", kind: "star", x: 2275, y: 400, collected: false, bobPhase: 1.9 });
    enemies.push(makeEnemy("yaga_e_crow_3", "paper_crow", 2180, 320, 80, 132));
    floor("yaga_floor_4", 2540, 595, 380);
    shroom("yaga_shroom_4", 2560, 595);
    ledge("yaga_ledge_4", 2645, 402, 200);
    enemies.push(makeEnemy("yaga_e_4a", "mud_blob", 2700, 557, 36, 98));
    enemies.push(makeEnemy("yaga_e_4b", "folded_spider", 2830, 557, 34, 108));
    enemies.push(makeEnemy("yaga_e_bat_4", "shadow_bat", 2760, 300, 90, 130));
    collectibles.push({ id: "yaga_seal_2", kind: "seal", x: 2745, y: 354, collected: false, bobPhase: 2.3 });
    collectibles.push({ id: "yaga_star_4", kind: "star", x: 2880, y: 520, collected: false, bobPhase: 2.9 });
    mud("yaga_mud_4", 2920, 260);
    floor("yaga_floor_5", 3180, 560, 130);
    platforms.push({ id: "yaga_plank_5a", x: 3345, y: 548, w: 96, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    platforms.push({ id: "yaga_plank_5b", x: 3480, y: 536, w: 96, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    platforms.push({ id: "yaga_chalk_5", x: 3605, y: 540, w: 120, h: 24, kind: "chalk", colorTheme: "birch" });
    mud("yaga_mud_5", 3310, 510);
    collectibles.push({ id: "yaga_star_5", kind: "star", x: 3530, y: 478, collected: false, bobPhase: 3.4 });
    enemies.push(makeEnemy("yaga_e_bat_5", "shadow_bat", 3500, 350, 100, 134));
    floor("yaga_floor_6", 3820, 605, 380);
    shroom("yaga_shroom_6", 3835, 605);
    ledge("yaga_ledge_6", 3920, 412, 200);
    hazards.push({ id: "yaga_mud_patch_6", x: 4e3, y: 579, w: 96, h: 62, kind: "mud" });
    enemies.push(makeEnemy("yaga_e_crow_6", "paper_crow", 4080, 300, 80, 136));
    collectibles.push({ id: "yaga_seal_3", kind: "seal", x: 4020, y: 364, collected: false, bobPhase: 3.8 });
    mud("yaga_mud_6", 4200, 240);
    floor("yaga_floor_7", 4440, 585, 1420);
    hazards.push({ id: "yaga_thorn_7", x: 4600, y: 562, w: 60, h: 23, kind: "bramble" });
    enemies.push(makeEnemy("yaga_e_7", "mud_blob", 4800, 547, 40, 104));
    enemies.push(makeEnemy("yaga_e_bat_7", "shadow_bat", 4900, 360, 80, 128));
    const wellX = 5500;
    const wellWidth = 660;
    const wellTop = 150;
    const wellBottom = 1520;
    const doorX = wellX + wellWidth + 170;
    const obstacles = [];
    const rows = [
      { kind: "left", y: 330 },
      { kind: "cloud", y: 462, drift: 118 },
      { kind: "right", y: 594 },
      { kind: "left", y: 726 },
      { kind: "cloud", y: 858, drift: 128 },
      { kind: "right", y: 990 },
      { kind: "left", y: 1122 },
      { kind: "cloud", y: 1254, drift: 112 },
      { kind: "right", y: 1386 }
    ];
    rows.forEach((row, i) => {
      if (row.kind === "left") {
        obstacles.push({ id: `well_ledge_l_${i}`, kind: "branch", x: wellX + 8, y: row.y, w: 190, h: 40, amplitude: 0, frequency: 0, phase: 0 });
      } else if (row.kind === "right") {
        obstacles.push({ id: `well_ledge_r_${i}`, kind: "branch", x: wellX + wellWidth - 198, y: row.y, w: 190, h: 40, amplitude: 0, frequency: 0, phase: 0 });
      } else {
        obstacles.push({ id: `well_cloud_${i}`, kind: "ink_cloud", x: wellX + wellWidth / 2 - 65, y: row.y, w: 130, h: 74, amplitude: 8, frequency: 1.15, phase: i, driftX: row.drift ?? 120 });
      }
    });
    platforms.push({ id: "well_wall_left", x: wellX - 150, y: wellTop - 60, w: 150, h: wellBottom - wellTop + 60, kind: "ground", colorTheme: "bark", hasBrads: true });
    platforms.push({ id: "well_wall_right", x: wellX + wellWidth, y: wellTop - 60, w: 150, h: wellBottom - wellTop - 120, kind: "ground", colorTheme: "bark", hasBrads: true });
    platforms.push({ id: "well_chamber_floor", x: wellX - 150, y: wellBottom, w: wellWidth + 500, h: 260, kind: "ground", colorTheme: "bark", hasTape: true, hasBrads: true });
    props.push({ kind: "well", x: 5330, y: 585, scale: 1, layer: "play" });
    props.push({ kind: "glow_shroom", x: wellX + 60, y: wellBottom, scale: 1, layer: "play" });
    props.push({ kind: "glow_shroom", x: wellX + wellWidth - 40, y: wellBottom, scale: 1, layer: "play" });
    props.push({ kind: "glow_shroom", x: doorX - 150, y: wellBottom, scale: 0.9, layer: "play" });
    props.push({ kind: "wooden_door", x: doorX, y: wellBottom, scale: 1, layer: "play" });
    collectibles.push({ id: "yaga_well_star", kind: "star", x: doorX - 80, y: wellBottom - 46, collected: false, bobPhase: 0.2 });
    for (let i = 0; i < 8; i++) {
      props.push({ kind: "crooked_tree", x: 60 + i * 640, y: 590, scale: i % 2 ? 1.2 : 0.95, layer: "mid" });
      props.push({ kind: "storm_cloud", x: 240 + i * 640, y: 105 + i % 3 * 34, scale: 0.9 + i % 3 * 0.2, layer: "far" });
      if (i % 2 === 0) props.push({ kind: "lantern_post", x: 400 + i * 640, y: 590, scale: 0.8, layer: "play" });
    }
    props.push({ kind: "chicken_hut", x: 1400, y: 505, scale: 1.2, layer: "far" });
    props.push({ kind: "chicken_hut", x: 2300, y: 505, scale: 1.4, layer: "far" });
    return {
      index: 8,
      worldIndex: 3,
      stageInWorld: 1,
      roman: "Мир IV / Сказка",
      title: "Лес Бабы Яги",
      subtitle: "Мёртвые кривые деревья, грязь вместо ям, а в конце — старый колодец",
      worldWidth: doorX + 260,
      worldHeight: wellBottom + 260,
      spawnX: 70,
      spawnY: 520,
      skyTop: "#0b0d10",
      skyBottom: "#2a2f2b",
      ambientTint: "rgba(34, 44, 38, 0.22)",
      fog: true,
      sealsRequired: 3,
      introDialogueId: "ch4_yaga_intro",
      platforms,
      windDrafts: [],
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "yaga_cp1", x: 1930, y: 575, activated: false, name: "Кривая сосна" },
        { id: "yaga_cp2", x: 4470, y: 585, activated: false, name: "Кочка у колодца" }
      ],
      well: { x: wellX, width: wellWidth, topY: wellTop, bottomY: wellBottom, triggerX: 5290, doorX, obstacles },
      portal: { x: doorX + 70, y: wellBottom - 118, w: 96, h: 118, label: "В пещеру под колодцем" },
      props
    };
  }

  // src/game/levels.ts
  function makeEnemy2(id, kind, x, y, patrolRange, speed) {
    const flying = kind === "paper_crow" || kind === "paper_moth" || kind === "shadow_bat";
    const armored = kind === "folded_spider" || kind === "shadow_bat" || kind === "paper_crow";
    const hp = armored ? 2 : 1;
    return {
      id,
      kind,
      x,
      y,
      w: flying ? 46 : 40,
      h: flying ? 34 : 38,
      originX: x,
      originY: y,
      patrolRange,
      speed,
      dir: 1,
      stunTimer: 0,
      hp,
      maxHp: hp,
      purified: false,
      animPhase: (x * 0.013 + y * 7e-3) % (Math.PI * 2)
    };
  }
  function prop(kind, x, y, scale, layer, text, tint) {
    return { kind, x, y, scale, layer, text, tint };
  }
  function addSkyHangingProps(props, worldWidth, startY = 105) {
    const count = Math.max(4, Math.floor(worldWidth / 430));
    for (let i = 0; i < count; i++) {
      props.push({
        kind: i % 3 === 0 ? "hanging_moon" : i % 2 === 0 ? "hanging_star" : "hanging_cloud",
        x: 280 + i * 420,
        y: startY + i % 3 * 26,
        scale: 0.78 + i % 3 * 0.14,
        layer: "far",
        stringLen: 110 + i % 3 * 22
      });
    }
  }
  function makeArena(index, worldIndex, theme, arenaX, floorY, isNight, platforms, windDrafts, props, bossKind) {
    const isFinal = worldIndex === 3;
    const arenaWidth = isFinal ? 1860 : 1540;
    const bossArena = { x: arenaX, width: arenaWidth, groundY: floorY };
    platforms.push({
      id: `l${index}_arena_floor`,
      x: arenaX,
      y: floorY,
      w: arenaWidth + 40,
      h: 220,
      kind: "stage",
      colorTheme: theme,
      hasTape: true,
      hasBrads: true
    });
    const ledges = isFinal ? [
      [220, floorY - 125, 190, "stage"],
      [520, floorY - 210, 195, "stage"],
      [835, floorY - 140, 210, "stage"],
      [1140, floorY - 210, 195, "stage"],
      [1425, floorY - 125, 190, "stage"],
      [640, floorY - 325, 165, "chalk"],
      [1045, floorY - 325, 165, "chalk"]
    ] : [
      [205, floorY - 125, 200, "stage"],
      [490, floorY - 210, 205, "stage"],
      [790, floorY - 130, 210, "stage"],
      [1065, floorY - 210, 205, "stage"]
    ];
    for (const [offset, y, width, kind] of ledges) {
      platforms.push({
        id: `l${index}_arena_ledge_${offset}_${y}`,
        x: arenaX + offset,
        y,
        w: width,
        h: 28,
        kind,
        colorTheme: "birch",
        hasTape: kind !== "chalk",
        hasBrads: kind !== "chalk"
      });
    }
    platforms.push({
      id: `l${index}_arena_bounce_1`,
      x: arenaX + 130,
      y: floorY - 45,
      w: 85,
      h: 45,
      kind: "mushroom"
    });
    platforms.push({
      id: `l${index}_arena_bounce_2`,
      x: arenaX + (isFinal ? 1315 : 1040),
      y: floorY - 45,
      w: 85,
      h: 45,
      kind: "mushroom"
    });
    if (worldIndex >= 1 && !isFinal) {
      platforms.push({
        id: `l${index}_arena_chalk`,
        x: arenaX + 640,
        y: floorY - 295,
        w: 155,
        h: 26,
        kind: "chalk",
        colorTheme: "birch"
      });
    }
    if (worldIndex >= 2) {
      windDrafts.push({
        id: `l${index}_arena_wind_1`,
        x: arenaX + 410,
        y: floorY - 350,
        w: 96,
        h: 350,
        strength: 920,
        active: true,
        bellowsPhase: 0
      });
      windDrafts.push({
        id: `l${index}_arena_wind_2`,
        x: arenaX + (isFinal ? 1365 : 1190),
        y: floorY - 350,
        w: 96,
        h: 350,
        strength: 920,
        active: true,
        bellowsPhase: 2
      });
    }
    props.push(prop("lantern_post", arenaX + 95, floorY, 1, "play"));
    if (isNight || isFinal) {
      props.push(prop("lantern_post", arenaX + arenaWidth - 260, floorY, 1, "play"));
    }
    if (bossKind === "matryona") {
      props.push(prop("grandma_frame", arenaX + 930, floorY - 105, 1.25, "mid"));
      props.push(prop("theater_gear", arenaX + 290, 175, 1.15, "far"));
      props.push(prop("theater_gear", arenaX + 1460, 175, 1.3, "far"));
    }
    return { arenaX, arenaWidth, portalX: arenaX + arenaWidth - 165, bossArena };
  }
  function buildLevel1() {
    const platforms = [
      // Zone A: Starting Glade & Fyodor
      { id: "l0_g1", x: 0, y: 590, w: 640, h: 230, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "l0_ch_intro", x: 705, y: 550, w: 140, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "l0_g2", x: 910, y: 565, w: 500, h: 255, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "l0_m1", x: 990, y: 520, w: 84, h: 45, kind: "mushroom" },
      { id: "l0_b1", x: 1090, y: 365, w: 215, h: 28, kind: "branch", colorTheme: "birch", hasTape: true, hasBrads: true },
      // Zone B: Mushroom Ravine & Split Upper Canopy
      { id: "l0_g3", x: 1495, y: 635, w: 690, h: 185, kind: "ground", colorTheme: "bark", hasGrass: true, hasBrads: true },
      { id: "l0_m2", x: 1620, y: 590, w: 84, h: 45, kind: "mushroom" },
      { id: "l0_b2", x: 1710, y: 425, w: 195, h: 28, kind: "branch", colorTheme: "moss", hasTape: true },
      { id: "l0_b3", x: 1965, y: 315, w: 225, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Zone C: Triple Chalk Bridge over the Deep Ink Ditch
      { id: "l0_ch1", x: 2255, y: 555, w: 120, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "l0_ch2", x: 2450, y: 495, w: 115, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "l0_ch3", x: 2640, y: 440, w: 120, h: 26, kind: "chalk", colorTheme: "birch" },
      // Mid-level Clearing & Checkpoint
      { id: "l0_g4", x: 2835, y: 525, w: 610, h: 295, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "l0_m3", x: 3255, y: 480, w: 84, h: 45, kind: "mushroom" },
      // Zone D: Winding Ascent & Left Backtrack Balcony for Seal #2
      { id: "l0_b4", x: 3390, y: 365, w: 185, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l0_ch4", x: 3170, y: 280, w: 135, h: 26, kind: "chalk", colorTheme: "birch" },
      { id: "l0_b5_secret", x: 2890, y: 235, w: 210, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Descending Gauntlet to Exit Arch
      { id: "l0_b6", x: 3640, y: 455, w: 175, h: 28, kind: "branch", colorTheme: "moss", hasTape: true },
      { id: "l0_g5", x: 3890, y: 560, w: 710, h: 260, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true }
    ];
    const hazards = [
      { id: "l0_h1", x: 1265, y: 542, w: 68, h: 23, kind: "bramble" },
      { id: "l0_h2", x: 1785, y: 612, w: 86, h: 23, kind: "bramble" },
      { id: "l0_h3", x: 2020, y: 612, w: 72, h: 23, kind: "bramble" },
      { id: "l0_h4", x: 3045, y: 502, w: 70, h: 23, kind: "bramble" },
      { id: "l0_h5", x: 4075, y: 537, w: 80, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l0_e1", "ink_blot", 1150, 527, 90, 90),
      makeEnemy2("l0_e2", "paper_moth", 1200, 290, 95, 96),
      makeEnemy2("l0_e3", "ink_blot", 1690, 597, 85, 95),
      makeEnemy2("l0_e4", "folded_spider", 1930, 597, 105, 102),
      makeEnemy2("l0_e5", "paper_moth", 2075, 240, 105, 104),
      makeEnemy2("l0_e6", "paper_moth", 2480, 395, 110, 106),
      makeEnemy2("l0_e7", "ink_blot", 2960, 487, 95, 100),
      makeEnemy2("l0_e8", "folded_spider", 3220, 487, 95, 108),
      makeEnemy2("l0_e9", "paper_moth", 3020, 175, 105, 110),
      makeEnemy2("l0_e10", "folded_spider", 4010, 522, 110, 112),
      makeEnemy2("l0_e11", "ink_blot", 4240, 522, 95, 114)
    ];
    const collectibles = [
      { id: "l0_s1", kind: "star", x: 775, y: 492, collected: false, bobPhase: 0.2 },
      { id: "l0_pc", kind: "postcard", postcardId: "pc_workshop", x: 1195, y: 312, collected: false, bobPhase: 0.8 },
      { id: "l0_s2", kind: "star", x: 1805, y: 372, collected: false, bobPhase: 1.4 },
      { id: "l0_seal1", kind: "seal", x: 2085, y: 262, collected: false, bobPhase: 0.5 },
      { id: "l0_s3", kind: "star", x: 2510, y: 438, collected: false, bobPhase: 2.1 },
      { id: "l0_seal2", kind: "seal", x: 2985, y: 182, collected: false, bobPhase: 1.9 },
      { id: "l0_s4", kind: "star", x: 3730, y: 400, collected: false, bobPhase: 2.9 },
      { id: "l0_s5", kind: "star", x: 4185, y: 490, collected: false, bobPhase: 3.5 }
    ];
    const props = [
      prop("pine_tree", 180, 590, 1.15, "mid"),
      prop("birch_tree", 540, 590, 1.05, "mid"),
      prop("lantern_post", 245, 590, 0.95, "play"),
      prop("signpost", 575, 590, 0.92, "play", "Фонарик: [Shift / X]"),
      prop("pine_tree", 1050, 565, 1.25, "mid"),
      prop("giant_mushroom", 1550, 635, 0.9, "mid"),
      prop("birch_tree", 2050, 635, 1.2, "mid"),
      prop("signpost", 1555, 635, 0.9, "play", "Знак наверху ↑"),
      prop("pine_tree", 2980, 525, 1.2, "mid"),
      prop("signpost", 3365, 525, 0.9, "play", "← Тайник наверху"),
      prop("birch_tree", 4110, 560, 1.15, "mid"),
      prop("flowers", 220, 590, 1, "play"),
      prop("flowers", 1350, 565, 1, "play"),
      prop("flowers", 3960, 560, 1, "play")
    ];
    addSkyHangingProps(props, 4600);
    return {
      index: 0,
      worldIndex: 0,
      stageInWorld: 1,
      roman: "Мир I / Уровень 1",
      title: "Опушка Мастерской",
      subtitle: "Отыщи два Знака на верхних ветках",
      worldWidth: 4600,
      worldHeight: 820,
      spawnX: 110,
      spawnY: 500,
      skyTop: "#2d211b",
      skyBottom: "#8c6545",
      ambientTint: "rgba(255, 205, 130, 0.08)",
      sealsRequired: 2,
      introDialogueId: "ch1_intro",
      platforms,
      windDrafts: [],
      hazards,
      enemies,
      collectibles,
      npcs: [
        {
          id: "fyodor",
          speakerId: "fyodor",
          name: "Совёнок Фёдор",
          x: 345,
          y: 534,
          facing: -1,
          dialogueId: "ch1_fyodor",
          talked: false,
          autoTriggerRadius: 115,
          bobPhase: 0
        }
      ],
      checkpoints: [
        { id: "l0_cp1", x: 1545, y: 635, activated: false, name: "Скворечник в овраге" },
        { id: "l0_cp2", x: 2895, y: 525, activated: false, name: "Поляна развилки" }
      ],
      portal: { x: 4410, y: 442, w: 96, h: 118, label: "В Бумажные Кроны" },
      props
    };
  }
  function buildLevel2() {
    const platforms = [
      // Start & Split Upper/Lower Canopy
      { id: "l1_g1", x: 0, y: 600, w: 540, h: 260, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "l1_m1", x: 410, y: 555, w: 84, h: 45, kind: "mushroom" },
      // Upper thin canopy route (Sign #1!)
      { id: "l1_b1_hi", x: 560, y: 405, w: 145, h: 26, kind: "branch", colorTheme: "birch", hasBrads: true },
      { id: "l1_b2_hi", x: 780, y: 345, w: 140, h: 26, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l1_ch1_hi", x: 1005, y: 310, w: 125, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l1_b3_hi", x: 1205, y: 270, w: 185, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Lower thorny root route (parallel path!)
      { id: "l1_g2_lo", x: 610, y: 615, w: 780, h: 245, kind: "ground", colorTheme: "bark", hasGrass: true },
      // Zone B: Crumbling Folding Bridges over wide ink ditch
      { id: "l1_g3", x: 1475, y: 580, w: 410, h: 280, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      { id: "l1_f1", x: 1955, y: 545, w: 125, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l1_f2", x: 2155, y: 495, w: 120, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l1_f3", x: 2350, y: 445, w: 120, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l1_g4", x: 2545, y: 540, w: 460, h: 320, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true },
      // Zone C: Hollow Tree Mini-Tower (climb to y=200 for Seal #2 + Postcard #2!)
      { id: "l1_g5", x: 3085, y: 605, w: 590, h: 255, kind: "ground", colorTheme: "bark", hasGrass: true, hasBrads: true },
      { id: "l1_m2", x: 3190, y: 560, w: 84, h: 45, kind: "mushroom" },
      { id: "l1_b4", x: 3340, y: 425, w: 170, h: 26, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l1_ch2", x: 3130, y: 330, w: 120, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l1_b5", x: 3320, y: 235, w: 225, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Zone D: Final Gauntlet Bridge before Raven's Nest
      { id: "l1_ch3", x: 3745, y: 525, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l1_f4", x: 3935, y: 485, w: 120, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l1_g6", x: 4125, y: 555, w: 720, h: 305, kind: "ground", colorTheme: "moss", hasGrass: true, hasTape: true }
    ];
    const hazards = [
      { id: "l1_h1", x: 830, y: 592, w: 75, h: 23, kind: "bramble" },
      { id: "l1_h2", x: 1155, y: 592, w: 80, h: 23, kind: "bramble" },
      { id: "l1_ink1", x: 1885, y: 790, w: 660, h: 70, kind: "ink_puddle" },
      { id: "l1_h3", x: 3440, y: 582, w: 82, h: 23, kind: "bramble" },
      { id: "l1_h4", x: 4410, y: 532, w: 92, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l1_e1", "paper_moth", 645, 315, 95, 105),
      makeEnemy2("l1_e2", "paper_moth", 1070, 215, 100, 112),
      makeEnemy2("l1_e3", "folded_spider", 740, 577, 85, 104),
      makeEnemy2("l1_e4", "ink_blot", 1045, 577, 90, 106),
      makeEnemy2("l1_e5", "folded_spider", 1690, 542, 95, 110),
      makeEnemy2("l1_e6", "paper_moth", 2165, 385, 115, 116),
      makeEnemy2("l1_e7", "paper_crow", 2740, 415, 110, 118),
      makeEnemy2("l1_e8", "folded_spider", 2810, 502, 90, 114),
      makeEnemy2("l1_e9", "ink_blot", 3325, 567, 95, 112),
      makeEnemy2("l1_e10", "paper_moth", 3255, 250, 95, 120),
      makeEnemy2("l1_e11", "paper_crow", 3855, 380, 120, 124),
      makeEnemy2("l1_e12", "folded_spider", 4280, 517, 95, 122),
      makeEnemy2("l1_e13", "ink_blot", 4620, 517, 105, 125),
      makeEnemy2("l1_e14", "paper_moth", 4510, 410, 115, 124)
    ];
    const collectibles = [
      { id: "l1_s1", kind: "star", x: 845, y: 290, collected: false, bobPhase: 0.3 },
      { id: "l1_seal1", kind: "seal", x: 1300, y: 215, collected: false, bobPhase: 1 },
      { id: "l1_s2", kind: "star", x: 2215, y: 440, collected: false, bobPhase: 1.7 },
      { id: "l1_s3", kind: "star", x: 2770, y: 478, collected: false, bobPhase: 2.3 },
      { id: "l1_pc", kind: "postcard", postcardId: "pc_canopy", x: 3480, y: 180, collected: false, bobPhase: 0.9 },
      { id: "l1_seal2", kind: "seal", x: 3380, y: 180, collected: false, bobPhase: 1.4 },
      { id: "l1_s4", kind: "star", x: 3995, y: 428, collected: false, bobPhase: 2.8 },
      { id: "l1_s5", kind: "star", x: 4720, y: 495, collected: false, bobPhase: 3.4 }
    ];
    const props = [
      prop("pine_tree", 180, 600, 1.25, "mid"),
      prop("birch_tree", 1620, 580, 1.2, "mid"),
      prop("signpost", 360, 600, 0.9, "play", "Кроны наверху ↑"),
      prop("pine_tree", 2680, 540, 1.3, "mid"),
      prop("giant_mushroom", 3135, 605, 0.95, "mid"),
      prop("signpost", 3130, 605, 0.9, "play", "В дупло ↑"),
      prop("birch_tree", 4250, 555, 1.2, "mid"),
      prop("lantern_post", 2600, 540, 0.95, "play"),
      prop("lantern_post", 4180, 555, 0.95, "play")
    ];
    const windDrafts = [];
    const arena = makeArena(1, 0, "moss", 4920, 590, false, platforms, windDrafts, props, "crow");
    addSkyHangingProps(props, arena.arenaX + arena.arenaWidth);
    return {
      index: 1,
      worldIndex: 0,
      stageInWorld: 2,
      roman: "Мир I / Уровень 2",
      title: "Лабиринт Бумажных Крон",
      subtitle: "Чернильный Ворон спрятал Изумрудную Нить",
      worldWidth: arena.arenaX + arena.arenaWidth + 40,
      worldHeight: 860,
      spawnX: 110,
      spawnY: 510,
      skyTop: "#261c17",
      skyBottom: "#7e593d",
      ambientTint: "rgba(255, 200, 125, 0.08)",
      sealsRequired: 2,
      introDialogueId: "ch1_canopy_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "l1_cp1", x: 1540, y: 580, activated: false, name: "Скворечник на обрыве" },
        { id: "l1_cp2", x: 2630, y: 540, activated: false, name: "Вход в дупло" },
        { id: "l1_cp3", x: 4210, y: 555, activated: false, name: "Гнездо Ворона" }
      ],
      portal: { x: arena.portalX, y: 472, w: 96, h: 118, label: "В Чернильное Болото" },
      props,
      hasBoss: true,
      bossKind: "crow",
      bossArena: arena.bossArena,
      bossIntroDialogueId: "boss_crow_intro",
      bossVictoryDialogueId: "boss_crow_win"
    };
  }
  function buildLevel3() {
    const platforms = [
      // Zone A: Arkadiy's Dock -> Glider Unlock!
      { id: "l2_g1", x: 0, y: 575, w: 500, h: 265, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true },
      { id: "l2_mv1", x: 560, y: 555, w: 135, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 80, moveSpeed: 1.3, movePhase: 0, originX: 625, originY: 555, hasTape: true },
      { id: "l2_g2", x: 845, y: 545, w: 320, h: 295, kind: "ground", colorTheme: "marsh", hasGrass: true, hasBrads: true },
      // Zone B: Paper Boat Flotilla & Vertical Lift over Ink Lake
      { id: "l2_mv2", x: 1245, y: 525, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 75, moveSpeed: 1.55, movePhase: 1.2, originX: 1315, originY: 525, hasTape: true },
      { id: "l2_ch1", x: 1525, y: 470, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l2_mv3_v", x: 1715, y: 410, w: 120, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 95, moveSpeed: 1.45, movePhase: 0.4, originX: 1715, originY: 410, hasBrads: true },
      { id: "l2_b1_top", x: 1920, y: 270, w: 205, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      // Mid-marsh Pier & Checkpoint
      { id: "l2_g3", x: 1900, y: 565, w: 520, h: 275, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true },
      { id: "l2_m1", x: 2295, y: 520, w: 84, h: 45, kind: "mushroom" },
      // Zone C: Flooded Cardboard Warehouse Maze
      { id: "l2_f1", x: 2495, y: 475, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l2_ch2", x: 2685, y: 420, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l2_g4", x: 2875, y: 550, w: 470, h: 290, kind: "ground", colorTheme: "marsh", hasGrass: true, hasBrads: true },
      // High Willow Canopy + Wind Bellows Back-Glide for Seal #2!
      { id: "l2_b2", x: 3e3, y: 390, w: 175, h: 26, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l2_mv4", x: 3425, y: 530, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 75, moveSpeed: 1.65, movePhase: 2, originX: 3495, originY: 530, hasTape: true },
      { id: "l2_g5", x: 3695, y: 560, w: 460, h: 280, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true },
      { id: "l2_b3_secret", x: 3465, y: 240, w: 200, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Final sprint over folding planks to Exit Arch
      { id: "l2_f2", x: 4225, y: 515, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l2_g6", x: 4425, y: 550, w: 575, h: 290, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true }
    ];
    const windDrafts = [
      { id: "l2_w1", x: 3745, y: 210, w: 96, h: 350, strength: 910, active: true, bellowsPhase: 0 }
    ];
    const hazards = [
      { id: "l2_ink1", x: 500, y: 775, w: 345, h: 65, kind: "ink_puddle" },
      { id: "l2_ink2", x: 1165, y: 775, w: 735, h: 65, kind: "ink_puddle" },
      { id: "l2_ink3", x: 2420, y: 775, w: 455, h: 65, kind: "ink_puddle" },
      { id: "l2_ink4", x: 3345, y: 775, w: 350, h: 65, kind: "ink_puddle" },
      { id: "l2_ink5", x: 4155, y: 775, w: 270, h: 65, kind: "ink_puddle" },
      { id: "l2_h1", x: 2050, y: 542, w: 72, h: 23, kind: "bramble" },
      { id: "l2_h2", x: 3175, y: 527, w: 78, h: 23, kind: "bramble" },
      { id: "l2_h3", x: 4585, y: 527, w: 80, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l2_e1", "ink_blot", 980, 507, 90, 108),
      makeEnemy2("l2_e2", "paper_crow", 1425, 360, 115, 118),
      makeEnemy2("l2_e3", "paper_moth", 1685, 290, 95, 115),
      makeEnemy2("l2_e4", "folded_spider", 2180, 527, 95, 116),
      makeEnemy2("l2_e5", "paper_crow", 2645, 340, 120, 122),
      makeEnemy2("l2_e6", "ink_blot", 2980, 512, 85, 116),
      makeEnemy2("l2_e7", "paper_moth", 3080, 310, 90, 118),
      makeEnemy2("l2_e8", "paper_crow", 3560, 395, 110, 124),
      makeEnemy2("l2_e9", "shadow_bat", 3585, 165, 105, 126),
      makeEnemy2("l2_e10", "folded_spider", 3920, 522, 95, 122),
      makeEnemy2("l2_e11", "paper_crow", 4285, 385, 110, 128),
      makeEnemy2("l2_e12", "folded_spider", 4680, 512, 95, 126),
      makeEnemy2("l2_e13", "ink_blot", 4510, 512, 75, 120),
      makeEnemy2("l2_e14", "paper_moth", 2020, 200, 95, 118),
      makeEnemy2("l2_e15", "shadow_bat", 1320, 395, 110, 124),
      makeEnemy2("l2_e16", "folded_spider", 3850, 522, 85, 124)
    ];
    const collectibles = [
      { id: "l2_s1", kind: "star", x: 635, y: 475, collected: false, bobPhase: 0.2 },
      { id: "l2_pc", kind: "postcard", postcardId: "pc_marsh", x: 1005, y: 475, collected: false, bobPhase: 0.7 },
      { id: "l2_seal1", kind: "seal", x: 2020, y: 215, collected: false, bobPhase: 1.1 },
      { id: "l2_s2", kind: "star", x: 1775, y: 255, collected: false, bobPhase: 1.6 },
      { id: "l2_s3", kind: "star", x: 2740, y: 365, collected: false, bobPhase: 2.2 },
      { id: "l2_s4", kind: "star", x: 3085, y: 335, collected: false, bobPhase: 2.9 },
      { id: "l2_seal2", kind: "seal", x: 3565, y: 185, collected: false, bobPhase: 0.4 },
      { id: "l2_s5", kind: "star", x: 4285, y: 460, collected: false, bobPhase: 3.6 }
    ];
    const props = [
      prop("willow_tree", 180, 575, 1.2, "mid"),
      prop("lantern_post", 240, 575, 0.95, "play"),
      prop("signpost", 435, 575, 0.92, "play", "Планер: удерж. Прыжок!"),
      prop("willow_tree", 1005, 545, 1.15, "mid"),
      prop("reed_clump", 880, 545, 1, "play"),
      prop("willow_tree", 2140, 565, 1.25, "mid"),
      prop("reed_clump", 2375, 565, 1, "play"),
      prop("willow_tree", 3060, 550, 1.2, "mid"),
      prop("signpost", 3855, 560, 0.92, "play", "Ветер + Планер ↖"),
      prop("willow_tree", 4620, 550, 1.15, "mid")
    ];
    addSkyHangingProps(props, 5e3);
    return {
      index: 2,
      worldIndex: 1,
      stageInWorld: 1,
      roman: "Мир II / Уровень 1",
      title: "Болото Чернильных Клякс",
      subtitle: "Оригами-Планер перенесёт над трясиной",
      worldWidth: 5e3,
      worldHeight: 840,
      spawnX: 110,
      spawnY: 485,
      skyTop: "#16252b",
      skyBottom: "#466a6b",
      ambientTint: "rgba(130, 224, 215, 0.08)",
      sealsRequired: 2,
      introDialogueId: "ch2_marsh_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [
        {
          id: "arkadiy",
          speakerId: "arkadiy",
          name: "Жаб Аркадий",
          x: 325,
          y: 520,
          facing: -1,
          dialogueId: "ch2_arkadiy",
          talked: false,
          autoTriggerRadius: 115,
          bobPhase: 0
        }
      ],
      checkpoints: [
        { id: "l2_cp1", x: 1965, y: 565, activated: false, name: "Причал свай" },
        { id: "l2_cp2", x: 3760, y: 560, activated: false, name: "Ветряной остов" }
      ],
      portal: { x: 4815, y: 432, w: 96, h: 118, label: "К воздушному маршруту" },
      props
    };
  }
  function buildLevel4() {
    const platforms = [
      // Zone A: Sunken Library Shelves (Vertical Lift + High Alcove Seal #1)
      { id: "l3_g1", x: 0, y: 600, w: 460, h: 280, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true },
      { id: "l3_mv1_v", x: 525, y: 470, w: 120, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 115, moveSpeed: 1.5, movePhase: 0, originX: 525, originY: 470, hasBrads: true },
      { id: "l3_b1_hi", x: 710, y: 275, w: 195, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l3_g2_lo", x: 720, y: 585, w: 500, h: 295, kind: "ground", colorTheme: "marsh", hasGrass: true },
      { id: "l3_m1", x: 1095, y: 540, w: 84, h: 45, kind: "mushroom" },
      // Zone B: The Great Ink Tide (Chained Boats, Folding Bridges & Chalk Steps)
      { id: "l3_f1", x: 1285, y: 440, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l3_mv2", x: 1470, y: 495, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 80, moveSpeed: 1.7, movePhase: 0.7, originX: 1545, originY: 495, hasTape: true },
      { id: "l3_ch1", x: 1765, y: 445, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l3_mv3", x: 1965, y: 485, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 85, moveSpeed: 1.8, movePhase: 2.3, originX: 2040, originY: 485, hasTape: true },
      { id: "l3_g3", x: 2265, y: 565, w: 500, h: 315, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true },
      // Vault #2 above Checkpoint island via wind + chalk
      { id: "l3_ch2", x: 2495, y: 310, w: 120, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l3_b2_hi", x: 2290, y: 235, w: 165, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Zone C: Corridor of Bindings (Speed folding + vertical lift + high vault Seal #3)
      { id: "l3_f2", x: 2845, y: 520, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l3_f3", x: 3035, y: 470, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l3_g4", x: 3225, y: 550, w: 530, h: 330, kind: "ground", colorTheme: "marsh", hasGrass: true, hasBrads: true },
      { id: "l3_m2", x: 3630, y: 505, w: 84, h: 45, kind: "mushroom" },
      { id: "l3_b3_hi", x: 3745, y: 335, w: 185, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l3_ch3", x: 3985, y: 270, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l3_b4_hi", x: 4165, y: 235, w: 175, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      { id: "l3_g5", x: 3860, y: 580, w: 1190, h: 300, kind: "ground", colorTheme: "marsh", hasGrass: true, hasTape: true }
    ];
    const windDrafts = [
      { id: "l3_w1", x: 2645, y: 230, w: 96, h: 335, strength: 920, active: true, bellowsPhase: 0.4 }
    ];
    const hazards = [
      { id: "l3_ink1", x: 460, y: 815, w: 260, h: 65, kind: "ink_puddle" },
      { id: "l3_ink2", x: 1220, y: 815, w: 1045, h: 65, kind: "ink_puddle" },
      { id: "l3_ink3", x: 2765, y: 815, w: 460, h: 65, kind: "ink_puddle" },
      { id: "l3_h1", x: 910, y: 562, w: 78, h: 23, kind: "bramble" },
      { id: "l3_h2", x: 3425, y: 527, w: 85, h: 23, kind: "bramble" },
      { id: "l3_h3", x: 4215, y: 557, w: 85, h: 23, kind: "bramble" },
      { id: "l3_h4", x: 4540, y: 557, w: 85, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l3_e1", "folded_spider", 820, 547, 75, 118),
      makeEnemy2("l3_e2", "paper_crow", 820, 195, 95, 126),
      makeEnemy2("l3_e3", "paper_moth", 1425, 360, 110, 124),
      makeEnemy2("l3_e4", "shadow_bat", 1820, 325, 115, 130),
      makeEnemy2("l3_e5", "paper_crow", 2080, 370, 110, 128),
      makeEnemy2("l3_e6", "folded_spider", 2450, 527, 90, 124),
      makeEnemy2("l3_e7", "shadow_bat", 2400, 170, 95, 132),
      makeEnemy2("l3_e8", "paper_moth", 2945, 375, 115, 128),
      makeEnemy2("l3_e9", "ink_blot", 3325, 512, 85, 122),
      makeEnemy2("l3_e10", "folded_spider", 3555, 512, 75, 128),
      makeEnemy2("l3_e11", "paper_crow", 3990, 185, 110, 134),
      makeEnemy2("l3_e12", "shadow_bat", 4255, 165, 95, 134),
      makeEnemy2("l3_e13", "folded_spider", 4065, 542, 95, 130),
      makeEnemy2("l3_e14", "ink_blot", 4395, 542, 95, 128),
      makeEnemy2("l3_e15", "paper_crow", 4660, 440, 125, 134),
      makeEnemy2("l3_e16", "folded_spider", 4745, 542, 90, 132),
      makeEnemy2("l3_e17", "shadow_bat", 3160, 345, 115, 134)
    ];
    const collectibles = [
      { id: "l3_seal1", kind: "seal", x: 805, y: 220, collected: false, bobPhase: 0.3 },
      { id: "l3_s1", kind: "star", x: 1340, y: 382, collected: false, bobPhase: 0.8 },
      { id: "l3_s2", kind: "star", x: 1820, y: 388, collected: false, bobPhase: 1.4 },
      { id: "l3_seal2", kind: "seal", x: 2370, y: 180, collected: false, bobPhase: 1.9 },
      { id: "l3_pc", kind: "postcard", postcardId: "pc_archive", x: 2555, y: 255, collected: false, bobPhase: 2.3 },
      { id: "l3_s3", kind: "star", x: 3090, y: 412, collected: false, bobPhase: 2.8 },
      { id: "l3_seal3", kind: "seal", x: 4250, y: 180, collected: false, bobPhase: 0.6 },
      { id: "l3_s4", kind: "star", x: 3835, y: 280, collected: false, bobPhase: 3.1 },
      { id: "l3_s5", kind: "star", x: 4865, y: 520, collected: false, bobPhase: 3.7 }
    ];
    const props = [
      prop("willow_tree", 180, 600, 1.2, "mid"),
      prop("reed_clump", 415, 600, 1, "play"),
      prop("willow_tree", 950, 585, 1.25, "mid"),
      prop("willow_tree", 2400, 565, 1.2, "mid"),
      prop("signpost", 2580, 565, 0.9, "play", "Архив наверху ↑"),
      prop("willow_tree", 3390, 550, 1.25, "mid"),
      prop("lantern_post", 2310, 565, 0.95, "play"),
      prop("lantern_post", 4880, 580, 0.95, "play")
    ];
    const windDraftsArena = windDrafts;
    const arena = makeArena(3, 1, "marsh", 5150, 590, false, platforms, windDraftsArena, props, "leviathan");
    addSkyHangingProps(props, arena.arenaX + arena.arenaWidth);
    return {
      index: 3,
      worldIndex: 1,
      stageInWorld: 2,
      roman: "Мир II / Уровень 2",
      title: "Затонувший Архив",
      subtitle: "Одолей Архивного Левиафана ради Золотой Нити",
      worldWidth: arena.arenaX + arena.arenaWidth + 40,
      worldHeight: 880,
      spawnX: 110,
      spawnY: 510,
      skyTop: "#111d24",
      skyBottom: "#355659",
      ambientTint: "rgba(110, 210, 205, 0.09)",
      sealsRequired: 3,
      introDialogueId: "ch2_archive_intro",
      platforms,
      windDrafts: windDraftsArena,
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "l3_cp1", x: 2315, y: 565, activated: false, name: "Зал Утонувших Книг" },
        { id: "l3_cp2", x: 3930, y: 580, activated: false, name: "Врата Левиафана" }
      ],
      portal: { x: arena.portalX, y: 472, w: 96, h: 118, label: "В Шепчущую Башню" },
      props,
      hasBoss: true,
      bossKind: "leviathan",
      bossArena: arena.bossArena,
      bossIntroDialogueId: "boss_leviathan_intro",
      bossVictoryDialogueId: "boss_leviathan_win"
    };
  }
  function buildLevel5Vertical() {
    const platforms = [
      // FLOOR 1 (Bottom Base: y=2680)
      { id: "l4_base", x: 0, y: 2680, w: 1480, h: 180, kind: "ground", colorTheme: "violet", hasGrass: true, hasTape: true },
      { id: "l4_m_base", x: 1090, y: 2635, w: 85, h: 45, kind: "mushroom" },
      { id: "l4_b_1a", x: 1200, y: 2515, w: 210, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l4_f_1b", x: 960, y: 2425, w: 145, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      // FLOOR 2 (y=2340 -> 2060): Zig-zag Left & Wind Shaft to Seal #1
      { id: "l4_b_2a", x: 640, y: 2345, w: 235, h: 28, kind: "branch", colorTheme: "violet", hasBrads: true },
      { id: "l4_ch_2b", x: 400, y: 2265, w: 135, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_b_2c", x: 110, y: 2205, w: 215, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l4_b_2_seal1", x: 75, y: 1960, w: 185, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // FLOOR 3 (y=2040 -> 1700): Moving Plank Across Central Shaft + Checkpoint #1 + Postcard #5
      { id: "l4_ch_2_step", x: 265, y: 2125, w: 105, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_b_3a", x: 350, y: 2050, w: 185, h: 28, kind: "branch", colorTheme: "violet", hasTape: true },
      { id: "l4_mv_3", x: 615, y: 1970, w: 145, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 110, moveSpeed: 1.5, movePhase: 0.4, originX: 725, originY: 1970, hasBrads: true },
      { id: "l4_b_3b", x: 975, y: 1895, w: 225, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l4_m_3", x: 1135, y: 1850, w: 84, h: 45, kind: "mushroom" },
      { id: "l4_b_3_post", x: 1215, y: 1735, w: 215, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // FLOOR 4 (y=1700 -> 1240): Folding Staircase + Twin Wind Bellows Shaft + Seal #2
      { id: "l4_f_4a", x: 985, y: 1650, w: 135, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l4_ch_4b", x: 745, y: 1575, w: 145, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_b_4c", x: 460, y: 1515, w: 220, h: 28, kind: "branch", colorTheme: "violet", hasTape: true },
      { id: "l4_b_4_seal2", x: 85, y: 1335, w: 215, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      { id: "l4_ch_4d", x: 350, y: 1405, w: 125, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_b_4e", x: 640, y: 1245, w: 245, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      // FLOOR 5 (y=1200 -> 720): Vertical Elevator + Canopy Crossroads + Checkpoint #2 + Seal #3
      { id: "l4_mv_5_v", x: 945, y: 1095, w: 130, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 105, moveSpeed: 1.55, movePhase: 0, originX: 945, originY: 1095, hasBrads: true },
      { id: "l4_b_5a", x: 1140, y: 955, w: 250, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      { id: "l4_m_5", x: 1265, y: 910, w: 84, h: 45, kind: "mushroom" },
      { id: "l4_b_5_seal3", x: 1170, y: 745, w: 240, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l4_f_5b", x: 920, y: 845, w: 135, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l4_ch_5c", x: 675, y: 790, w: 145, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_b_5d", x: 355, y: 745, w: 245, h: 28, kind: "branch", colorTheme: "violet", hasBrads: true },
      // FLOOR 6 (Summit Ascent: y=720 -> 340): Final Folding-to-Chalk Spire
      { id: "l4_m_6", x: 405, y: 700, w: 84, h: 45, kind: "mushroom" },
      { id: "l4_b_6a", x: 170, y: 555, w: 195, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l4_ch_6b", x: 425, y: 475, w: 145, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l4_f_6c", x: 645, y: 425, w: 140, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l4_summit", x: 840, y: 365, w: 460, h: 34, kind: "stage", colorTheme: "birch", hasTape: true, hasBrads: true }
    ];
    const windDrafts = [
      // Floor 2 left wind up to Seal #1
      { id: "l4_w1", x: 155, y: 1935, w: 95, h: 270, strength: 920, active: true, bellowsPhase: 0 },
      // Floor 4 central shaft wind up to y=1245
      { id: "l4_w2", x: 525, y: 1210, w: 96, h: 305, strength: 940, active: true, bellowsPhase: 1.5 }
    ];
    const hazards = [
      { id: "l4_h1", x: 755, y: 2657, w: 80, h: 23, kind: "bramble" },
      { id: "l4_h2", x: 725, y: 2322, w: 68, h: 23, kind: "bramble" },
      { id: "l4_h3", x: 1020, y: 1872, w: 68, h: 23, kind: "bramble" },
      { id: "l4_h4", x: 485, y: 722, w: 68, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l4_e1", "folded_spider", 640, 2642, 100, 118),
      makeEnemy2("l4_e2", "folded_spider", 950, 2642, 85, 122),
      makeEnemy2("l4_e3", "paper_moth", 1295, 2415, 95, 120),
      makeEnemy2("l4_e4", "ink_blot", 760, 2307, 75, 118),
      makeEnemy2("l4_e5", "shadow_bat", 260, 2110, 95, 126),
      makeEnemy2("l4_e6", "paper_crow", 165, 1875, 85, 126),
      makeEnemy2("l4_e7", "paper_moth", 730, 1875, 120, 124),
      makeEnemy2("l4_e8", "folded_spider", 1315, 1697, 75, 126),
      makeEnemy2("l4_e9", "shadow_bat", 840, 1465, 115, 130),
      makeEnemy2("l4_e10", "paper_crow", 200, 1245, 95, 130),
      makeEnemy2("l4_e11", "folded_spider", 755, 1207, 85, 128),
      makeEnemy2("l4_e12", "paper_moth", 1025, 975, 95, 128),
      makeEnemy2("l4_e13", "folded_spider", 1235, 917, 65, 128),
      makeEnemy2("l4_e14", "shadow_bat", 1295, 655, 105, 134),
      makeEnemy2("l4_e15", "paper_crow", 795, 705, 115, 134),
      makeEnemy2("l4_e16", "shadow_bat", 260, 470, 95, 136),
      makeEnemy2("l4_e17", "paper_crow", 585, 345, 120, 136),
      makeEnemy2("l4_e18", "folded_spider", 1010, 327, 110, 138)
    ];
    const collectibles = [
      { id: "l4_s1", kind: "star", x: 1030, y: 2370, collected: false, bobPhase: 0.2 },
      { id: "l4_seal1", kind: "seal", x: 165, y: 1905, collected: false, bobPhase: 0.7 },
      { id: "l4_pc", kind: "postcard", postcardId: "pc_cottage", x: 1320, y: 1680, collected: false, bobPhase: 1.2 },
      { id: "l4_s2", kind: "star", x: 735, y: 1912, collected: false, bobPhase: 1.7 },
      { id: "l4_seal2", kind: "seal", x: 175, y: 1280, collected: false, bobPhase: 2.1 },
      { id: "l4_s3", kind: "star", x: 575, y: 1315, collected: false, bobPhase: 2.6 },
      { id: "l4_seal3", kind: "seal", x: 1305, y: 690, collected: false, bobPhase: 3.1 },
      { id: "l4_s4", kind: "star", x: 745, y: 735, collected: false, bobPhase: 3.4 },
      { id: "l4_s5", kind: "star", x: 500, y: 420, collected: false, bobPhase: 3.9 }
    ];
    const props = [
      prop("pine_tree", 145, 2680, 1.35, "mid", void 0, "violet"),
      prop("cottage", 520, 2680, 1.05, "mid"),
      prop("lantern_post", 240, 2680, 0.95, "play"),
      prop("signpost", 950, 2680, 0.92, "play", "Наверх к вершине ↑"),
      prop("lantern_post", 990, 1895, 0.9, "play"),
      prop("signpost", 575, 1515, 0.9, "play", "← Знак и Ветер ↑"),
      prop("lantern_post", 395, 745, 0.9, "play"),
      prop("hanging_moon", 740, 110, 1.25, "far"),
      prop("hanging_star", 310, 120, 0.95, "far"),
      prop("hanging_star", 1150, 115, 1, "far"),
      prop("hanging_cloud", 500, 390, 1, "far"),
      prop("hanging_cloud", 1020, 620, 1.05, "far"),
      prop("hanging_cloud", 350, 1120, 1, "far")
    ];
    return {
      index: 4,
      worldIndex: 2,
      stageInWorld: 1,
      roman: "Мир III / Уровень 1",
      title: "Башня Шепчущего Бора",
      subtitle: "Вертикальный подъём к самой вершине крон",
      worldWidth: 1480,
      worldHeight: 2860,
      spawnX: 165,
      spawnY: 2610,
      skyTop: "#181028",
      skyBottom: "#5a3f6b",
      ambientTint: "rgba(208, 152, 232, 0.08)",
      vertical: true,
      sealsRequired: 3,
      introDialogueId: "ch3_pine_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [
        {
          id: "shurshik",
          speakerId: "shurshik",
          name: "Лисёнок Шуршик",
          x: 345,
          y: 2630,
          facing: -1,
          dialogueId: "ch3_shurshik",
          talked: false,
          autoTriggerRadius: 115,
          bobPhase: 0,
          followPlayer: true
        }
      ],
      checkpoints: [
        { id: "l4_cp1", x: 1020, y: 1895, activated: false, name: "Скворечник третьего яруса" },
        { id: "l4_cp2", x: 690, y: 1245, activated: false, name: "Перевал ветров" },
        { id: "l4_cp3", x: 390, y: 745, activated: false, name: "Предвершинная ветка" }
      ],
      portal: { x: 1140, y: 247, w: 96, h: 118, label: "В Ночной Бор" },
      props
    };
  }
  function buildLevel6Night() {
    const platforms = [
      // Zone A: Dark Threshold & Chalk Stepping Stones
      { id: "l5_g1", x: 0, y: 600, w: 470, h: 280, kind: "ground", colorTheme: "violet", hasGrass: true, hasTape: true },
      { id: "l5_ch1", x: 540, y: 545, w: 120, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l5_ch2", x: 740, y: 485, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l5_g2", x: 930, y: 575, w: 460, h: 305, kind: "ground", colorTheme: "violet", hasGrass: true, hasBrads: true },
      { id: "l5_m1", x: 1245, y: 530, w: 84, h: 45, kind: "mushroom" },
      { id: "l5_b1_hi", x: 1015, y: 345, w: 190, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      // Zone B: Folding Abyss in the Dark & Wind Bellows Balcony (Seal #2 + Postcard #6)
      { id: "l5_f1", x: 1470, y: 510, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l5_f2", x: 1665, y: 465, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l5_ch3", x: 1855, y: 420, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l5_g3", x: 2050, y: 560, w: 540, h: 320, kind: "ground", colorTheme: "violet", hasGrass: true, hasTape: true },
      { id: "l5_b2_hi", x: 2210, y: 245, w: 200, h: 28, kind: "branch", colorTheme: "birch", hasBrads: true },
      // Zone C: Bridge of Three Shadows (Moving + Lift + High Dark Canopy Seal #3)
      { id: "l5_mv1", x: 2665, y: 530, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 80, moveSpeed: 1.75, movePhase: 0.4, originX: 2740, originY: 530, hasTape: true },
      { id: "l5_g4", x: 2960, y: 565, w: 460, h: 315, kind: "ground", colorTheme: "violet", hasGrass: true, hasBrads: true },
      { id: "l5_mv2_v", x: 3495, y: 445, w: 120, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 105, moveSpeed: 1.65, movePhase: 1.2, originX: 3495, originY: 445, hasBrads: true },
      { id: "l5_b3_hi", x: 3695, y: 290, w: 220, h: 28, kind: "branch", colorTheme: "birch", hasTape: true },
      { id: "l5_ch4", x: 3985, y: 340, w: 115, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l5_f3", x: 4175, y: 400, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l5_g5", x: 4355, y: 575, w: 720, h: 305, kind: "ground", colorTheme: "violet", hasGrass: true, hasTape: true }
    ];
    const windDrafts = [
      { id: "l5_w1", x: 2450, y: 230, w: 96, h: 330, strength: 920, active: true, bellowsPhase: 0.7 }
    ];
    const hazards = [
      { id: "l5_ink1", x: 470, y: 815, w: 460, h: 65, kind: "ink_puddle" },
      { id: "l5_ink2", x: 1390, y: 815, w: 660, h: 65, kind: "ink_puddle" },
      { id: "l5_ink3", x: 2590, y: 815, w: 370, h: 65, kind: "ink_puddle" },
      { id: "l5_h1", x: 1085, y: 552, w: 76, h: 23, kind: "bramble" },
      { id: "l5_h2", x: 3165, y: 542, w: 80, h: 23, kind: "bramble" },
      { id: "l5_h3", x: 4545, y: 552, w: 86, h: 23, kind: "bramble" },
      { id: "l5_h4", x: 4820, y: 552, w: 80, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l5_e1", "shadow_bat", 660, 420, 100, 128),
      makeEnemy2("l5_e2", "folded_spider", 1020, 537, 70, 124),
      makeEnemy2("l5_e3", "shadow_bat", 1105, 250, 95, 134),
      makeEnemy2("l5_e4", "paper_moth", 1650, 355, 115, 132),
      makeEnemy2("l5_e5", "shadow_bat", 1880, 315, 115, 136),
      makeEnemy2("l5_e6", "folded_spider", 2225, 522, 95, 128),
      makeEnemy2("l5_e7", "shadow_bat", 2310, 175, 95, 136),
      makeEnemy2("l5_e8", "paper_crow", 2745, 395, 115, 132),
      makeEnemy2("l5_e9", "folded_spider", 3060, 527, 75, 128),
      makeEnemy2("l5_e10", "ink_blot", 3295, 527, 75, 126),
      makeEnemy2("l5_e11", "shadow_bat", 3510, 295, 95, 136),
      makeEnemy2("l5_e12", "paper_crow", 3805, 195, 105, 138),
      makeEnemy2("l5_e13", "shadow_bat", 4065, 240, 105, 138),
      makeEnemy2("l5_e14", "folded_spider", 4465, 537, 75, 132),
      makeEnemy2("l5_e15", "ink_blot", 4705, 537, 85, 130),
      makeEnemy2("l5_e16", "shadow_bat", 4660, 425, 120, 140),
      makeEnemy2("l5_e17", "paper_moth", 4910, 445, 95, 136),
      makeEnemy2("l5_e18", "shadow_bat", 1550, 395, 115, 138),
      makeEnemy2("l5_e19", "folded_spider", 4875, 537, 85, 138)
    ];
    const collectibles = [
      { id: "l5_s1", kind: "star", x: 795, y: 430, collected: false, bobPhase: 0.3 },
      { id: "l5_seal1", kind: "seal", x: 1110, y: 290, collected: false, bobPhase: 0.8 },
      { id: "l5_s2", kind: "star", x: 1720, y: 405, collected: false, bobPhase: 1.3 },
      { id: "l5_pc", kind: "postcard", postcardId: "pc_night", x: 2260, y: 190, collected: false, bobPhase: 1.8 },
      { id: "l5_seal2", kind: "seal", x: 2350, y: 190, collected: false, bobPhase: 2.2 },
      { id: "l5_s3", kind: "star", x: 2740, y: 455, collected: false, bobPhase: 2.7 },
      { id: "l5_seal3", kind: "seal", x: 3805, y: 235, collected: false, bobPhase: 3.1 },
      { id: "l5_s4", kind: "star", x: 4040, y: 285, collected: false, bobPhase: 3.5 },
      { id: "l5_s5", kind: "star", x: 4935, y: 510, collected: false, bobPhase: 4 }
    ];
    const props = [
      prop("lantern_post", 220, 600, 0.95, "play"),
      prop("pine_tree", 145, 600, 1.25, "mid", void 0, "violet"),
      prop("lantern_post", 975, 575, 0.95, "play"),
      prop("pine_tree", 1085, 575, 1.2, "mid", void 0, "violet"),
      prop("lantern_post", 2095, 560, 0.95, "play"),
      prop("lantern_post", 3010, 565, 0.95, "play"),
      prop("pine_tree", 3250, 565, 1.3, "mid", void 0, "violet"),
      prop("lantern_post", 4410, 575, 0.95, "play")
    ];
    const arena = makeArena(5, 2, "violet", 5180, 590, true, platforms, windDrafts, props, "tailor");
    addSkyHangingProps(props, arena.arenaX + arena.arenaWidth);
    return {
      index: 5,
      worldIndex: 2,
      stageInWorld: 2,
      roman: "Мир III / Уровень 2",
      title: "Ночной Бор Фонарей",
      subtitle: "В темноте виден только свет фонаря. Теневой Портной ждёт впереди",
      worldWidth: arena.arenaX + arena.arenaWidth + 40,
      worldHeight: 880,
      spawnX: 110,
      spawnY: 510,
      skyTop: "#060914",
      skyBottom: "#131a2f",
      ambientTint: "rgba(14, 21, 44, 0.16)",
      night: true,
      sealsRequired: 3,
      introDialogueId: "ch3_night_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "l5_cp1", x: 2120, y: 560, activated: false, name: "Ночной привал" },
        { id: "l5_cp2", x: 4435, y: 575, activated: false, name: "Шатёр Портного" }
      ],
      portal: { x: arena.portalX, y: 472, w: 96, h: 118, label: "В Театр Теней" },
      props,
      hasBoss: true,
      bossKind: "tailor",
      bossArena: arena.bossArena,
      bossIntroDialogueId: "boss_tailor_intro",
      bossVictoryDialogueId: "boss_tailor_win"
    };
  }
  function buildLevel7() {
    const platforms = [
      // Zone A: High Rafters Entry -> Deep Trapdoor Pit & Mushroom Rebound
      { id: "l6_g1", x: 0, y: 540, w: 480, h: 560, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l6_f1", x: 550, y: 500, w: 115, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l6_g2_deep", x: 730, y: 860, w: 690, h: 240, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l6_b1_hi", x: 840, y: 430, w: 185, h: 28, kind: "stage", colorTheme: "birch", hasTape: true },
      { id: "l6_m1", x: 1275, y: 815, w: 84, h: 45, kind: "mushroom" },
      { id: "l6_b2_mid", x: 1220, y: 650, w: 185, h: 28, kind: "stage", colorTheme: "birch", hasBrads: true },
      // Zone B: Three-Story Interlocking Curtain Catwalks (Seals #1 & #2)
      { id: "l6_mv1_v", x: 1485, y: 525, w: 120, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 135, moveSpeed: 1.7, movePhase: 0, originX: 1485, originY: 525, hasBrads: true },
      { id: "l6_st_mid", x: 1695, y: 555, w: 790, h: 32, kind: "stage", colorTheme: "birch", hasTape: true, hasBrads: true },
      { id: "l6_st_low", x: 1675, y: 830, w: 820, h: 270, kind: "stage", colorTheme: "crimson", hasTape: true },
      { id: "l6_st_hi", x: 1815, y: 315, w: 490, h: 30, kind: "stage", colorTheme: "birch", hasBrads: true },
      { id: "l6_m2", x: 2350, y: 510, w: 84, h: 45, kind: "mushroom" },
      { id: "l6_ch1", x: 1715, y: 420, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      // Zone C: Gear Chasm Crossing (Folding + Moving Boat + Chalk Chain)
      { id: "l6_mv2", x: 2575, y: 530, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 85, moveSpeed: 1.85, movePhase: 0.7, originX: 2655, originY: 530, hasTape: true },
      { id: "l6_f2", x: 2885, y: 490, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l6_ch2", x: 3075, y: 445, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l6_f3", x: 3265, y: 410, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l6_g3", x: 3455, y: 590, w: 660, h: 510, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      // Zone D: Wind Chimney & High Rafters Gauntlet for Seal #3
      { id: "l6_b3_hi", x: 3655, y: 265, w: 215, h: 28, kind: "stage", colorTheme: "birch", hasBrads: true },
      { id: "l6_ch3", x: 4190, y: 515, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l6_f4", x: 4385, y: 465, w: 110, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l6_mv3", x: 4585, y: 435, w: 120, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 85, moveSpeed: 1.9, movePhase: 1.5, originX: 4665, originY: 435, hasTape: true },
      { id: "l6_g4", x: 4865, y: 575, w: 1485, h: 525, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l6_m3", x: 5240, y: 530, w: 84, h: 45, kind: "mushroom" },
      { id: "l6_b4_hi", x: 5375, y: 375, w: 210, h: 28, kind: "stage", colorTheme: "birch", hasTape: true }
    ];
    const windDrafts = [
      { id: "l6_w1", x: 3920, y: 215, w: 96, h: 375, strength: 940, active: true, bellowsPhase: 0 }
    ];
    const hazards = [
      { id: "l6_h1", x: 960, y: 837, w: 85, h: 23, kind: "bramble" },
      { id: "l6_h2", x: 1945, y: 807, w: 95, h: 23, kind: "bramble" },
      { id: "l6_h3", x: 2225, y: 807, w: 95, h: 23, kind: "bramble" },
      { id: "l6_ink1", x: 2515, y: 1020, w: 935, h: 80, kind: "ink_puddle" },
      { id: "l6_ink2", x: 4120, y: 1020, w: 745, h: 80, kind: "ink_puddle" },
      { id: "l6_h4", x: 5065, y: 552, w: 90, h: 23, kind: "bramble" },
      { id: "l6_h5", x: 5690, y: 552, w: 95, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l6_e1", "folded_spider", 290, 502, 85, 130),
      makeEnemy2("l6_e2", "shadow_bat", 625, 385, 110, 140),
      makeEnemy2("l6_e3", "folded_spider", 855, 822, 80, 135),
      makeEnemy2("l6_e4", "ink_blot", 1145, 822, 95, 132),
      makeEnemy2("l6_e5", "paper_crow", 935, 345, 95, 136),
      makeEnemy2("l6_e6", "folded_spider", 1845, 517, 110, 136),
      makeEnemy2("l6_e7", "shadow_bat", 2120, 445, 120, 142),
      makeEnemy2("l6_e8", "paper_crow", 2060, 235, 135, 142),
      makeEnemy2("l6_e9", "folded_spider", 1815, 792, 95, 135),
      makeEnemy2("l6_e10", "folded_spider", 2385, 792, 80, 136),
      makeEnemy2("l6_e11", "paper_moth", 2740, 395, 125, 138),
      makeEnemy2("l6_e12", "shadow_bat", 3130, 325, 125, 144),
      makeEnemy2("l6_e13", "folded_spider", 3610, 552, 110, 138),
      makeEnemy2("l6_e14", "paper_crow", 3765, 185, 100, 142),
      makeEnemy2("l6_e15", "shadow_bat", 4425, 345, 130, 145),
      makeEnemy2("l6_e16", "paper_moth", 4725, 325, 125, 142),
      makeEnemy2("l6_e17", "folded_spider", 5420, 537, 125, 140),
      makeEnemy2("l6_e18", "paper_crow", 5495, 290, 100, 145),
      makeEnemy2("l6_e19", "ink_blot", 5875, 537, 110, 138),
      makeEnemy2("l6_e20", "shadow_bat", 5985, 425, 120, 148)
    ];
    const collectibles = [
      { id: "l6_seal1", kind: "seal", x: 930, y: 375, collected: false, bobPhase: 0.3 },
      { id: "l6_s1", kind: "star", x: 1315, y: 595, collected: false, bobPhase: 0.8 },
      { id: "l6_pc", kind: "postcard", postcardId: "pc_backstage", x: 1945, y: 260, collected: false, bobPhase: 1.3 },
      { id: "l6_seal2", kind: "seal", x: 2150, y: 260, collected: false, bobPhase: 1.8 },
      { id: "l6_s2", kind: "star", x: 2070, y: 765, collected: false, bobPhase: 2.3 },
      { id: "l6_s3", kind: "star", x: 3130, y: 388, collected: false, bobPhase: 2.8 },
      { id: "l6_seal3", kind: "seal", x: 3760, y: 210, collected: false, bobPhase: 3.3 },
      { id: "l6_s4", kind: "star", x: 4440, y: 410, collected: false, bobPhase: 3.7 },
      { id: "l6_s5", kind: "star", x: 5480, y: 320, collected: false, bobPhase: 4.1 }
    ];
    const props = [
      prop("theater_gear", 240, 220, 0.95, "far"),
      prop("lantern_post", 195, 540, 0.95, "play"),
      prop("theater_gear", 1080, 240, 1.1, "far"),
      prop("lantern_post", 1745, 555, 0.95, "play"),
      prop("theater_gear", 2060, 195, 1.15, "far"),
      prop("lantern_post", 3515, 590, 0.95, "play"),
      prop("theater_gear", 3850, 200, 1.2, "far"),
      prop("lantern_post", 4925, 575, 0.95, "play"),
      prop("signpost", 3845, 590, 0.9, "play", "Знак наверху ↑")
    ];
    addSkyHangingProps(props, 6350);
    return {
      index: 6,
      worldIndex: 3,
      stageInWorld: 1,
      roman: "Мир IV / Уровень 1",
      title: "Закулисье Театра Теней",
      subtitle: "Переходы через колосники, шестерни и три яруса кулис",
      worldWidth: 6350,
      worldHeight: 1100,
      spawnX: 110,
      spawnY: 455,
      skyTop: "#1f1014",
      skyBottom: "#652c31",
      ambientTint: "rgba(255, 190, 120, 0.1)",
      sealsRequired: 3,
      introDialogueId: "ch4_backstage_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "l6_cp1", x: 1745, y: 555, activated: false, name: "Средний ярус кулис" },
        { id: "l6_cp2", x: 3510, y: 590, activated: false, name: "Машинное отделение" },
        { id: "l6_cp3", x: 4935, y: 575, activated: false, name: "Перед главным занавесом" }
      ],
      portal: { x: 6160, y: 457, w: 96, h: 118, label: "На Главную Сцену" },
      props
    };
  }
  function buildLevel8Final() {
    const platforms = [
      // Zone A: The Iron Gauntlet before the Stage Curtain
      { id: "l7_g1", x: 0, y: 600, w: 460, h: 360, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l7_ch1", x: 530, y: 540, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l7_f1", x: 710, y: 490, w: 105, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l7_mv1", x: 890, y: 520, w: 115, h: 28, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 85, moveSpeed: 1.9, movePhase: 0.4, originX: 965, originY: 520, hasTape: true },
      { id: "l7_g2", x: 1185, y: 565, w: 460, h: 395, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l7_m1", x: 1510, y: 520, w: 84, h: 45, kind: "mushroom" },
      { id: "l7_b1_hi", x: 1275, y: 335, w: 185, h: 28, kind: "stage", colorTheme: "birch", hasBrads: true },
      // Zone B: Twin Wind Ascent & Folding Catwalks (Seal #2 + Postcard #8)
      { id: "l7_f2", x: 1720, y: 465, w: 105, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l7_f3", x: 1905, y: 410, w: 105, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l7_g3", x: 2095, y: 580, w: 500, h: 380, kind: "stage", colorTheme: "crimson", hasTape: true },
      { id: "l7_b2_hi", x: 2150, y: 245, w: 205, h: 28, kind: "stage", colorTheme: "birch", hasTape: true },
      // Zone C: Moving Elevators & Chalk Gauntlet (Seal #3)
      { id: "l7_mv2_v", x: 2680, y: 460, w: 115, h: 26, kind: "moving", colorTheme: "bark", moveAxis: "y", moveRange: 125, moveSpeed: 1.85, movePhase: 1, originX: 2680, originY: 460, hasBrads: true },
      { id: "l7_ch2", x: 2875, y: 365, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l7_f4", x: 3065, y: 400, w: 105, h: 26, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0 },
      { id: "l7_g4", x: 3255, y: 585, w: 500, h: 375, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true },
      { id: "l7_m2", x: 3625, y: 540, w: 84, h: 45, kind: "mushroom" },
      { id: "l7_b3_hi", x: 3765, y: 370, w: 185, h: 28, kind: "stage", colorTheme: "birch", hasBrads: true },
      { id: "l7_ch3", x: 4025, y: 315, w: 110, h: 24, kind: "chalk", colorTheme: "birch" },
      { id: "l7_b4_hi", x: 4205, y: 260, w: 185, h: 28, kind: "stage", colorTheme: "birch", hasTape: true },
      { id: "l7_g5", x: 3860, y: 590, w: 940, h: 370, kind: "stage", colorTheme: "crimson", hasTape: true, hasBrads: true }
    ];
    const windDrafts = [
      { id: "l7_w1", x: 2445, y: 215, w: 96, h: 365, strength: 950, active: true, bellowsPhase: 0 }
    ];
    const hazards = [
      { id: "l7_ink1", x: 460, y: 890, w: 725, h: 70, kind: "ink_puddle" },
      { id: "l7_ink2", x: 1645, y: 890, w: 450, h: 70, kind: "ink_puddle" },
      { id: "l7_ink3", x: 2595, y: 890, w: 660, h: 70, kind: "ink_puddle" },
      { id: "l7_h1", x: 1345, y: 542, w: 80, h: 23, kind: "bramble" },
      { id: "l7_h2", x: 2245, y: 557, w: 85, h: 23, kind: "bramble" },
      { id: "l7_h3", x: 3425, y: 562, w: 88, h: 23, kind: "bramble" },
      { id: "l7_h4", x: 4175, y: 567, w: 95, h: 23, kind: "bramble" },
      { id: "l7_h5", x: 4520, y: 567, w: 90, h: 23, kind: "bramble" }
    ];
    const enemies = [
      makeEnemy2("l7_e1", "shadow_bat", 605, 405, 115, 142),
      makeEnemy2("l7_e2", "paper_crow", 980, 395, 120, 142),
      makeEnemy2("l7_e3", "folded_spider", 1275, 527, 75, 138),
      makeEnemy2("l7_e4", "shadow_bat", 1365, 255, 95, 146),
      makeEnemy2("l7_e5", "paper_moth", 1805, 325, 115, 142),
      makeEnemy2("l7_e6", "shadow_bat", 1965, 295, 110, 146),
      makeEnemy2("l7_e7", "folded_spider", 2165, 542, 70, 140),
      makeEnemy2("l7_e8", "paper_crow", 2255, 165, 100, 146),
      makeEnemy2("l7_e9", "shadow_bat", 2785, 315, 110, 148),
      makeEnemy2("l7_e10", "paper_moth", 3005, 295, 120, 144),
      makeEnemy2("l7_e11", "folded_spider", 3365, 547, 75, 140),
      makeEnemy2("l7_e12", "ink_blot", 3555, 547, 70, 136),
      makeEnemy2("l7_e13", "shadow_bat", 3855, 280, 95, 148),
      makeEnemy2("l7_e14", "paper_crow", 4280, 185, 95, 148),
      makeEnemy2("l7_e15", "folded_spider", 4020, 552, 90, 144),
      makeEnemy2("l7_e16", "ink_blot", 4355, 552, 90, 142),
      makeEnemy2("l7_e17", "shadow_bat", 4425, 435, 130, 150),
      makeEnemy2("l7_e18", "paper_crow", 4660, 420, 115, 150),
      makeEnemy2("l7_e19", "shadow_bat", 765, 365, 110, 148),
      makeEnemy2("l7_e20", "folded_spider", 2380, 542, 75, 146),
      makeEnemy2("l7_e21", "paper_crow", 3495, 410, 120, 150),
      makeEnemy2("l7_e22", "shadow_bat", 4095, 225, 110, 152)
    ];
    const collectibles = [
      { id: "l7_s1", kind: "star", x: 762, y: 432, collected: false, bobPhase: 0.2 },
      { id: "l7_seal1", kind: "seal", x: 1365, y: 280, collected: false, bobPhase: 0.7 },
      { id: "l7_s2", kind: "star", x: 1955, y: 352, collected: false, bobPhase: 1.2 },
      { id: "l7_pc", kind: "postcard", postcardId: "pc_theater", x: 2210, y: 190, collected: false, bobPhase: 1.7 },
      { id: "l7_seal2", kind: "seal", x: 2305, y: 190, collected: false, bobPhase: 2.2 },
      { id: "l7_s3", kind: "star", x: 2930, y: 310, collected: false, bobPhase: 2.7 },
      { id: "l7_s4", kind: "star", x: 3855, y: 315, collected: false, bobPhase: 3.2 },
      { id: "l7_seal3", kind: "seal", x: 4295, y: 205, collected: false, bobPhase: 3.6 },
      { id: "l7_s5", kind: "star", x: 4725, y: 525, collected: false, bobPhase: 4.1 }
    ];
    const props = [
      prop("lantern_post", 180, 600, 1, "play"),
      prop("theater_gear", 450, 210, 1, "far"),
      prop("theater_gear", 1420, 220, 1.15, "far"),
      prop("lantern_post", 2145, 580, 0.95, "play"),
      prop("theater_gear", 2840, 190, 1.2, "far"),
      prop("lantern_post", 3925, 590, 0.95, "play"),
      prop("signpost", 4705, 590, 0.92, "play", "Главная Сцена →")
    ];
    const arena = makeArena(7, 3, "crimson", 4900, 590, false, platforms, windDrafts, props, "matryona");
    addSkyHangingProps(props, arena.arenaX + arena.arenaWidth);
    return {
      index: 7,
      worldIndex: 3,
      stageInWorld: 2,
      roman: "Мир IV / Уровень 2",
      title: "Сердце Театра Теней",
      subtitle: "Финальное испытание: зажги шесть Узелков Памяти Матрёны",
      worldWidth: arena.arenaX + arena.arenaWidth + 40,
      worldHeight: 960,
      spawnX: 110,
      spawnY: 510,
      skyTop: "#160a0e",
      skyBottom: "#572227",
      ambientTint: "rgba(255, 185, 115, 0.1)",
      sealsRequired: 3,
      introDialogueId: "ch4_final_intro",
      platforms,
      windDrafts,
      hazards,
      enemies,
      collectibles,
      npcs: [],
      checkpoints: [
        { id: "l7_cp1", x: 1225, y: 565, activated: false, name: "Первый прожектор" },
        { id: "l7_cp2", x: 2150, y: 580, activated: false, name: "Ветряная рампа" },
        { id: "l7_cp3", x: 3925, y: 590, activated: false, name: "Порог Матрёны" }
      ],
      portal: { x: arena.portalX, y: 472, w: 96, h: 118, label: "Закончить сказку" },
      props,
      hasBoss: true,
      bossKind: "matryona",
      bossArena: arena.bossArena,
      bossIntroDialogueId: "ch4_matryona_intro",
      bossVictoryDialogueId: "ch4_matryona_healed"
    };
  }
  // ==== Мир V: Угольный макет ведьмы ====
  function w5makeEnemy(id, kind, x, y, patrolRange, speed, hp) {
    const flying = kind === "paper_crow" || kind === "paper_moth" || kind === "shadow_bat";
    const armored = kind === "folded_spider" || kind === "shadow_bat" || kind === "paper_crow" || kind === "mud_blob";
    const h = hp || (armored ? 2 : 1);
    return {
      id, kind, x, y, w: flying ? 46 : 40, h: flying ? 34 : 38,
      originX: x, originY: y, patrolRange, speed, dir: 1,
      stunTimer: 0, hp: h, maxHp: h, purified: false, animPhase: x * 0.013
    };
  }
  function w5spikes(id, x, y, w, period, phase) {
    return { id, x, y, w, h: 24, kind: "spikes", period, phase: phase || 0, active: true };
  }
  function w5rock(id, x, bottomY, interval, delay) {
    return { id, x, y: 120, topY: 120, bottomY, vy: 0, state: "hanging", timer: delay, interval };
  }
  function w5crooked(props, x, y, scale) {
    props.push({ kind: "crooked_tree", x, y, scale: scale || 1, layer: "mid" });
  }
  function w5storm(props, x, y, scale) {
    props.push({ kind: "storm_cloud", x, y, scale: scale || 1, layer: "far" });
  }
  function w5lamp(props, x, y) {
    props.push({ kind: "lantern_post", x, y, scale: 0.8, layer: "play" });
  }
  function w5glow(props, x, y, scale) {
    props.push({ kind: "glow_shroom", x, y, scale: scale || 0.9, layer: "play" });
  }
  function w5ground(platforms, id, x, y, w) {
    platforms.push({ id, x, y, w, h: 860 - y, kind: "ground", colorTheme: "bark", hasBrads: true, hasTape: true });
  }
  function w5shroom(platforms, id, x, floorY) {
    platforms.push({ id, x, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
  }
  function w5ledge(platforms, id, x, y, w, sketch) {
    const p = { id, x, y, w, h: 26, kind: "branch", colorTheme: "bark", hasTape: true };
    if (sketch) { p.sketch = true; p.altX = sketch[0]; p.altY = sketch[1]; }
    platforms.push(p);
  }

  function buildCharAsh() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const falling = [];
    w5ground(platforms, "ash_f0", 0, 600, 520);
    props.push({ kind: "signpost", x: 250, y: 600, scale: 0.9, layer: "play", text: "Макет ведьмы. Иди →" });
    w5lamp(props, 120, 600);
    w5crooked(props, 60, 600, 1);
    w5glow(props, 400, 600, 0.9);
    hazards.push({ id: "ash_pit0", x: 520, y: 730, w: 150, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "ash_f1", 670, 600, 480);
    hazards.push(w5spikes("ash_sp1", 800, 576, 100, 1.7, 0));
    enemies.push(w5makeEnemy("ash_e_bat1", "shadow_bat", 950, 350, 80, 120));
    w5shroom(platforms, "ash_m1", 700, 600);
    w5ledge(platforms, "ash_l1", 770, 430, 170);
    collectibles.push({ id: "ash_star1", kind: "star", x: 855, y: 395, collected: false, bobPhase: 0.3 });
    w5crooked(props, 700, 600, 0.9);
    platforms.push({ id: "ash_chalk1", x: 1180, y: 540, w: 90, h: 24, kind: "chalk", colorTheme: "birch" });
    hazards.push({ id: "ash_pit1", x: 1150, y: 730, w: 160, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "ash_f2", 1310, 600, 460);
    enemies.push(w5makeEnemy("ash_e_sp1", "folded_spider", 1500, 562, 45, 104));
    hazards.push({ id: "ash_th1", x: 1600, y: 577, w: 60, h: 23, kind: "bramble" });
    w5shroom(platforms, "ash_m2", 1330, 600);
    w5ledge(platforms, "ash_l2", 1410, 425, 180, [1530, 425]);
    collectibles.push({ id: "ash_seal1", kind: "seal", x: 1500, y: 390, collected: false, bobPhase: 1.1 });
    w5crooked(props, 1450, 600, 1.1);
    w5storm(props, 400, 110, 1);
    hazards.push({ id: "ash_pit2", x: 1770, y: 730, w: 160, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_mv1", x: 1830, y: 585, w: 110, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 55, moveSpeed: 1.5, movePhase: 0, originX: 1830, originY: 585, hasTape: true });
    w5ground(platforms, "ash_f3", 1980, 600, 460);
    enemies.push(w5makeEnemy("ash_e_mud1", "mud_blob", 2100, 562, 40, 92));
    enemies.push(w5makeEnemy("ash_e_mud2", "mud_blob", 2300, 562, 40, 96));
    hazards.push(w5spikes("ash_sp3", 2200, 576, 90, 1.9, 0.5));
    w5shroom(platforms, "ash_m3", 2000, 600);
    w5ledge(platforms, "ash_l3", 2080, 430, 180);
    collectibles.push({ id: "ash_star3", kind: "star", x: 2170, y: 395, collected: false, bobPhase: 1.9 });
    w5crooked(props, 2150, 600, 1);
    w5lamp(props, 2400, 600);
    hazards.push({ id: "ash_pit3", x: 2440, y: 730, w: 160, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_fold1", x: 2450, y: 570, w: 100, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    w5ground(platforms, "ash_f4", 2600, 600, 500);
    enemies.push(w5makeEnemy("ash_e_crow4", "paper_crow", 2800, 380, 90, 132));
    enemies.push(w5makeEnemy("ash_e_bat4", "shadow_bat", 2950, 340, 85, 128));
    w5shroom(platforms, "ash_m4", 2630, 600);
    w5ledge(platforms, "ash_l4", 2710, 430, 180);
    collectibles.push({ id: "ash_seal2", kind: "seal", x: 2800, y: 395, collected: false, bobPhase: 0.7 });
    falling.push(w5rock("ash_rock4", 2900, 600, 3.2, 1));
    w5crooked(props, 2750, 600, 1.15);
    w5storm(props, 1200, 90, 1.1);
    hazards.push({ id: "ash_pit4", x: 3100, y: 730, w: 180, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_chalk2", x: 3110, y: 540, w: 90, h: 24, kind: "chalk", colorTheme: "birch", sketch: true, altX: 3110, altY: 490 });
    w5ground(platforms, "ash_f5", 3280, 600, 480);
    hazards.push(w5spikes("ash_sp5", 3400, 576, 100, 1.6, 0.3));
    enemies.push(w5makeEnemy("ash_e_sp5", "folded_spider", 3550, 562, 42, 108));
    enemies.push(w5makeEnemy("ash_e_bat5", "shadow_bat", 3620, 350, 80, 130));
    w5shroom(platforms, "ash_m5", 3310, 600);
    w5ledge(platforms, "ash_l5", 3390, 430, 170);
    collectibles.push({ id: "ash_star5", kind: "star", x: 3475, y: 395, collected: false, bobPhase: 2.6 });
    w5crooked(props, 3450, 600, 1);
    hazards.push({ id: "ash_pit5", x: 3760, y: 730, w: 180, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_mv2", x: 3770, y: 580, w: 110, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "x", moveRange: 60, moveSpeed: 1.6, movePhase: 1, originX: 3770, originY: 580, hasTape: true });
    w5ground(platforms, "ash_f6", 3940, 600, 500);
    enemies.push(w5makeEnemy("ash_e_mud6a", "mud_blob", 4100, 562, 38, 100));
    enemies.push(w5makeEnemy("ash_e_mud6b", "mud_blob", 4300, 562, 38, 104));
    w5shroom(platforms, "ash_m6", 3970, 600);
    w5ledge(platforms, "ash_l6", 4050, 420, 190, [3960, 420]);
    collectibles.push({ id: "ash_pc", kind: "postcard", postcardId: "pc_char1", x: 4145, y: 372, collected: false, bobPhase: 0.4 });
    w5glow(props, 4200, 600, 1);
    w5storm(props, 2000, 120, 0.9);
    hazards.push({ id: "ash_pit6", x: 4440, y: 730, w: 180, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_fold2", x: 4450, y: 570, w: 100, h: 25, kind: "folding", colorTheme: "birch", foldState: "solid", foldTimer: 0, foldAngle: 0, hasTape: true });
    w5ground(platforms, "ash_f7", 4620, 600, 520);
    enemies.push(w5makeEnemy("ash_e_crow7a", "paper_crow", 4800, 360, 85, 134));
    enemies.push(w5makeEnemy("ash_e_crow7b", "paper_crow", 4980, 300, 85, 138));
    enemies.push(w5makeEnemy("ash_e_sp7", "folded_spider", 4900, 562, 40, 112));
    w5shroom(platforms, "ash_m7", 4650, 600);
    w5ledge(platforms, "ash_l7", 4730, 430, 170);
    collectibles.push({ id: "ash_star7", kind: "star", x: 4815, y: 395, collected: false, bobPhase: 3.4 });
    falling.push(w5rock("ash_rock7", 5000, 600, 3, 1.5));
    w5crooked(props, 4780, 600, 1.2);
    w5lamp(props, 5100, 600);
    hazards.push({ id: "ash_pit7", x: 5140, y: 730, w: 160, h: 65, kind: "ink_puddle" });
    platforms.push({ id: "ash_chalk3", x: 5150, y: 540, w: 90, h: 24, kind: "chalk", colorTheme: "birch" });
    w5ground(platforms, "ash_f8", 5320, 600, 580);
    enemies.push(w5makeEnemy("ash_e_bat8", "shadow_bat", 5550, 340, 90, 136));
    enemies.push(w5makeEnemy("ash_e_sp8", "folded_spider", 5650, 562, 40, 116));
    collectibles.push({ id: "ash_star8", kind: "star", x: 5500, y: 500, collected: false, bobPhase: 4 });
    w5storm(props, 2800, 100, 1.2);
    w5storm(props, 3600, 130, 1);
    w5storm(props, 4400, 95, 1.1);
    w5storm(props, 5200, 125, 0.9);
    props.push({ kind: "hanging_moon", x: 1000, y: 120, scale: 0.9, layer: "far", stringLen: 150 });
    props.push({ kind: "hanging_star", x: 3000, y: 100, scale: 0.8, layer: "far", stringLen: 120 });
    props.push({ kind: "hanging_star", x: 5000, y: 110, scale: 0.85, layer: "far", stringLen: 130 });
    return {
      index: 13, worldIndex: 4, stageInWorld: 1,
      roman: "Мир V / Уровень 1",
      title: "Угольная опушка",
      subtitle: "Серый макет ведьмы: ветер, туман и живые тени",
      worldWidth: 6600, worldHeight: 860,
      spawnX: 70, spawnY: 520,
      skyTop: "#141417", skyBottom: "#3a3a40",
      ambientTint: "rgba(40, 40, 46, 0.2)",
      fog: true, charcoal: true, wind: true, redraw: true,
      falling,
      sealsRequired: 2,
      introDialogueId: "ch5_ash_intro",
      platforms, windDrafts: [], hazards, enemies, collectibles, npcs: [],
      checkpoints: [
        { id: "ash_cp1", x: 1370, y: 600, activated: false, name: "Почерневший пень" },
        { id: "ash_cp2", x: 2660, y: 600, activated: false, name: "Пепельный привал" }
      ],
      portal: { x: 5750, y: 482, w: 96, h: 118, label: "В Перепутанные тропы" },
      props
    };
  }

  function buildCharTrails() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const falling = [];
    // Hub
    w5ground(platforms, "tra_hub", 2200, 600, 700);
    props.push({ kind: "signpost", x: 2330, y: 600, scale: 0.9, layer: "play", text: "Три тропы — три Знака" });
    w5lamp(props, 2260, 600);
    w5shroom(platforms, "tra_hub_m", 2750, 600);
    w5crooked(props, 2650, 600, 1.1);
    w5storm(props, 600, 110, 1);
    w5storm(props, 1400, 95, 1.1);
    w5storm(props, 2200, 120, 0.9);
    w5storm(props, 3000, 100, 1.2);
    w5storm(props, 3800, 115, 1);
    w5storm(props, 4600, 105, 1.1);
    // West branch
    w5ground(platforms, "tra_w1", 1500, 600, 600);
    hazards.push(w5spikes("tra_wsp", 1700, 576, 90, 1.7, 0.2));
    enemies.push(w5makeEnemy("tra_e_wsp", "folded_spider", 1900, 562, 42, 106));
    hazards.push({ id: "tra_pit_w0", x: 2100, y: 730, w: 100, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "tra_w2", 750, 600, 650);
    enemies.push(w5makeEnemy("tra_e_wb1", "shadow_bat", 950, 360, 85, 124));
    enemies.push(w5makeEnemy("tra_e_wb2", "shadow_bat", 1200, 300, 85, 128));
    w5shroom(platforms, "tra_w_m", 800, 600);
    w5ledge(platforms, "tra_w_l", 880, 425, 180, [990, 425]);
    collectibles.push({ id: "tra_seal_w", kind: "seal", x: 970, y: 390, collected: false, bobPhase: 1.1 });
    hazards.push({ id: "tra_pit_w1", x: 1400, y: 730, w: 100, h: 65, kind: "ink_puddle" });
    w5crooked(props, 900, 600, 1);
    w5crooked(props, 1650, 600, 1.15);
    // East branch
    w5ground(platforms, "tra_e1", 3000, 600, 500);
    hazards.push({ id: "tra_mud_e1", x: 3200, y: 574, w: 90, h: 62, kind: "mud" });
    enemies.push(w5makeEnemy("tra_e_eb", "mud_blob", 3350, 562, 36, 98));
    hazards.push({ id: "tra_pit_e0", x: 2900, y: 730, w: 100, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "tra_e2", 3600, 600, 700);
    hazards.push(w5spikes("tra_esp", 3900, 576, 100, 1.6, 0.6));
    enemies.push(w5makeEnemy("tra_e_ec", "paper_crow", 4050, 360, 85, 132));
    w5shroom(platforms, "tra_e_m", 3630, 600);
    w5ledge(platforms, "tra_e_l", 3710, 425, 180, [3820, 425]);
    collectibles.push({ id: "tra_seal_e", kind: "seal", x: 3800, y: 390, collected: false, bobPhase: 0.7 });
    hazards.push({ id: "tra_pit_e1", x: 3500, y: 730, w: 100, h: 65, kind: "ink_puddle" });
    w5crooked(props, 3750, 600, 1.05);
    w5lamp(props, 4250, 600);
    // Dead-end reward nook
    w5ground(platforms, "tra_e3", 4400, 600, 500);
    enemies.push(w5makeEnemy("tra_e_nb", "shadow_bat", 4650, 340, 80, 130));
    enemies.push(w5makeEnemy("tra_e_ns", "folded_spider", 4700, 562, 38, 110));
    collectibles.push({ id: "tra_star_e", kind: "star", x: 4650, y: 500, collected: false, bobPhase: 2.2 });
    hazards.push({ id: "tra_pit_e2", x: 4300, y: 730, w: 100, h: 65, kind: "ink_puddle" });
    // North route from the hub
    w5ledge(platforms, "tra_n_mid", 2580, 430, 190, [2580, 385]);
    platforms.push({ id: "tra_lift", x: 2820, y: 335, w: 110, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "y", moveRange: 85, moveSpeed: 1.4, movePhase: 0, originX: 2820, originY: 335, hasTape: true });
    w5ledge(platforms, "tra_n_top", 2000, 300, 400, [2000, 255]);
    collectibles.push({ id: "tra_seal_n", kind: "seal", x: 2200, y: 265, collected: false, bobPhase: 1.9 });
    collectibles.push({ id: "tra_star_n", kind: "star", x: 2320, y: 265, collected: false, bobPhase: 2.6 });
    enemies.push(w5makeEnemy("tra_e_nb1", "shadow_bat", 2150, 180, 90, 126));
    enemies.push(w5makeEnemy("tra_e_nb2", "paper_crow", 2350, 160, 90, 130));
    falling.push(w5rock("tra_rock_hub", 2500, 600, 4.2, 1.2));
    falling.push(w5rock("tra_rock_e", 3950, 600, 3.6, 2));
    collectibles.push({ id: "tra_star_hub", kind: "star", x: 2450, y: 500, collected: false, bobPhase: 0.4 });
    props.push({ kind: "hanging_moon", x: 1800, y: 120, scale: 0.85, layer: "far", stringLen: 140 });
    return {
      index: 14, worldIndex: 4, stageInWorld: 2,
      roman: "Мир V / Уровень 2",
      title: "Перепутанные тропы",
      subtitle: "Три тропы, три Знака — порядок выбираешь ты",
      worldWidth: 5600, worldHeight: 860,
      spawnX: 2450, spawnY: 520,
      skyTop: "#121316", skyBottom: "#38383e",
      ambientTint: "rgba(40, 40, 46, 0.22)",
      fog: true, charcoal: true, wind: true, redraw: true,
      falling,
      sealsRequired: 3,
      introDialogueId: "ch5_trails_intro",
      platforms, windDrafts: [], hazards, enemies, collectibles, npcs: [],
      checkpoints: [
        { id: "tra_cp1", x: 2260, y: 600, activated: false, name: "Развилка" },
        { id: "tra_cp2", x: 3650, y: 600, activated: false, name: "Восточная тропа" }
      ],
      portal: { x: 2520, y: 482, w: 96, h: 118, label: "К Лестнице наизнанку" },
      props
    };
  }

  function buildCharStairs() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const falling = [];
    // Bottom route left -> right
    w5ground(platforms, "st_f0", 0, 600, 600);
    props.push({ kind: "signpost", x: 250, y: 600, scale: 0.9, layer: "play", text: "Выход — наверху слева" });
    w5lamp(props, 120, 600);
    hazards.push({ id: "st_pit0", x: 600, y: 730, w: 150, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "st_f1", 750, 600, 600);
    hazards.push(w5spikes("st_sp1", 950, 576, 90, 1.7, 0));
    enemies.push(w5makeEnemy("st_e_sp1", "folded_spider", 1100, 562, 42, 108));
    w5crooked(props, 850, 600, 1);
    hazards.push({ id: "st_pit1", x: 1350, y: 730, w: 150, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "st_f2", 1500, 600, 600);
    enemies.push(w5makeEnemy("st_e_b2a", "shadow_bat", 1700, 360, 85, 128));
    enemies.push(w5makeEnemy("st_e_m2", "mud_blob", 1900, 562, 38, 100));
    w5crooked(props, 1650, 600, 1.1);
    hazards.push({ id: "st_pit2", x: 2100, y: 730, w: 150, h: 65, kind: "ink_puddle" });
    w5ground(platforms, "st_f3", 2250, 600, 650);
    enemies.push(w5makeEnemy("st_e_c3", "paper_crow", 2600, 360, 85, 132));
    hazards.push(w5spikes("st_sp3", 2700, 576, 90, 1.6, 0.4));
    w5shroom(platforms, "st_m3", 2280, 600);
    w5ledge(platforms, "st_l3", 2360, 425, 180);
    collectibles.push({ id: "st_seal1", kind: "seal", x: 2450, y: 390, collected: false, bobPhase: 1.1 });
    w5lamp(props, 2850, 600);
    // Climb at the right edge
    w5ground(platforms, "st_climb", 2900, 600, 500);
    w5shroom(platforms, "st_mc", 2950, 600);
    w5ledge(platforms, "st_lc", 3050, 430, 170, [3050, 385]);
    platforms.push({ id: "st_lift", x: 3260, y: 330, w: 110, h: 26, kind: "moving", colorTheme: "birch", moveAxis: "y", moveRange: 90, moveSpeed: 1.5, movePhase: 0, originX: 3260, originY: 330, hasTape: true });
    w5ledge(platforms, "st_top0", 3150, 220, 400);
    enemies.push(w5makeEnemy("st_e_tb", "shadow_bat", 3300, 130, 80, 128));
    w5storm(props, 600, 110, 1);
    w5storm(props, 1400, 95, 1.1);
    w5storm(props, 2200, 120, 0.9);
    w5storm(props, 3000, 100, 1.2);
    // Top traverse right -> left across lantern-lit chalk
    let ci = 0;
    for (let x = 3000; x >= 350; x -= 150) {
      const y = 190 + (ci % 2 === 0 ? 0 : 26);
      const p = { id: "st_chalk_" + ci, x, y, w: 110, h: 24, kind: "chalk", colorTheme: "birch" };
      if (ci % 6 === 2) { p.sketch = true; p.altX = x; p.altY = y - 45; }
      platforms.push(p);
      ci++;
    }
    collectibles.push({ id: "st_seal2", kind: "seal", x: 1600, y: 150, collected: false, bobPhase: 0.7 });
    collectibles.push({ id: "st_seal3", kind: "seal", x: 700, y: 150, collected: false, bobPhase: 1.9 });
    collectibles.push({ id: "st_star_top", kind: "star", x: 2300, y: 145, collected: false, bobPhase: 2.6 });
    enemies.push(w5makeEnemy("st_e_tb1", "shadow_bat", 2400, 100, 90, 132));
    enemies.push(w5makeEnemy("st_e_tb2", "shadow_bat", 1200, 100, 90, 136));
    enemies.push(w5makeEnemy("st_e_tc", "paper_crow", 1800, 90, 100, 138));
    falling.push(w5rock("st_rock1", 2000, 200, 5, 2));
    falling.push(w5rock("st_rock2", 1000, 200, 5.5, 3));
    // Portal ground, top-left
    w5ground(platforms, "st_exit", 150, 220, 300);
    w5lamp(props, 200, 220);
    props.push({ kind: "hanging_star", x: 1500, y: 100, scale: 0.8, layer: "far", stringLen: 120 });
    return {
      index: 15, worldIndex: 4, stageInWorld: 3,
      roman: "Мир V / Уровень 3",
      title: "Лестница наизнанку",
      subtitle: "Направо по низу, наверх — и налево по меловым мостам",
      worldWidth: 5400, worldHeight: 860,
      spawnX: 70, spawnY: 520,
      skyTop: "#101114", skyBottom: "#36363c",
      ambientTint: "rgba(40, 40, 46, 0.22)",
      fog: true, charcoal: true, wind: true, redraw: true,
      falling,
      sealsRequired: 3,
      introDialogueId: "ch5_stairs_intro",
      platforms, windDrafts: [], hazards, enemies, collectibles, npcs: [],
      checkpoints: [
        { id: "st_cp1", x: 2300, y: 600, activated: false, name: "Подножие лестницы" },
        { id: "st_cp2", x: 3200, y: 220, activated: false, name: "Верхняя площадка" }
      ],
      portal: { x: 250, y: 102, w: 96, h: 118, label: "К метле ведьмы" },
      props
    };
  }

  function buildBroomFlight() {
    const obstacles = [];
    const lanes = [150, 330, 500, 240, 410, 570, 290, 180, 450];
    const gapCenters = [230, 380, 480, 300, 420, 190, 350, 500];
    for (let i = 0; i < 30; i++) {
      const x = 820 + i * 340;
      const y = lanes[i % lanes.length];
      const phase = i * 0.77;
      if (i % 7 === 2 || i % 7 === 6) {
        const gapY = gapCenters[i % gapCenters.length];
        const amp = i < 8 ? 0 : 24 + (i % 3) * 12;
        obstacles.push({ id: "broom_gate_top_" + i, kind: "scissor_gate", x, y: -80, w: 58, h: gapY - 35, amplitude: amp, frequency: 1.1, phase });
        obstacles.push({ id: "broom_gate_bottom_" + i, kind: "scissor_gate", x, y: gapY + 175, w: 58, h: 660 - gapY, amplitude: amp, frequency: 1.1, phase });
      } else if (i % 7 === 0 || i % 7 === 5) {
        obstacles.push({ id: "broom_flock_" + i, kind: "bird_flock", x, y, w: 132, h: 66, amplitude: 70 + (i % 3) * 13, frequency: 1.4 + i % 4 * 0.18, phase, driftX: 24 });
      } else if (i % 7 === 3) {
        obstacles.push({ id: "broom_cloud_" + i, kind: "ink_cloud", x, y, w: 150, h: 96, amplitude: 60, frequency: 1.2, phase, driftX: 18 });
      } else {
        obstacles.push({ id: "broom_branch_" + i, kind: "branch", x, y: i % 2 ? 85 : 600, w: 190, h: 48, amplitude: 22, frequency: 0.85, phase });
      }
    }
    const collectibles = [];
    for (let i = 0; i < 9; i++) {
      collectibles.push({ id: "broom_star_" + i, kind: "star", x: 1150 + i * 1120, y: lanes[(i * 2 + 1) % lanes.length] - 38, collected: false, bobPhase: i * 0.63 });
    }
    collectibles.push({ id: "broom_postcard", kind: "postcard", postcardId: "pc_char2", x: 5900, y: 105, collected: false, bobPhase: 0.8 });
    const props = [];
    for (let i = 0; i < 14; i++) {
      props.push({ kind: "storm_cloud", x: 300 + i * 820, y: 110 + (i % 3) * 90, scale: 0.85 + (i % 3) * 0.15, layer: "far" });
      if (i % 3 === 0) props.push({ kind: "hanging_star", x: 640 + i * 820, y: 100, scale: 0.8, layer: "far", stringLen: 120 });
    }
    return {
      index: 16, worldIndex: 4, stageInWorld: 4,
      roman: "Мир V / Полёт",
      title: "Метла ведьмы",
      subtitle: "Весь уровень — полёт на метле сквозь угольное небо",
      worldWidth: 11800, worldHeight: 880,
      spawnX: 110, spawnY: 330,
      skyTop: "#101013", skyBottom: "#33333a",
      ambientTint: "rgba(44, 44, 52, 0.2)",
      flight: true, broom: true, fog: true, charcoal: true, wind: true,
      flightObstacles: obstacles,
      sealsRequired: 0,
      introDialogueId: "ch5_broom_intro",
      platforms: [{ id: "broom_valley", x: -300, y: 715, w: 12700, h: 180, kind: "ground", colorTheme: "bark", hasGrass: false }],
      windDrafts: [
        { id: "broom_lift_1", x: 2500, y: 170, w: 360, h: 460, strength: 500, active: true, bellowsPhase: 0 },
        { id: "broom_lift_2", x: 6600, y: 190, w: 350, h: 440, strength: 500, active: true, bellowsPhase: 1.4 },
        { id: "broom_lift_3", x: 9600, y: 180, w: 330, h: 450, strength: 500, active: true, bellowsPhase: 2.4 }
      ],
      hazards: [], enemies: [], collectibles, npcs: [], checkpoints: [], props
    };
  }

  function buildWitchLair() {
    const platforms = [];
    const hazards = [];
    const enemies = [];
    const collectibles = [];
    const props = [];
    const falling = [];
    w5ground(platforms, "wl_run", 0, 600, 1000);
    props.push({ kind: "signpost", x: 350, y: 600, scale: 0.9, layer: "play", text: "Логово Ведьмы →" });
    w5lamp(props, 150, 600);
    enemies.push(w5makeEnemy("wl_e_bat", "shadow_bat", 600, 380, 90, 132));
    const arenaX = 1000;
    const arenaWidth = 1860;
    const floorY = 600;
    platforms.push({ id: "wl_arena_floor", x: arenaX, y: floorY, w: arenaWidth + 40, h: 260, kind: "stage", colorTheme: "bark", hasTape: true, hasBrads: true });
    const ledges = [[250, 475, 200, 370], [560, 400, 200, 0], [900, 475, 200, 780], [1150, 400, 200, 0]];
    for (const [offset, y, width, alt] of ledges) {
      const p = { id: "wl_ledge_" + offset, x: arenaX + offset, y, w: width, h: 28, kind: "stage", colorTheme: "birch", hasTape: true, hasBrads: true };
      if (alt) { p.sketch = true; p.altX = arenaX + alt; p.altY = y; }
      platforms.push(p);
    }
    platforms.push({ id: "wl_m1", x: arenaX + 150, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
    platforms.push({ id: "wl_m2", x: arenaX + 1500, y: floorY - 46, w: 84, h: 46, kind: "mushroom" });
    platforms.push({ id: "wl_chalk", x: arenaX + 700, y: 325, w: 150, h: 26, kind: "chalk", colorTheme: "birch" });
    falling.push(w5rock("wl_rock1", arenaX + 400, floorY, 4.5, 1.2));
    falling.push(w5rock("wl_rock2", arenaX + 1300, floorY, 5, 2.4));
    enemies.push(w5makeEnemy("wl_e_b1", "shadow_bat", arenaX + 500, 340, 100, 130));
    enemies.push(w5makeEnemy("wl_e_b2", "shadow_bat", arenaX + 1200, 300, 100, 134));
    for (let i = 0; i < 6; i++) {
      w5storm(props, arenaX + 100 + i * 320, 105 + (i % 3) * 40, 1 + (i % 2) * 0.2);
      if (i % 2 === 0) w5lamp(props, arenaX + 160 + i * 320, floorY);
      if (i % 3 === 0) w5glow(props, arenaX + 260 + i * 300, floorY, 0.9);
    }
    props.push({ kind: "hanging_moon", x: arenaX + 700, y: 110, scale: 1, layer: "far", stringLen: 150 });
    collectibles.push({ id: "wl_star1", kind: "star", x: arenaX + 400, y: 420, collected: false, bobPhase: 0.5 });
    collectibles.push({ id: "wl_star2", kind: "star", x: arenaX + 1300, y: 340, collected: false, bobPhase: 1.4 });
    return {
      index: 17, worldIndex: 4, stageInWorld: 5,
      roman: "Мир V / Финал",
      title: "Логово Ведьмы",
      subtitle: "Зажги шесть узелков на шали — и выберись из макета",
      worldWidth: arenaX + arenaWidth + 40, worldHeight: 860,
      spawnX: 70, spawnY: 520,
      skyTop: "#0e0e12", skyBottom: "#2e2e36",
      ambientTint: "rgba(60, 40, 80, 0.22)",
      fog: true, charcoal: true, wind: true, redraw: true,
      falling,
      sealsRequired: 0,
      introDialogueId: undefined,
      platforms, windDrafts: [], hazards, enemies, collectibles, npcs: [],
      checkpoints: [{ id: "wl_cp", x: 850, y: 600, activated: false, name: "Порог логова" }],
      props,
      hasBoss: true,
      bossKind: "witch",
      bossArena: { x: arenaX, width: arenaWidth, groundY: floorY },
      bossIntroDialogueId: "boss_witch_intro",
      bossVictoryDialogueId: "boss_witch_win"
    };
  }


  function createChapters() {
    return [
      buildLevel1(),
      buildLevel2(),
      buildLevel3(),
      buildParagliderLevel(),
      buildLevel4(),
      buildUnfinishedLevel(),
      buildLevel5Vertical(),
      buildLevel6Night(),
      buildYagaForestLevel(),
      buildDungeonLevel(),
      buildLevel7(),
      buildLevel8Final(),
      buildBurningParkourLevel(),
      buildCharAsh(),
      buildCharTrails(),
      buildCharStairs(),
      buildBroomFlight(),
      buildWitchLair()
    ].map((chapter, index) => ({ ...chapter, index }));
  }

  // src/game/cardboardTextures.ts
  function seededRand(seed) {
    let s = seed;
    return () => {
      s = s * 16807 % 2147483647;
      return (s - 1) / 2147483646;
    };
  }
  function makeKraftCanvas(baseHex, ribColor, fleckColor, paintHex, paintAlpha = 0.72, seed = 1337) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const rand = seededRand(seed);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 7) {
      ctx.fillStyle = ribColor;
      ctx.fillRect(0, y, 128, 2.5);
      ctx.fillStyle = "rgba(255, 245, 224, 0.08)";
      ctx.fillRect(0, y + 2.5, 128, 1.5);
    }
    for (let i = 0; i < 160; i++) {
      const x = rand() * 128;
      const y = rand() * 128;
      const len = 3 + rand() * 10;
      const ang = (rand() - 0.5) * 0.7;
      ctx.strokeStyle = rand() > 0.35 ? fleckColor : "rgba(255,240,210,0.16)";
      ctx.lineWidth = 0.7 + rand() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = fleckColor;
      ctx.fillRect(rand() * 128, rand() * 128, 1.3, 1.3);
    }
    if (paintHex) {
      ctx.save();
      ctx.globalAlpha = paintAlpha;
      ctx.fillStyle = paintHex;
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 34; i++) {
        ctx.fillStyle = rand() > 0.5 ? "rgba(255,250,235,0.1)" : "rgba(35,20,10,0.09)";
        const bx = rand() * 128;
        const by = rand() * 128;
        ctx.fillRect(bx, by, 18 + rand() * 34, 2 + rand() * 4);
      }
      ctx.restore();
    }
    return c;
  }
  function makeCorrugatedEdgeCanvas() {
    const c = document.createElement("canvas");
    c.width = 24;
    c.height = 24;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#734f2d";
    ctx.fillRect(0, 0, 24, 24);
    ctx.fillStyle = "#472d16";
    for (let y = 1; y < 24; y += 6) {
      ctx.beginPath();
      ctx.ellipse(6, y + 2, 4, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(18, y + 2, 4, 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#9c7148";
    ctx.lineWidth = 1;
    for (let y = 0; y < 24; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(24, y);
      ctx.stroke();
    }
    return c;
  }
  var cachedPalette = null;
  function getCardboardPalette(ctx) {
    if (cachedPalette) return cachedPalette;
    const pat = (canvas) => ctx.createPattern(canvas, "repeat");
    cachedPalette = {
      kraftLight: pat(makeKraftCanvas("#d8b88c", "rgba(110,74,38,0.08)", "rgba(84,52,24,0.16)", void 0, 0, 101)),
      kraftMid: pat(makeKraftCanvas("#c39b6b", "rgba(94,61,30,0.11)", "rgba(72,44,19,0.2)", void 0, 0, 202)),
      kraftDark: pat(makeKraftCanvas("#9b7247", "rgba(65,40,18,0.14)", "rgba(52,31,13,0.25)", void 0, 0, 303)),
      corrugatedEdge: pat(makeCorrugatedEdgeCanvas()),
      mossGreen: pat(makeKraftCanvas("#c39b6b", "rgba(88,58,28,0.1)", "rgba(68,42,19,0.18)", "#5e8850", 0.72, 404)),
      marshTeal: pat(makeKraftCanvas("#b89165", "rgba(80,55,28,0.1)", "rgba(54,36,20,0.18)", "#3f6e6f", 0.74, 505)),
      violetPine: pat(makeKraftCanvas("#b58d64", "rgba(75,49,28,0.11)", "rgba(54,32,20,0.2)", "#59446e", 0.75, 606)),
      crimsonVelvet: pat(makeKraftCanvas("#b78b5e", "rgba(78,48,26,0.1)", "rgba(65,35,20,0.18)", "#963b3f", 0.78, 707)),
      birchCream: pat(makeKraftCanvas("#d4b489", "rgba(96,67,38,0.08)", "rgba(80,52,28,0.14)", "#f0e5ce", 0.74, 808)),
      barkBrown: pat(makeKraftCanvas("#a67c4f", "rgba(70,44,20,0.13)", "rgba(50,30,14,0.22)", "#6b472b", 0.62, 909)),
      skyGrain: pat(makeKraftCanvas("#e4d2b4", "rgba(90,65,40,0.045)", "rgba(80,55,32,0.08)", void 0, 0, 1010))
    };
    return cachedPalette;
  }
  function drawMaskingTape(ctx, x, y, w, h, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "rgba(241, 226, 189, 0.84)";
    ctx.strokeStyle = "rgba(128, 102, 65, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 2, -h / 2);
    ctx.lineTo(w / 2 - 2, -h / 2);
    ctx.lineTo(w / 2, -h / 4);
    ctx.lineTo(w / 2 - 3, 0);
    ctx.lineTo(w / 2, h / 4);
    ctx.lineTo(w / 2 - 2, h / 2);
    ctx.lineTo(-w / 2 + 2, h / 2);
    ctx.lineTo(-w / 2, h / 4);
    ctx.lineTo(-w / 2 + 3, 0);
    ctx.lineTo(-w / 2, -h / 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 250, 236, 0.28)";
    ctx.fillRect(-w / 2 + 4, -h / 2 + 2, w - 8, h * 0.35);
    ctx.restore();
  }
  function drawBrassBrad(ctx, x, y, r = 5) {
    ctx.save();
    ctx.fillStyle = "rgba(32, 18, 8, 0.4)";
    ctx.beginPath();
    ctx.arc(x + 1.5, y + 2, r, 0, Math.PI * 2);
    ctx.fill();
    const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0.5, x, y, r);
    grad.addColorStop(0, "#fff5bf");
    grad.addColorStop(0.55, "#d69d3c");
    grad.addColorStop(1, "#754b12");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#3b240b";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }
  function drawCardboardBlock(ctx, palette, x, y, w, h, fillPattern, options) {
    const thickness = options?.thickness ?? 5;
    const shadowOffset = options?.shadowOffset ?? 8;
    const radius = options?.radius ?? 6;
    const ink = options?.inkColor ?? "#2f1e12";
    const kraftBorder = options?.kraftBorder ?? true;
    ctx.save();
    if (options?.alpha !== void 0) ctx.globalAlpha = options.alpha;
    const roundedPath = (rx, ry, rw, rh, r) => {
      const cr = Math.min(r, rw / 2, rh / 2);
      ctx.beginPath();
      ctx.moveTo(rx + cr, ry);
      ctx.lineTo(rx + rw - cr, ry);
      ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + cr);
      ctx.lineTo(rx + rw, ry + rh - cr);
      ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - cr, ry + rh);
      ctx.lineTo(rx + cr, ry + rh);
      ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - cr);
      ctx.lineTo(rx, ry + cr);
      ctx.quadraticCurveTo(rx, ry, rx + cr, ry);
      ctx.closePath();
    };
    if (shadowOffset > 0) {
      ctx.fillStyle = "rgba(26, 15, 7, 0.34)";
      roundedPath(x + shadowOffset, y + shadowOffset + 2, w, h, radius);
      ctx.fill();
    }
    if (thickness > 0) {
      ctx.fillStyle = palette.corrugatedEdge || "#704b2a";
      roundedPath(x + thickness, y + thickness, w, h, radius);
      ctx.fill();
      ctx.strokeStyle = "#3c2513";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    if (kraftBorder) {
      ctx.fillStyle = palette.kraftLight || "#d5b283";
      roundedPath(x, y, w, h, radius);
      ctx.fill();
    }
    const pad = kraftBorder ? 3.5 : 0;
    ctx.fillStyle = fillPattern || palette.kraftMid || "#c49b6c";
    roundedPath(x + pad, y + pad, Math.max(2, w - pad * 2), Math.max(2, h - pad * 2), Math.max(2, radius - 2));
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    if (options?.dashed) ctx.setLineDash([7, 5]);
    roundedPath(x, y, w, h, radius);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(255, 245, 224, 0.34)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + radius, y + 1.5);
    ctx.lineTo(x + w - radius, y + 1.5);
    ctx.stroke();
    ctx.restore();
  }

  // src/game/renderer.ts
  var THREAD_HEX = {
    emerald: "#45c77e",
    gold: "#f5c242",
    crimson: "#e35656"
  };
  function renderWorld(displayCtx, viewW, viewH, state) {
    const { chapter, player, boss, time } = state;
    const aspect = viewW / Math.max(1, viewH);
    const viewWorldH = aspect < 1.15 ? 760 : 700;
    const scaledViewW = viewWorldH * aspect;
    const scaledViewH = viewWorldH;
    const bufW = viewW;
    const bufH = viewH;
    const ctx = displayCtx;
    const basePalette = getCardboardPalette(ctx);
    const palette = chapter.unfinished ? {
      ...basePalette,
      mossGreen: basePalette.kraftMid,
      marshTeal: basePalette.kraftMid,
      violetPine: basePalette.kraftMid,
      crimsonVelvet: basePalette.kraftMid
    } : basePalette;
    const scale = bufH / viewWorldH;
    const crispLabels = [];
    ctx.save();
    ctx.clearRect(0, 0, bufW, bufH);
    const skyGrad = ctx.createLinearGradient(0, 0, 0, bufH);
    skyGrad.addColorStop(0, chapter.skyTop);
    skyGrad.addColorStop(1, chapter.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, bufW, bufH);
    if (palette.skyGrain) {
      ctx.save();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = palette.skyGrain;
      ctx.fillRect(0, 0, bufW, bufH);
      ctx.restore();
    }
    if (chapter.worldIndex >= 1 || chapter.night) {
      ctx.fillStyle = chapter.night ? "#fff5cb" : "rgba(255, 240, 195, 0.55)";
      for (let i = 0; i < 36; i++) {
        const sx = Math.floor((i * 97 + Math.round(state.cameraX * 0.08)) % (bufW + 40) - 20);
        const sy = Math.floor((i * 53 + Math.round(state.cameraY * 0.05)) % (bufH * 0.72));
        const blink = Math.sin(time * 2.5 + i) > 0.2;
        if (blink) {
          ctx.beginPath();
          ctx.arc(sx + 1, sy + 1, i % 5 === 0 ? 2.2 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    const lampGrad = ctx.createRadialGradient(bufW * 0.5, -24, 24, bufW * 0.5, bufH * 0.25, bufW * 0.78);
    lampGrad.addColorStop(0, chapter.night ? "rgba(90, 110, 185, 0.14)" : "rgba(255, 224, 165, 0.28)");
    lampGrad.addColorStop(0.55, "rgba(255, 198, 128, 0.08)");
    lampGrad.addColorStop(1, "rgba(20, 10, 5, 0.36)");
    ctx.fillStyle = lampGrad;
    ctx.fillRect(0, 0, bufW, bufH);
    if (boss && boss.defeated) {
      const winGlow = ctx.createRadialGradient(bufW * 0.5, bufH * 0.45, 10, bufW * 0.5, bufH * 0.45, bufW * 0.75);
      winGlow.addColorStop(0, "rgba(255, 232, 150, 0.38)");
      winGlow.addColorStop(1, "rgba(255, 180, 100, 0)");
      ctx.fillStyle = winGlow;
      ctx.fillRect(0, 0, bufW, bufH);
    }
    ctx.save();
    ctx.scale(scale, scale);
    const verticalHillDrop = chapter.vertical ? Math.max(0, (chapter.worldHeight - 700 - state.cameraY) * 0.12) : 0;
    drawParallaxCardboardHills(ctx, palette, state.cameraX, scaledViewW, scaledViewH + verticalHillDrop, chapter.worldIndex);
    const inViewX = (x, margin = 260) => x > state.cameraX - margin && x < state.cameraX + scaledViewW + margin;
    const inViewY = (y, margin = 280) => y > state.cameraY - margin && y < state.cameraY + scaledViewH + margin;
    const inView = (x, y, mx = 260, my = 280) => inViewX(x, mx) && inViewY(y, my);
    ctx.save();
    ctx.translate(-state.cameraX * 0.35 + state.shakeX * 0.3, -state.cameraY * (chapter.vertical ? 0.65 : 0.2) + state.shakeY * 0.3);
    for (const prop2 of chapter.props) {
      if (prop2.layer === "far" && prop2.x > state.cameraX * 0.35 - 250 && prop2.x < state.cameraX * 0.35 + scaledViewW + 250) {
        drawSceneryProp(ctx, palette, prop2, time, boss);
      }
    }
    ctx.restore();
    ctx.save();
    ctx.translate(-state.cameraX + state.shakeX, -state.cameraY + state.shakeY);
    if (chapter.well && state.wellDark) {
      drawWellShaft(ctx, chapter.well, time);
    }
    for (const prop2 of chapter.props) {
      if (prop2.layer === "mid" && inView(prop2.x, prop2.y, 350, 380)) {
        drawSceneryProp(ctx, palette, prop2, time, boss);
      }
    }
    for (const wd of chapter.windDrafts) {
      if (inView(wd.x, wd.y + wd.h / 2, 220, wd.h + 150)) {
        drawWindBellows(ctx, palette, wd, time);
      }
    }
    for (const plat of chapter.platforms) {
      if (plat.x + plat.w > state.cameraX - 180 && plat.x < state.cameraX + scaledViewW + 180 && plat.y + plat.h > state.cameraY - 180 && plat.y < state.cameraY + scaledViewH + 180) {
        drawPlatform(ctx, palette, plat, time, player);
      }
    }
    if (chapter.falling) {
      for (const r of chapter.falling) {
        if (r.state !== "broken" && inView(r.x, r.y, 120, 120)) drawFallingRock(ctx, palette, r, time);
      }
    }
    if (state.boulderVisible && chapter.boulder) {
      drawBoulder(ctx, palette, state.boulderX, chapter.boulder.floorY, state.boulderRot);
    }
    for (const hz of chapter.hazards) {
      if (hz.x + hz.w > state.cameraX - 80 && inView(hz.x, hz.y, 180, 140)) {
        drawHazard(ctx, palette, hz, time);
      }
    }
    if (chapter.flight) {
      for (const obstacle of chapter.flightObstacles ?? []) {
        if (inView(obstacle.x, obstacle.y, 240, 260)) drawFlightObstacle(ctx, palette, obstacle, time);
      }
    }
    if (chapter.burning) {
      const lead = state.fireX;
      const bottom = chapter.worldHeight;
      ctx.save();
      const smoke = ctx.createLinearGradient(lead - 500, 0, lead + 60, 0);
      smoke.addColorStop(0, "rgba(28, 20, 18, 0)");
      smoke.addColorStop(0.7, "rgba(30, 23, 20, 0.42)");
      smoke.addColorStop(1, "rgba(42, 27, 20, 0.68)");
      ctx.fillStyle = smoke;
      ctx.fillRect(lead - 500, 0, 560, bottom);
      ctx.fillStyle = "rgba(36, 18, 13, 0.66)";
      ctx.fillRect(state.cameraX - 100, 0, Math.max(0, lead - state.cameraX + 100), bottom);
      const flame = ctx.createLinearGradient(lead - 95, 0, lead + 20, 0);
      flame.addColorStop(0, "rgba(151, 38, 16, 0)");
      flame.addColorStop(0.55, "rgba(222, 75, 25, 0.88)");
      flame.addColorStop(0.82, "rgba(255, 154, 46, 0.95)");
      flame.addColorStop(1, "rgba(255, 233, 137, 0.95)");
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(lead - 105, bottom);
      for (let y = bottom; y >= -40; y -= 24) {
        const wobble = Math.sin(time * 5.5 + y * 0.022) * 19 + Math.cos(time * 8 + y * 0.011) * 11;
        ctx.lineTo(lead + wobble, y);
      }
      ctx.lineTo(lead - 115, -40);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 22; i++) {
        const fy = (i * 83 + time * 95) % bottom;
        const fx = lead + Math.sin(i * 2.7 + time * 6) * 28;
        const size = 14 + i % 4 * 9;
        ctx.fillStyle = i % 3 === 0 ? "#ffe17a" : i % 3 === 1 ? "#ff8e35" : "#c83e1f";
        ctx.beginPath();
        ctx.moveTo(fx - size * 0.5, fy + size);
        ctx.quadraticCurveTo(fx + Math.sin(time * 7 + i) * 12, fy - size * 0.4, fx + size * 0.5, fy + size);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      crispLabels.push({ worldX: lead + 115, worldY: 190, text: "🔥 Огонь настигает!", bg: "#3d140f" });
    }
    for (const prop2 of chapter.props) {
      if (prop2.layer === "play" && inView(prop2.x, prop2.y, 150, 180)) {
        drawSceneryProp(ctx, palette, prop2, time, boss);
        if (prop2.kind === "signpost" && prop2.text) {
          crispLabels.push({ worldX: prop2.x + 1, worldY: prop2.y - 68, text: prop2.text });
        }
      }
    }
    for (const cp of chapter.checkpoints) {
      if (inView(cp.x, cp.y, 150, 200)) drawCheckpoint(ctx, palette, cp.x, cp.y, cp.activated, time);
    }
    if (chapter.portal && inView(chapter.portal.x, chapter.portal.y, 200, 220)) {
      drawPortal(ctx, palette, chapter.portal, state.portalUnlocked, time);
      crispLabels.push({
        worldX: chapter.portal.x + chapter.portal.w / 2,
        worldY: chapter.portal.y - 31,
        text: state.portalUnlocked ? chapter.portal.label : "Нужны Знаки / Хранитель",
        bg: "#f6ebd2"
      });
    }
    if (boss) {
      drawMemoryKnots(ctx, palette, boss, time);
      for (const knot of boss.knots) {
        if (!knot.restored && boss.active && knot.activePhase <= boss.phase && inView(knot.x, knot.y, 200, 200)) {
          crispLabels.push({
            worldX: knot.x,
            worldY: knot.y - 32 + Math.sin(time * 2.8 + knot.activePhase) * 6,
            text: "Зажги Фонариком!",
            bg: "#341e12"
          });
        }
      }
      if (inView(boss.x, boss.y, 360, 360)) {
        drawGuardian(ctx, palette, boss, time);
        drawBossTelegraph(ctx, boss, time);
      }
      drawBossProjectiles(ctx, boss, time);
    }
    for (const item of chapter.collectibles) {
      if (!item.collected && inView(item.x, item.y)) {
        drawCollectible(ctx, palette, item, time);
      }
    }
    for (const npc of chapter.npcs) {
      if (npc.speakerId !== "matryona" && inView(npc.x, npc.y)) {
        drawNpc(ctx, palette, npc, time);
      }
    }
    for (const enemy2 of chapter.enemies) {
      if (!enemy2.purified && inView(enemy2.x, enemy2.y)) {
        drawEnemy(ctx, palette, enemy2, time);
      }
    }
    if (chapter.unfinished) {
      ctx.save();
      ctx.globalCompositeOperation = "saturation";
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = "#777777";
      ctx.fillRect(state.cameraX - 80, state.cameraY - 80, scaledViewW + 160, scaledViewH + 160);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = "rgba(69, 79, 69, 0.26)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([9, 7]);
      for (const plat of chapter.platforms) {
        if (plat.kind === "chalk" || !inView(plat.x, plat.y, 180, 180)) continue;
        ctx.strokeRect(plat.x - 4, plat.y - 5, plat.w + 8, plat.h + 10);
      }
      ctx.setLineDash([]);
      ctx.restore();
      crispLabels.push({ worldX: state.cameraX + scaledViewW * 0.5, worldY: state.cameraY + 58, text: "Карандашный набросок · цвет ещё не добавлен", bg: "#eee7d5" });
    }
    if (chapter.charcoal) {
      ctx.save();
      ctx.globalCompositeOperation = "saturation";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#5a5a5e";
      ctx.fillRect(state.cameraX - 80, state.cameraY - 80, scaledViewW + 160, scaledViewH + 160);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = "#101014";
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const yy = state.cameraY + (i * 211 + time * 14) % (scaledViewH + 200) - 100;
        ctx.beginPath();
        ctx.moveTo(state.cameraX - 100, yy);
        ctx.lineTo(state.cameraX + scaledViewW + 100, yy + 30);
        ctx.stroke();
      }
      ctx.restore();
      crispLabels.push({ worldX: state.cameraX + scaledViewW * 0.5, worldY: state.cameraY + 58, text: "Угольный макет ведьмы", bg: "#341e12" });
    }
    drawNastya(ctx, palette, player, time, chapter);
    for (const pulse of state.pulses) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 236, 158, ${pulse.alpha})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
      ctx.stroke();
      const grad = ctx.createRadialGradient(pulse.x, pulse.y, pulse.radius * 0.55, pulse.x, pulse.y, pulse.radius);
      grad.addColorStop(0, "rgba(255, 235, 160, 0)");
      grad.addColorStop(1, `rgba(255, 224, 128, ${pulse.alpha * 0.38})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawParticles(ctx, state.particles.filter((p) => inView(p.x, p.y, 120, 120)));
    ctx.restore();
    ctx.restore();
    if (chapter.fog) drawFog(ctx, bufW, bufH, time, state.cameraX);
    if (chapter.night || state.wellDark) drawNightMask(ctx, bufW, bufH, state, scale);
    if (state.redrawFlash > 0) {
      const ra = Math.min(1, state.redrawFlash);
      ctx.save();
      ctx.globalAlpha = 0.55 * ra;
      ctx.strokeStyle = "#9a5fc0";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(bufW / 2, bufH / 2, 70 + i * 52 + time * 30 % 52, time * 2 + i, time * 2 + i + 4.4);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    }
    drawDioramaFrame(ctx, palette, bufW, bufH, chapter.worldIndex === 3 && !chapter.fog, chapter.ambientTint);
    ctx.restore();
    displayCtx.save();
    const displayScale = viewH / viewWorldH;
    for (const lbl of crispLabels) {
      const sx = (lbl.worldX - state.cameraX + state.shakeX) * displayScale;
      const sy = (lbl.worldY - state.cameraY + state.shakeY) * displayScale;
      if (sx < -120 || sx > viewW + 120 || sy < -60 || sy > viewH + 60) continue;
      if (chapter.night && Math.hypot(lbl.worldX - (player.x + 16), lbl.worldY - (player.y + 28)) > 260) continue;
      displayCtx.save();
      displayCtx.font = "800 13px Nunito, sans-serif";
      displayCtx.textAlign = "center";
      const w = displayCtx.measureText(lbl.text).width + 16;
      displayCtx.fillStyle = lbl.bg || "#f3e1bc";
      displayCtx.strokeStyle = "#382212";
      displayCtx.lineWidth = 2;
      displayCtx.beginPath();
      displayCtx.roundRect(sx - w / 2, sy - 11, w, 21, 5);
      displayCtx.fill();
      displayCtx.stroke();
      displayCtx.fillStyle = lbl.bg === "#341e12" ? "#ffe99f" : "#2c190c";
      displayCtx.fillText(lbl.text, sx, sy + 4);
      displayCtx.restore();
    }
    if (state.activePrompt) {
      const px = (state.activePrompt.x - state.cameraX + state.shakeX) * displayScale;
      const py = (state.activePrompt.y - state.cameraY + state.shakeY) * displayScale;
      drawWorldPrompt(displayCtx, px, py, state.activePrompt.keyHint, state.activePrompt.text, time);
    }
    displayCtx.restore();
  }
  function drawFlightObstacle(ctx, palette, obstacle, time) {
    const pos = flightObstaclePosition(obstacle, time);
    ctx.save();
    ctx.translate(pos.x + obstacle.w / 2, pos.y + obstacle.h / 2);
    if (obstacle.kind === "ink_cloud") {
      const w = obstacle.w / 100;
      const h = obstacle.h / 58;
      ctx.scale(w, h);
      ctx.fillStyle = "rgba(15, 10, 23, 0.32)";
      drawCloudPath(ctx, 5, 7);
      ctx.fill();
      ctx.fillStyle = "#272337";
      ctx.strokeStyle = "#d3b78d";
      ctx.lineWidth = 2.2 / Math.max(w, h);
      drawCloudPath(ctx, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#8b7398";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(-20 + i * 21, 4, 8 + i, 0.1, 5.4);
        ctx.stroke();
      }
      ctx.fillStyle = "#fff0c1";
      ctx.beginPath();
      ctx.arc(-9, -4, 2.6, 0, Math.PI * 2);
      ctx.arc(7, -3, 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (obstacle.kind === "bird_flock") {
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate((i - 1) * 42, i === 1 ? -14 : 12);
        const flap = Math.sin(time * 11 + i * 1.9 + obstacle.phase) * 9;
        ctx.fillStyle = i === 1 ? "#352c43" : "#40354d";
        ctx.strokeStyle = "#d4b68b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-22, -4 + flap);
        ctx.lineTo(-6, 1);
        ctx.lineTo(0, -6);
        ctx.lineTo(6, 1);
        ctx.lineTo(22, -4 + flap);
        ctx.lineTo(8, 9);
        ctx.lineTo(0, 4);
        ctx.lineTo(-8, 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#e9b752";
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(8, -2);
        ctx.lineTo(0, 0);
        ctx.fill();
        ctx.restore();
      }
    } else if (obstacle.kind === "paper_balloon") {
      const sway = Math.sin(time * 1.8 + obstacle.phase) * 0.08;
      ctx.rotate(sway);
      ctx.fillStyle = "rgba(25, 17, 11, 0.24)";
      ctx.beginPath();
      ctx.ellipse(5, -13, 36, 43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = palette.crimsonVelvet || "#a75251";
      ctx.strokeStyle = "#342114";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, -17, 35, 43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#efd9a4";
      ctx.beginPath();
      ctx.moveTo(-8, -57);
      ctx.quadraticCurveTo(-19, -13, -5, 24);
      ctx.lineTo(5, 24);
      ctx.quadraticCurveTo(19, -13, 8, -57);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#e3d4b6";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-17, 15);
      ctx.lineTo(-10, 42);
      ctx.moveTo(17, 15);
      ctx.lineTo(10, 42);
      ctx.stroke();
      drawCardboardBlock(ctx, palette, -14, 39, 28, 20, palette.kraftMid, { thickness: 3, shadowOffset: 3, radius: 3 });
    } else if (obstacle.kind === "scissor_gate") {
      const w = obstacle.w;
      const h = obstacle.h;
      drawCardboardBlock(ctx, palette, -w / 2, -h / 2, w, h, palette.crimsonVelvet, { thickness: 5, shadowOffset: 7, radius: 5 });
      ctx.fillStyle = "#ddd5bf";
      ctx.strokeStyle = "#3a2415";
      ctx.lineWidth = 2;
      for (let y = -h / 2 + 22; y < h / 2 - 10; y += 48) {
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 5, y);
        ctx.lineTo(w / 2 - 5, y + 22);
        ctx.lineTo(w / 2 - 5, y + 30);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawBrassBrad(ctx, 0, -h / 2 + 12, 4);
      drawBrassBrad(ctx, 0, h / 2 - 12, 4);
    } else {
      drawCardboardBlock(ctx, palette, -obstacle.w / 2, -obstacle.h / 2, obstacle.w, obstacle.h, palette.barkBrown, { thickness: 5, shadowOffset: 7, radius: 7 });
      ctx.fillStyle = palette.mossGreen || "#557c55";
      ctx.strokeStyle = "#342114";
      ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 30 - 15, 12);
        ctx.lineTo(i * 30, -24);
        ctx.lineTo(i * 30 + 18, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function drawWellShaft(ctx, well, time) {
    const { x, width, topY, bottomY } = well;
    const left = x - 760;
    const right = x + width + 760;
    const top = topY - 780;
    const bottom = bottomY + 520;
    ctx.save();
    const rock2 = ctx.createLinearGradient(left, top, right, bottom);
    rock2.addColorStop(0, "#090c10");
    rock2.addColorStop(1, "#121820");
    ctx.fillStyle = rock2;
    ctx.fillRect(left, top, right - left, bottom - top);
    const shaft = ctx.createLinearGradient(x, 0, x + width, 0);
    shaft.addColorStop(0, "#141b22");
    shaft.addColorStop(0.42, "#24313c");
    shaft.addColorStop(1, "#141b22");
    ctx.fillStyle = shaft;
    ctx.fillRect(x, top, width, bottom - top);
    for (let y = top; y < bottom; y += 38) {
      ctx.fillStyle = "rgba(6, 10, 14, 0.34)";
      ctx.fillRect(left, y, right - left, 5);
      ctx.fillStyle = "rgba(168, 196, 214, 0.055)";
      ctx.fillRect(left, y + 5, right - left, 2);
    }
    ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const rx = x + width * (0.1 + 0.125 * i) + Math.sin(i * 2.2) * 9;
      ctx.strokeStyle = "rgba(10, 15, 20, 0.85)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rx, top);
      for (let y = top; y < bottom; y += 40) {
        ctx.lineTo(rx + Math.sin((y + i * 30) * 0.024) * 7, y);
      }
      ctx.stroke();
      if (i % 3 === 0) {
        ctx.strokeStyle = "rgba(84, 106, 82, 0.42)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(rx - 6, top);
        for (let y = top; y < bottom; y += 40) {
          ctx.lineTo(rx - 6 + Math.cos((y + i * 22) * 0.02) * 9, y);
        }
        ctx.stroke();
      }
    }
    for (const beamY of [400, 740, 1080, 1420]) {
      if (beamY < topY - 200 || beamY > bottomY + 200) continue;
      ctx.fillStyle = "#3a2a1c";
      ctx.fillRect(x - 42, beamY, width + 84, 22);
      ctx.fillStyle = "#241811";
      ctx.fillRect(x - 42, beamY + 18, width + 84, 4);
      ctx.strokeStyle = "#120c07";
      ctx.lineWidth = 2.2;
      ctx.strokeRect(x - 42, beamY, width + 84, 22);
      for (const bx of [x - 14, x + width + 14]) {
        ctx.fillStyle = "#d6a44c";
        ctx.beginPath();
        ctx.arc(bx, beamY + 11, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    const cone = ctx.createLinearGradient(0, topY - 40, 0, topY + 620);
    cone.addColorStop(0, "rgba(255, 219, 150, 0.3)");
    cone.addColorStop(1, "rgba(255, 219, 150, 0)");
    ctx.fillStyle = cone;
    ctx.fillRect(x - 30, topY - 40, width + 60, 660);
    const waterY = bottomY - 26;
    const water = ctx.createLinearGradient(0, waterY, 0, bottomY + 46);
    water.addColorStop(0, "rgba(74, 130, 150, 0.5)");
    water.addColorStop(1, "rgba(26, 62, 80, 0.72)");
    ctx.fillStyle = water;
    ctx.fillRect(left, waterY, right - left, 72);
    ctx.strokeStyle = "rgba(178, 226, 232, 0.4)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const wave = Math.sin(time * 1.2 + i * 0.8) * 5;
      ctx.beginPath();
      ctx.moveTo(left, waterY + 7 + i * 7 + wave);
      ctx.lineTo(right, waterY + 7 + i * 7 - wave);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const dx = x + width * (0.16 + 0.13 * i);
      const dy = top + (time * 180 + i * 137) % (bottom - top);
      ctx.fillStyle = "rgba(180, 226, 232, 0.42)";
      ctx.beginPath();
      ctx.ellipse(dx, dy, 2.2, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawFallingRock(ctx, palette, r, time) {
    ctx.save();
    const shake = r.state === "warning" ? Math.sin(time * 60) * 3 : 0;
    ctx.translate(r.x + shake, r.y);
    drawCardboardBlock(ctx, palette, -17, 0, 34, 36, palette.kraftDark, {
      thickness: 4,
      shadowOffset: r.state === "falling" ? 3 : 6,
      radius: 7
    });
    ctx.strokeStyle = "#1b1714";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, 12);
    ctx.lineTo(-2, 20);
    ctx.lineTo(8, 13);
    ctx.stroke();
    ctx.strokeStyle = "rgba(232, 218, 190, 0.45)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (r.state === "falling") {
      ctx.moveTo(-10, -6);
      ctx.lineTo(-10, -40);
      ctx.moveTo(10, -6);
      ctx.lineTo(10, -32);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -30);
    }
    ctx.stroke();
    ctx.restore();
  }
  function drawFog(ctx, width, height, time, cameraX) {
    ctx.save();
    const span = width + 520;
    for (let i = 0; i < 4; i++) {
      const y = height * (0.44 + i * 0.14) + Math.sin(time * 0.4 + i * 1.7) * 14;
      const x = -((cameraX * (0.12 + i * 0.05) + time * (9 + i * 6)) % span + span) % span;
      const band = ctx.createLinearGradient(0, y - 72, 0, y + 72);
      band.addColorStop(0, "rgba(120, 132, 124, 0)");
      band.addColorStop(0.5, `rgba(128, 140, 132, ${0.17 + i * 0.035})`);
      band.addColorStop(1, "rgba(120, 132, 124, 0)");
      ctx.fillStyle = band;
      for (let k = 0; k < 3; k++) ctx.fillRect(x + k * span, y - 72, span, 144);
    }
    ctx.restore();
  }
  function drawBoulder(ctx, palette, x, floorY, rot) {
    ctx.save();
    ctx.translate(x, floorY - 92);
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(6, 92, 70, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(rot);
    ctx.fillStyle = "#5a4a3a";
    ctx.beginPath();
    ctx.arc(5, 5, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.kraftMid || "#b89468";
    ctx.strokeStyle = "#1d1610";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(60, 40, 20, 0.5)";
    ctx.lineWidth = 3;
    for (const r of [30, 58]) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.3, 5.2);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
      ctx.lineTo(Math.cos(a + 0.3) * 84, Math.sin(a + 0.3) * 84);
      ctx.stroke();
    }
    drawBrassBrad(ctx, 0, 0, 9);
    ctx.restore();
  }
  function drawEggGame(ctx, viewW, viewH, game) {
    const scale = Math.min(viewW / 1100, viewH / 700);
    ctx.save();
    ctx.fillStyle = "rgba(8, 6, 5, 0.86)";
    ctx.fillRect(0, 0, viewW, viewH);
    ctx.translate((viewW - 1100 * scale) / 2, (viewH - 700 * scale) / 2);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#2b1f17";
    ctx.fillRect(0, 0, 1100, 700);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    ctx.lineWidth = 3;
    for (let x = 0; x <= 1100; x += 55) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 700);
      ctx.stroke();
    }
    ctx.fillStyle = "#4a3524";
    ctx.fillRect(0, EGG_FLOOR + 26, 1100, 700 - EGG_FLOOR - 26);
    ctx.strokeStyle = "#1c130d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, EGG_FLOOR + 26);
    ctx.lineTo(1100, EGG_FLOOR + 26);
    ctx.stroke();
    for (const cx of EGG_CHUTES) {
      ctx.fillStyle = "#6b4a2c";
      ctx.strokeStyle = "#1c130d";
      ctx.lineWidth = 2.5;
      ctx.fillRect(cx - 42, 150, 84, 16);
      ctx.strokeRect(cx - 42, 150, 84, 16);
      ctx.fillStyle = "#3d2a1a";
      ctx.fillRect(cx - 30, 112, 60, 40);
      ctx.strokeRect(cx - 30, 112, 60, 40);
      ctx.fillStyle = "#e9dcc0";
      ctx.beginPath();
      ctx.ellipse(cx, 104, 20, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#c8453f";
      ctx.beginPath();
      ctx.arc(cx + 3, 86, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e2a43a";
      ctx.beginPath();
      ctx.moveTo(cx + 16, 102);
      ctx.lineTo(cx + 28, 106);
      ctx.lineTo(cx + 16, 110);
      ctx.closePath();
      ctx.fill();
    }
    for (const egg of game.eggs) {
      ctx.save();
      ctx.translate(egg.x, egg.y);
      ctx.rotate(Math.sin(egg.y * 0.05) * 0.25);
      ctx.fillStyle = "#f6ead2";
      ctx.strokeStyle = "#2a1c12";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    const bx = EGG_MIN_X + game.basket * (EGG_MAX_X - EGG_MIN_X);
    ctx.save();
    ctx.translate(bx, EGG_FLOOR + 8);
    ctx.fillStyle = game.flash > 0 ? "#ffe08a" : "#c79a55";
    ctx.strokeStyle = "#2a1c12";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-52, -26);
    ctx.lineTo(52, -26);
    ctx.lineTo(40, 22);
    ctx.lineTo(-40, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(70, 40, 15, 0.6)";
    ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 14, -24);
      ctx.lineTo(i * 11, 20);
      ctx.stroke();
    }
    ctx.strokeStyle = "#2a1c12";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, -26, 34, Math.PI, 0);
    ctx.stroke();
    ctx.restore();
    ctx.textAlign = "center";
    ctx.fillStyle = "#f5e6c8";
    ctx.font = "800 38px Alegreya, Georgia, serif";
    ctx.fillText("Поймай яйца Бабы Яги!", 550, 52);
    ctx.font = "700 24px Nunito, sans-serif";
    ctx.fillText(`Поймано: ${game.caught} / ${EGG_GOAL}`, 400, 640);
    ctx.fillText(`Разбито: ${"●".repeat(game.missed)}${"○".repeat(Math.max(0, EGG_MAX_MISSED - game.missed))}`, 700, 640);
    ctx.font = "600 17px Nunito, sans-serif";
    ctx.fillStyle = "#cdbfa3";
    ctx.fillText("A / D или левый стик — двигай корзинку", 550, 676);
    ctx.restore();
  }
  var nightMaskCanvas = null;
  function drawNightMask(ctx, width, height, state, scale) {
    if (!nightMaskCanvas) nightMaskCanvas = document.createElement("canvas");
    const dpr = ctx.canvas.width / Math.max(1, width);
    const pxW = Math.ceil(width * dpr);
    const pxH = Math.ceil(height * dpr);
    if (nightMaskCanvas.width !== pxW || nightMaskCanvas.height !== pxH) {
      nightMaskCanvas.width = pxW;
      nightMaskCanvas.height = pxH;
    }
    const mask = nightMaskCanvas.getContext("2d");
    mask.setTransform(dpr, 0, 0, dpr, 0, 0);
    mask.globalCompositeOperation = "source-over";
    mask.clearRect(0, 0, width, height);
    mask.fillStyle = state.chapter.dungeon ? "rgba(2, 4, 6, 0.94)" : state.wellDark ? "rgba(3, 7, 14, 0.72)" : "rgba(4, 7, 19, 0.99)";
    mask.fillRect(0, 0, width, height);
    mask.globalCompositeOperation = "destination-out";
    const cutLight = (x, y, radius, strength = 1) => {
      const gradient = mask.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(0,0,0,${strength})`);
      gradient.addColorStop(0.43, `rgba(0,0,0,${strength * 0.95})`);
      gradient.addColorStop(0.76, `rgba(0,0,0,${strength * 0.35})`);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      mask.fillStyle = gradient;
      mask.beginPath();
      mask.arc(x, y, radius, 0, Math.PI * 2);
      mask.fill();
    };
    const pl = state.player;
    const playerX = (pl.x + pl.w / 2 + pl.facing * 32 - state.cameraX + state.shakeX) * scale;
    const playerY = (pl.y + pl.h / 2 - state.cameraY + state.shakeY) * scale;
    cutLight(playerX, playerY, ((state.wellDark ? 250 : 166) + pl.lanternGlow * 110 + Math.sin(state.time * 9) * 3) * scale);
    for (const pulse of state.pulses) {
      cutLight(
        (pulse.x - state.cameraX) * scale,
        (pulse.y - state.cameraY) * scale,
        Math.max(50, pulse.radius * 1.25) * scale,
        pulse.alpha * 0.98
      );
    }
    for (const prop2 of state.chapter.props) {
      if (prop2.kind !== "lantern_post" && prop2.kind !== "glow_shroom" || prop2.x < state.cameraX - 160 || prop2.x > state.cameraX + width / scale + 160) continue;
      if (prop2.kind === "glow_shroom") {
        cutLight((prop2.x - state.cameraX) * scale, (prop2.y - 16 - state.cameraY) * scale, 118 * prop2.scale * scale, 0.85);
      } else {
        cutLight((prop2.x + 28 - state.cameraX) * scale, (prop2.y - 72 - state.cameraY) * scale, 92 * scale, 0.78);
      }
    }
    for (const r of state.chapter.falling ?? []) {
      if (r.state === "broken" || r.x < state.cameraX - 120 || r.x > state.cameraX + width / scale + 120) continue;
      const strong = r.state === "warning" ? 0.8 : r.state === "falling" ? 0.7 : 0.4;
      const radius = r.state === "warning" ? 62 : r.state === "falling" ? 56 : 38;
      cutLight((r.x - state.cameraX) * scale, (r.y + 18 - state.cameraY) * scale, radius * scale, strong);
    }
    if (state.boss && state.boss.active) {
      cutLight((state.boss.x - state.cameraX) * scale, (state.boss.y - state.cameraY) * scale, (state.chapter.dungeon ? 125 : 68) * scale, state.chapter.dungeon ? 0.72 : 0.45);
      for (const knot of state.boss.knots) {
        if (knot.restored || knot.activePhase <= state.boss.phase) {
          cutLight((knot.x - state.cameraX) * scale, (knot.y - state.cameraY) * scale, (knot.restored ? 76 : 52) * scale, knot.restored ? 0.72 : 0.48);
        }
      }
    }
    mask.globalCompositeOperation = "source-over";
    ctx.drawImage(nightMaskCanvas, 0, 0, width, height);
  }
  function drawParallaxCardboardHills(ctx, palette, camX, viewW, viewH, chapterIdx) {
    const hillColors = [
      ["#4f3b2c", "#6b513b", "#836347"],
      ["#22383d", "#2e4c51", "#3b6164"],
      ["#2c203e", "#3e2d56", "#523b6c"],
      ["#36191e", "#4c2228", "#662d34"]
    ][chapterIdx % 4];
    const layers = [
      { speed: 0.14, yBase: viewH - 175, amp: 52, freq: 28e-4, color: hillColors[0] },
      { speed: 0.28, yBase: viewH - 115, amp: 42, freq: 42e-4, color: hillColors[1] }
    ];
    layers.forEach((layer, idx) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-20, viewH + 20);
      for (let sx = -20; sx <= viewW + 40; sx += 28) {
        const wx = sx + camX * layer.speed;
        const y = layer.yBase + Math.sin(wx * layer.freq + idx * 2.1) * layer.amp + Math.cos(wx * layer.freq * 2.1) * (layer.amp * 0.35);
        ctx.lineTo(sx, y);
      }
      ctx.lineTo(viewW + 40, viewH + 20);
      ctx.closePath();
      ctx.save();
      ctx.translate(0, -6);
      ctx.fillStyle = "rgba(18, 10, 5, 0.35)";
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(0, -3);
      ctx.fillStyle = "#c8a374";
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = layer.color;
      ctx.fill();
      if (palette.kraftDark) {
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = palette.kraftDark;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = "rgba(38, 22, 12, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let wx = Math.floor(camX * layer.speed / 140) * 140 - 140; wx < camX * layer.speed + viewW + 180; wx += 140) {
        const sx = wx - camX * layer.speed;
        const hy = layer.yBase + Math.sin(wx * layer.freq + idx * 2.1) * layer.amp + Math.cos(wx * layer.freq * 2.1) * (layer.amp * 0.35);
        const h = 44 + Math.abs(wx * 17) % 30;
        ctx.fillStyle = layer.color;
        ctx.beginPath();
        ctx.moveTo(sx, hy - h);
        ctx.lineTo(sx - 18, hy + 8);
        ctx.lineTo(sx + 18, hy + 8);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(214, 178, 132, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    });
  }
  function drawSceneryProp(ctx, palette, prop2, time, boss) {
    ctx.save();
    ctx.translate(prop2.x, prop2.y);
    ctx.scale(prop2.scale, prop2.scale);
    switch (prop2.kind) {
      case "hanging_moon": {
        const sway = Math.sin(time * 0.9 + prop2.x * 0.01) * 0.06;
        const strLen = prop2.stringLen ?? 140;
        ctx.strokeStyle = "#dfd0b4";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -strLen - 40);
        ctx.lineTo(0, -34);
        ctx.stroke();
        ctx.rotate(sway);
        const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 82);
        glow.addColorStop(0, "rgba(255, 236, 165, 0.45)");
        glow.addColorStop(1, "rgba(255, 220, 120, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 82, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(20, 12, 6, 0.3)";
        ctx.beginPath();
        ctx.arc(6, 7, 38, 0.25 * Math.PI, 1.85 * Math.PI);
        ctx.arc(16, 1, 30, 1.75 * Math.PI, 0.35 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#f3d47a";
        ctx.strokeStyle = "#47301b";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 38, 0.25 * Math.PI, 1.85 * Math.PI);
        ctx.arc(12, -5, 30, 1.75 * Math.PI, 0.35 * Math.PI, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#5c3c1e";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(-15, -2, 4, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-12, 10, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
        drawBrassBrad(ctx, -4, -28, 3.5);
        break;
      }
      case "hanging_cloud": {
        const sway = Math.sin(time * 0.7 + prop2.x * 0.02) * 5;
        const strLen = prop2.stringLen ?? 150;
        ctx.translate(sway, 0);
        ctx.strokeStyle = "rgba(225, 212, 186, 0.75)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -strLen - 50);
        ctx.lineTo(0, -18);
        ctx.stroke();
        ctx.fillStyle = "#7e5a37";
        drawCloudPath(ctx, 4, 4);
        ctx.fill();
        ctx.fillStyle = palette.birchCream || "#efe3cc";
        ctx.strokeStyle = "#3d2817";
        ctx.lineWidth = 2.2;
        drawCloudPath(ctx, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "rgba(92, 62, 34, 0.35)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(-18, 2, 7, 0.2, 4.6);
        ctx.stroke();
        drawMaskingTape(ctx, 0, -21, 24, 9, -0.06);
        break;
      }
      case "hanging_star": {
        const sway = Math.sin(time * 1.4 + prop2.x * 0.03) * 0.12;
        const strLen = prop2.stringLen ?? 120;
        ctx.strokeStyle = "rgba(232, 218, 188, 0.7)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, -strLen - 40);
        ctx.lineTo(0, -14);
        ctx.stroke();
        ctx.rotate(sway);
        drawFoilStarShape(ctx, 0, 0, 15, 7, "#f8d568");
        break;
      }
      case "pine_tree": {
        const sway = Math.sin(time * 0.8 + prop2.x * 0.01) * 0.018;
        ctx.rotate(sway);
        ctx.fillStyle = "rgba(20, 12, 6, 0.28)";
        ctx.beginPath();
        ctx.moveTo(10, -210);
        ctx.lineTo(-60, -20);
        ctx.lineTo(80, -20);
        ctx.closePath();
        ctx.fill();
        drawCardboardBlock(ctx, palette, -14, -68, 28, 72, palette.barkBrown, { thickness: 4, shadowOffset: 4, radius: 4 });
        const foliagePat = prop2.tint === "violet" ? palette.violetPine : palette.mossGreen;
        const tiers = [
          { y: -55, w: 72, h: 72 },
          { y: -108, w: 58, h: 66 },
          { y: -156, w: 42, h: 58 }
        ];
        tiers.forEach((t) => {
          ctx.fillStyle = "#6b4726";
          ctx.beginPath();
          ctx.moveTo(5, t.y - t.h + 4);
          ctx.lineTo(-t.w + 5, t.y + 4);
          ctx.lineTo(t.w + 5, t.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#d3b083";
          ctx.beginPath();
          ctx.moveTo(0, t.y - t.h - 3);
          ctx.lineTo(-t.w - 4, t.y + 2);
          ctx.lineTo(t.w + 4, t.y + 2);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = foliagePat || "#5c844f";
          ctx.beginPath();
          ctx.moveTo(0, t.y - t.h + 2);
          ctx.lineTo(-t.w + 3, t.y - 2);
          ctx.lineTo(t.w - 3, t.y - 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#2d1c11";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, t.y - t.h - 3);
          ctx.lineTo(-t.w - 4, t.y + 2);
          ctx.lineTo(t.w + 4, t.y + 2);
          ctx.closePath();
          ctx.stroke();
          ctx.strokeStyle = "rgba(255, 246, 224, 0.35)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(-4, t.y - t.h + 12);
          ctx.lineTo(-t.w * 0.55, t.y - 10);
          ctx.stroke();
        });
        drawMaskingTape(ctx, 0, -4, 44, 14, -0.05);
        break;
      }
      case "birch_tree": {
        drawCardboardBlock(ctx, palette, -14, -185, 28, 188, palette.birchCream, {
          thickness: 4,
          shadowOffset: 6,
          radius: 5
        });
        ctx.strokeStyle = "#332215";
        ctx.lineWidth = 2.4;
        for (let y = -165; y < -20; y += 26) {
          ctx.beginPath();
          ctx.moveTo(-10, y);
          ctx.lineTo(2 + Math.abs(y) % 7, y + 1);
          ctx.stroke();
        }
        ctx.fillStyle = "#6f4b28";
        ctx.beginPath();
        ctx.arc(5, -190, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#d5b384";
        ctx.beginPath();
        ctx.arc(0, -195, 57, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = palette.mossGreen || "#689352";
        ctx.beginPath();
        ctx.arc(0, -195, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#2d1c11";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, -195, 57, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#e5b84b";
        [
          [-22, -210],
          [18, -205],
          [-8, -172],
          [24, -178]
        ].forEach(([lx, ly]) => {
          ctx.beginPath();
          ctx.ellipse(lx, ly, 9, 5, 0.4, 0, Math.PI * 2);
          ctx.fill();
        });
        drawBrassBrad(ctx, 0, -172, 5);
        drawMaskingTape(ctx, 0, -4, 42, 13, 0.08);
        break;
      }
      case "willow_tree": {
        drawCardboardBlock(ctx, palette, -18, -190, 36, 194, palette.barkBrown, {
          thickness: 5,
          shadowOffset: 7,
          radius: 8
        });
        ctx.fillStyle = "#5f4024";
        ctx.beginPath();
        ctx.ellipse(6, -195, 86, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = palette.marshTeal || "#3f6e6f";
        ctx.strokeStyle = "#24180f";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, -200, 86, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (let i = -3; i <= 3; i++) {
          const fx = i * 21;
          const sway = Math.sin(time * 1.6 + i) * 7;
          ctx.strokeStyle = "#6da69a";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(fx, -165);
          ctx.quadraticCurveTo(fx + sway, -120, fx + sway * 1.4, -76 - Math.abs(i) * 8);
          ctx.stroke();
          ctx.strokeStyle = "#253c3a";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        drawBrassBrad(ctx, 0, -190, 5.5);
        break;
      }
      case "giant_mushroom": {
        drawCardboardBlock(ctx, palette, -14, -72, 28, 74, palette.birchCream, { thickness: 4, radius: 6 });
        ctx.fillStyle = "#9c3a37";
        ctx.strokeStyle = "#2d1c11";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, -68, 46, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#f6ebd2";
        [
          [-20, -84, 7],
          [4, -95, 8],
          [24, -80, 6]
        ].forEach(([sx, sy, sr]) => {
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
      case "cottage": {
        drawCardboardBlock(ctx, palette, -44, -46, 14, 48, palette.barkBrown, { thickness: 3, radius: 3 });
        drawCardboardBlock(ctx, palette, 30, -46, 14, 48, palette.barkBrown, { thickness: 3, radius: 3 });
        drawCardboardBlock(ctx, palette, -76, -168, 152, 128, palette.kraftMid, { thickness: 6, radius: 6 });
        ctx.strokeStyle = "rgba(65, 40, 20, 0.45)";
        ctx.lineWidth = 1.8;
        for (let ly = -148; ly < -50; ly += 22) {
          ctx.beginPath();
          ctx.moveTo(-70, ly);
          ctx.lineTo(70, ly);
          ctx.stroke();
        }
        drawCardboardBlock(ctx, palette, 32, -248, 24, 54, palette.crimsonVelvet, { thickness: 4, radius: 3 });
        for (let i = 0; i < 3; i++) {
          const sy = -260 - (time * 18 + i * 24) % 68;
          const sx = 46 + Math.sin(time * 2 + i) * 8;
          ctx.strokeStyle = "rgba(248, 238, 214, 0.55)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx, sy, 7 + i * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = "#5f3e24";
        ctx.beginPath();
        ctx.moveTo(6, -246);
        ctx.lineTo(-92, -158);
        ctx.lineTo(100, -158);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = palette.crimsonVelvet || "#963b3f";
        ctx.strokeStyle = "#2b1a10";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, -252);
        ctx.lineTo(-96, -162);
        ctx.lineTo(96, -162);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const glow = ctx.createRadialGradient(0, -112, 4, 0, -112, 54);
        glow.addColorStop(0, "rgba(255, 224, 128, 0.65)");
        glow.addColorStop(1, "rgba(255, 190, 90, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, -112, 54, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffe38d";
        ctx.strokeStyle = "#3c2414";
        ctx.lineWidth = 2.5;
        ctx.fillRect(-24, -134, 48, 44);
        ctx.strokeRect(-24, -134, 48, 44);
        ctx.beginPath();
        ctx.moveTo(0, -134);
        ctx.lineTo(0, -90);
        ctx.moveTo(-24, -112);
        ctx.lineTo(24, -112);
        ctx.stroke();
        drawMaskingTape(ctx, -56, -162, 34, 12, -0.35);
        drawMaskingTape(ctx, 56, -162, 34, 12, 0.35);
        break;
      }
      case "lantern_post": {
        drawCardboardBlock(ctx, palette, -5, -96, 10, 98, palette.barkBrown, { thickness: 3, radius: 2 });
        drawCardboardBlock(ctx, palette, -4, -96, 36, 9, palette.barkBrown, { thickness: 2, radius: 2 });
        const swing = Math.sin(time * 2.1 + prop2.x * 0.05) * 0.08;
        ctx.save();
        ctx.translate(28, -87);
        ctx.rotate(swing);
        const g = ctx.createRadialGradient(0, 18, 3, 0, 18, 52);
        g.addColorStop(0, "rgba(255, 224, 130, 0.55)");
        g.addColorStop(1, "rgba(255, 200, 90, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 18, 52, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffe48f";
        ctx.strokeStyle = "#3a2414";
        ctx.lineWidth = 2;
        ctx.fillRect(-9, 6, 18, 22);
        ctx.strokeRect(-9, 6, 18, 22);
        ctx.fillStyle = "#52341c";
        ctx.beginPath();
        ctx.moveTo(-12, 6);
        ctx.lineTo(0, -3);
        ctx.lineTo(12, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }
      case "stalactite": {
        const len = 46 + prop2.x % 5 * 9;
        ctx.fillStyle = "#2a2622";
        ctx.strokeStyle = "#0f0d0b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-15, 0);
        ctx.lineTo(15, 0);
        ctx.lineTo(4, len * 0.6);
        ctx.lineTo(0, len);
        ctx.lineTo(-5, len * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawBrassBrad(ctx, 0, 8, 3.5);
        break;
      }
      case "glow_shroom": {
        const pulse = 0.75 + Math.sin(time * 2.2 + prop2.x * 0.03) * 0.25;
        const g = ctx.createRadialGradient(0, -16, 2, 0, -16, 46);
        g.addColorStop(0, `rgba(120, 255, 214, ${0.42 * pulse})`);
        g.addColorStop(1, "rgba(80, 220, 190, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, -16, 46, 0, Math.PI * 2);
        ctx.fill();
        const caps = [[-12, -10, 7], [2, -17, 9], [14, -9, 6]];
        for (const [sx, sy, sr] of caps) {
          ctx.fillStyle = "#d9d2bd";
          ctx.strokeStyle = "#1c1a16";
          ctx.lineWidth = 1.6;
          ctx.fillRect(sx - 2, sy, 4, -sy);
          ctx.strokeRect(sx - 2, sy, 4, -sy);
          ctx.fillStyle = "#7dffd2";
          ctx.beginPath();
          ctx.arc(sx, sy, sr, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        break;
      }
      case "crooked_tree": {
        ctx.fillStyle = "rgba(10, 12, 10, 0.3)";
        ctx.beginPath();
        ctx.moveTo(8, -190);
        ctx.lineTo(-40, -10);
        ctx.lineTo(70, -10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#3b3229";
        ctx.strokeStyle = "#1a1612";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.lineTo(-9, -70);
        ctx.lineTo(-24, -120);
        ctx.lineTo(-12, -178);
        ctx.lineTo(4, -150);
        ctx.lineTo(10, -110);
        ctx.lineTo(26, -150);
        ctx.lineTo(34, -138);
        ctx.lineTo(18, -92);
        ctx.lineTo(13, -60);
        ctx.lineTo(20, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.lineCap = "round";
        ctx.strokeStyle = "#3b3229";
        ctx.lineWidth = 6;
        const claws = [[-14, -120, -52, -160], [16, -100, 54, -128], [-4, -160, -8, -214], [10, -150, 30, -196]];
        for (const [bx, by, ex, ey] of claws) {
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.quadraticCurveTo((bx + ex) / 2, by - 6, ex, ey);
          ctx.stroke();
        }
        ctx.strokeStyle = "#1a1612";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-3, -20);
        ctx.lineTo(2, -90);
        ctx.stroke();
        drawMaskingTape(ctx, 2, -3, 40, 12, 0.06);
        break;
      }
      case "chicken_hut": {
        for (const side of [-1, 1]) {
          const lift = Math.max(0, Math.sin(time * 1.3 + side)) * 10;
          ctx.strokeStyle = "#6d5a3a";
          ctx.lineWidth = 7;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(side * 34, -70);
          ctx.lineTo(side * 40, -34 - lift);
          ctx.lineTo(side * 34, -4 - lift);
          ctx.stroke();
          ctx.lineWidth = 4;
          for (const toe of [-12, 0, 12]) {
            ctx.beginPath();
            ctx.moveTo(side * 34, -4 - lift);
            ctx.lineTo(side * 34 + toe, -lift);
            ctx.stroke();
          }
        }
        ctx.translate(0, -70);
        ctx.rotate(Math.sin(time * 0.7 + prop2.x * 0.01) * 0.03);
        drawCardboardBlock(ctx, palette, -62, -108, 124, 108, palette.kraftDark, { thickness: 6, shadowOffset: 8, radius: 6 });
        ctx.strokeStyle = "rgba(30, 20, 12, 0.6)";
        ctx.lineWidth = 2;
        for (let ly = -88; ly < -12; ly += 22) {
          ctx.beginPath();
          ctx.moveTo(-56, ly);
          ctx.lineTo(56, ly);
          ctx.stroke();
        }
        ctx.fillStyle = "#2c2620";
        ctx.strokeStyle = "#14110e";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(0, -176);
        ctx.lineTo(-82, -104);
        ctx.lineTo(82, -104);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#d9a441";
        ctx.fillRect(-40, -78, 28, 28);
        ctx.strokeRect(-40, -78, 28, 28);
        ctx.fillStyle = "#1a1512";
        ctx.fillRect(14, -62, 28, 56);
        ctx.strokeRect(14, -62, 28, 56);
        break;
      }
      case "storm_cloud": {
        ctx.translate(Math.sin(time * 0.25 + prop2.x * 4e-3) * 14, 0);
        ctx.fillStyle = "#15181b";
        ctx.strokeStyle = "#07090a";
        ctx.lineWidth = 2.4;
        drawCloudPath(ctx, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(60, 66, 70, 0.5)";
        ctx.beginPath();
        ctx.arc(-14, -4, 9, 0, Math.PI * 2);
        ctx.arc(12, 2, 7, 0, Math.PI * 2);
        ctx.fill();
        if (Math.sin(time * 1.7 + prop2.x) > 0.985) {
          ctx.fillStyle = "rgba(255, 240, 170, 0.85)";
          ctx.beginPath();
          ctx.moveTo(-4, 16);
          ctx.lineTo(8, 16);
          ctx.lineTo(0, 48);
          ctx.lineTo(6, 48);
          ctx.lineTo(-6, 78);
          ctx.lineTo(-1, 52);
          ctx.lineTo(-8, 52);
          ctx.closePath();
          ctx.fill();
        }
        break;
      }
      case "well": {
        drawCardboardBlock(ctx, palette, -52, -58, 104, 58, palette.kraftDark, { thickness: 5, shadowOffset: 6, radius: 6 });
        ctx.fillStyle = "#0b0d10";
        ctx.beginPath();
        ctx.ellipse(0, -56, 40, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCardboardBlock(ctx, palette, -46, -150, 10, 96, palette.barkBrown, { thickness: 3, radius: 2 });
        drawCardboardBlock(ctx, palette, 36, -150, 10, 96, palette.barkBrown, { thickness: 3, radius: 2 });
        ctx.fillStyle = "#3b2f25";
        ctx.strokeStyle = "#17120e";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-62, -148);
        ctx.lineTo(0, -190);
        ctx.lineTo(62, -148);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        const swing = Math.sin(time * 2) * 4;
        ctx.strokeStyle = "#cdb98f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -148);
        ctx.lineTo(0, -84 + swing);
        ctx.stroke();
        drawCardboardBlock(ctx, palette, -11, -84 + swing, 22, 20, palette.kraftMid, { thickness: 2, shadowOffset: 2, radius: 3 });
        break;
      }
      case "wooden_door": {
        drawCardboardBlock(ctx, palette, -40, -128, 80, 128, palette.kraftDark, { thickness: 5, shadowOffset: 6, radius: 6 });
        ctx.strokeStyle = "#1a120c";
        ctx.lineWidth = 2;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo(i * 14, -122);
          ctx.lineTo(i * 14, -4);
          ctx.stroke();
        }
        ctx.fillStyle = "#d9a441";
        ctx.beginPath();
        ctx.arc(22, -62, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      }
      case "signpost": {
        drawCardboardBlock(ctx, palette, -5, -62, 10, 64, palette.barkBrown, { thickness: 3, radius: 2 });
        drawCardboardBlock(ctx, palette, -62, -88, 126, 36, palette.kraftLight, { thickness: 4, radius: 5 });
        drawBrassBrad(ctx, 0, -56, 3.5);
        break;
      }
      case "reed_clump": {
        for (let i = -2; i <= 2; i++) {
          const sway = Math.sin(time * 1.9 + i) * 4;
          ctx.strokeStyle = "#4e7966";
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(i * 8, 0);
          ctx.quadraticCurveTo(i * 9 + sway, -32, i * 11 + sway * 1.5, -58 - i % 2 * 14);
          ctx.stroke();
          if (i % 2 === 0) {
            ctx.fillStyle = "#5c3820";
            ctx.beginPath();
            ctx.ellipse(i * 11 + sway * 1.5, -54 - i % 2 * 14, 4.5, 11, 0.08, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
      }
      case "flowers": {
        const colors = ["#f3cb55", "#e46f6a", "#f7f0dc"];
        for (let i = -1; i <= 1; i++) {
          const fx = i * 18;
          ctx.strokeStyle = "#4c7542";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(fx, 0);
          ctx.lineTo(fx, -20 - Math.abs(i) * 5);
          ctx.stroke();
          ctx.fillStyle = colors[i + 1];
          ctx.strokeStyle = "#362214";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(fx, -22 - Math.abs(i) * 5, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#70451c";
          ctx.beginPath();
          ctx.arc(fx, -22 - Math.abs(i) * 5, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }
      case "theater_gear": {
        const rot = time * 0.45 * (prop2.x > 1e3 ? -1 : 1);
        ctx.rotate(rot);
        const teeth = 12;
        const outer = 58;
        const inner = 44;
        ctx.fillStyle = "rgba(20, 10, 5, 0.35)";
        drawGearPath(ctx, 5, 5, teeth, outer, inner);
        ctx.fill();
        ctx.fillStyle = palette.kraftMid || "#c49862";
        ctx.strokeStyle = "#362111";
        ctx.lineWidth = 2.4;
        drawGearPath(ctx, 0, 0, teeth, outer, inner);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#36191e";
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawBrassBrad(ctx, 0, 0, 9);
        break;
      }
      case "grandma_frame": {
        const restoredCount = boss ? boss.knots.filter((k) => k.restored).length : 0;
        const colorRatio = boss ? restoredCount / boss.knots.length : 0;
        drawCardboardBlock(ctx, palette, -110, -210, 220, 180, palette.kraftDark, {
          thickness: 7,
          shadowOffset: 10,
          radius: 10
        });
        ctx.fillStyle = colorRatio >= 1 ? "#fae8be" : colorRatio > 0 ? "#e3d0ad" : "#cbb99e";
        ctx.fillRect(-90, -190, 180, 140);
        ctx.strokeStyle = "#3b2413";
        ctx.lineWidth = 2.2;
        ctx.strokeRect(-90, -190, 180, 140);
        ctx.save();
        ctx.globalAlpha = 0.35 + colorRatio * 0.65;
        if (colorRatio >= 0.33) {
          const g = ctx.createRadialGradient(0, -145, 5, 0, -145, 78);
          g.addColorStop(0, "rgba(255, 222, 120, 0.85)");
          g.addColorStop(1, "rgba(255, 195, 100, 0)");
          ctx.fillStyle = g;
          ctx.fillRect(-90, -190, 180, 140);
        }
        ctx.fillStyle = colorRatio >= 0.33 ? "#5e8c55" : "#8d8072";
        ctx.beginPath();
        ctx.moveTo(-88, -52);
        ctx.lineTo(-42, -135);
        ctx.lineTo(10, -52);
        ctx.fill();
        ctx.fillStyle = colorRatio >= 0.66 ? "#e5b24d" : "#9c9082";
        ctx.beginPath();
        ctx.arc(46, -155, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = colorRatio >= 1 ? "#5c2d24" : "#584b3f";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-26, -124, 13, 0, Math.PI * 2);
        ctx.moveTo(-26, -111);
        ctx.lineTo(-38, -62);
        ctx.lineTo(-14, -62);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(22, -108, 10, 0, Math.PI * 2);
        ctx.moveTo(22, -98);
        ctx.lineTo(12, -62);
        ctx.lineTo(32, -62);
        ctx.closePath();
        ctx.stroke();
        if (colorRatio >= 1) {
          ctx.fillStyle = "#e04f55";
          ctx.beginPath();
          ctx.arc(-2, -136, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = "#f3e3c2";
        ctx.fillRect(-62, -40, 124, 22);
        ctx.strokeStyle = "#3d2614";
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-62, -40, 124, 22);
        ctx.fillStyle = "#3d2614";
        ctx.font = "700 14px Caveat, cursive";
        ctx.textAlign = "center";
        ctx.fillText(`Память: ${restoredCount} / ${boss?.knots.length ?? 6}`, 0, -24);
        drawMaskingTape(ctx, -84, -206, 40, 13, -0.5);
        drawMaskingTape(ctx, 84, -206, 40, 13, 0.5);
        break;
      }
    }
    ctx.restore();
  }
  function drawCloudPath(ctx, ox, oy) {
    ctx.beginPath();
    ctx.arc(ox - 28, oy + 4, 18, 0, Math.PI * 2);
    ctx.arc(ox - 6, oy - 6, 23, 0, Math.PI * 2);
    ctx.arc(ox + 22, oy, 19, 0, Math.PI * 2);
    ctx.arc(ox + 2, oy + 10, 20, 0, Math.PI * 2);
    ctx.closePath();
  }
  function drawGearPath(ctx, ox, oy, teeth, outerR, innerR) {
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = i / (teeth * 2) * Math.PI * 2;
      const x = ox + Math.cos(a) * r;
      const y = oy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  function drawPlatform(ctx, palette, plat, time, player) {
    ctx.save();
    if (plat.kind === "chalk") {
      const rem = plat.revealTimer ?? 0;
      const lit = plat.permanentlyLit || rem > 0;
      const blinkHide = !plat.permanentlyLit && rem > 0 && rem < 1.35 && Math.floor(time * 12) % 2 === 0;
      const fade = plat.permanentlyLit ? 1 : Math.min(1, rem / 1);
      if (lit && !blinkHide) {
        drawCardboardBlock(ctx, palette, plat.x, plat.y, plat.w, plat.h, palette.birchCream, {
          thickness: 4,
          shadowOffset: 6,
          radius: 5,
          inkColor: rem < 1.35 && !plat.permanentlyLit ? "#ffcf86" : "#fff5cf",
          alpha: 0.4 + fade * 0.6
        });
        ctx.strokeStyle = `rgba(255, 245, 196, ${0.82 * fade})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(plat.x + 5, plat.y + 5, plat.w - 10, plat.h - 10);
        ctx.setLineDash([]);
      } else {
        const dist = Math.hypot(player.x - (plat.x + plat.w / 2), player.y - plat.y);
        const hintPulse = 0.3 + Math.sin(time * 3.5) * 0.14 + (dist < 240 ? 0.25 : 0);
        ctx.strokeStyle = `rgba(255, 246, 214, ${hintPulse})`;
        ctx.lineWidth = 2.6;
        ctx.setLineDash([9, 7]);
        ctx.strokeRect(plat.x + 1, plat.y + 1, plat.w - 2, plat.h - 2);
        ctx.setLineDash([]);
        drawFoilStarShape(ctx, plat.x + plat.w / 2, plat.y + plat.h / 2, 9, 3.8, `rgba(255, 240, 175, ${hintPulse})`);
      }
      ctx.restore();
      return;
    }
    if (plat.kind === "mushroom") {
      const bounce = plat.bounceAnim ? Math.sin(plat.bounceAnim * Math.PI) * 10 : 0;
      const cx = plat.x + plat.w / 2;
      drawCardboardBlock(ctx, palette, cx - 15, plat.y + 16 + bounce * 0.4, 30, plat.h - 14 - bounce * 0.4, palette.birchCream, {
        thickness: 4,
        shadowOffset: 5,
        radius: 5
      });
      ctx.save();
      ctx.translate(cx, plat.y + 24 + bounce);
      ctx.scale(1 + bounce * 0.015, 1 - bounce * 0.02);
      ctx.fillStyle = "#6b2a22";
      ctx.beginPath();
      ctx.ellipse(4, 4, plat.w / 2 + 2, 24, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#dab98b";
      ctx.beginPath();
      ctx.ellipse(0, 0, plat.w / 2 + 3, 25, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#c84540";
      ctx.beginPath();
      ctx.ellipse(0, 0, plat.w / 2 - 1, 21, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f8eed5";
      [
        [-20, -10, 6],
        [2, -14, 7],
        [22, -8, 5.5]
      ].forEach(([sx, sy, sr]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.strokeStyle = "#311c11";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, plat.w / 2 + 3, 25, 0, Math.PI, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      ctx.restore();
      return;
    }
    if (plat.kind === "folding") {
      const angle = plat.foldAngle ?? 0;
      const shake = plat.foldState === "shaking" ? Math.sin(time * 48) * 2.5 : 0;
      ctx.save();
      ctx.translate(plat.x + shake, plat.y);
      ctx.rotate(angle);
      drawCardboardBlock(ctx, palette, 0, 0, plat.w, plat.h, palette.kraftLight, {
        thickness: 4,
        shadowOffset: plat.foldState === "folded" ? 2 : 7,
        radius: 4,
        alpha: plat.foldState === "folded" ? 0.55 : 1
      });
      ctx.strokeStyle = "rgba(72, 46, 22, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(12, 3);
      ctx.lineTo(12, plat.h - 3);
      ctx.stroke();
      ctx.setLineDash([]);
      drawMaskingTape(ctx, 2, plat.h / 2, 22, 16, Math.PI / 2);
      ctx.restore();
      ctx.restore();
      return;
    }
    if (plat.kind === "moving") {
      if (plat.moveAxis === "y") {
        ctx.strokeStyle = "rgba(232, 218, 190, 0.8)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(plat.x + 18, Math.max(-40, plat.y - 380));
        ctx.lineTo(plat.x + 18, plat.y + 6);
        ctx.moveTo(plat.x + plat.w - 18, Math.max(-40, plat.y - 380));
        ctx.lineTo(plat.x + plat.w - 18, plat.y + 6);
        ctx.stroke();
        drawCardboardBlock(ctx, palette, plat.x, plat.y, plat.w, plat.h, palette.kraftMid, {
          thickness: 5,
          shadowOffset: 8,
          radius: 5
        });
        drawBrassBrad(ctx, plat.x + 18, plat.y + 12, 4.5);
        drawBrassBrad(ctx, plat.x + plat.w - 18, plat.y + 12, 4.5);
      } else {
        drawCardboardBlock(ctx, palette, plat.x, plat.y, plat.w, plat.h, palette.birchCream, {
          thickness: 5,
          shadowOffset: 7,
          radius: 6
        });
        const cx = plat.x + plat.w / 2;
        ctx.fillStyle = "#f5ebd3";
        ctx.strokeStyle = "#382415";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, plat.y - 38);
        ctx.lineTo(cx - 28, plat.y);
        ctx.lineTo(cx + 28, plat.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, plat.y - 38);
        ctx.lineTo(cx, plat.y);
        ctx.stroke();
        drawMaskingTape(ctx, cx, plat.y + 15, 42, 12, 0.04);
      }
      ctx.restore();
      return;
    }
    const themeMap = {
      moss: palette.mossGreen,
      bark: palette.barkBrown,
      marsh: palette.marshTeal,
      violet: palette.violetPine,
      crimson: palette.crimsonVelvet,
      birch: palette.birchCream
    };
    const fill = plat.colorTheme && themeMap[plat.colorTheme] || palette.kraftMid;
    drawCardboardBlock(ctx, palette, plat.x, plat.y, plat.w, plat.h, fill, {
      thickness: plat.kind === "ground" || plat.kind === "stage" ? 6 : 4,
      shadowOffset: 9,
      radius: plat.kind === "ground" ? 8 : 6
    });
    if (plat.hasGrass) {
      const grassColor = plat.colorTheme === "marsh" ? "#589382" : plat.colorTheme === "violet" ? "#8669a3" : "#7db05d";
      ctx.fillStyle = grassColor;
      ctx.strokeStyle = "#2d1c11";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(plat.x + 6, plat.y + 3);
      ctx.lineTo(plat.x + plat.w - 6, plat.y + 3);
      ctx.lineTo(plat.x + plat.w - 6, plat.y + 15);
      for (let gx = plat.x + plat.w - 16; gx >= plat.x + 12; gx -= 22) {
        ctx.lineTo(gx, plat.y + 22);
        ctx.lineTo(gx - 11, plat.y + 14);
      }
      ctx.lineTo(plat.x + 6, plat.y + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    if (plat.hasTape) {
      drawMaskingTape(ctx, plat.x + 36, plat.y + 4, 46, 14, -0.14);
      if (plat.w > 220) {
        drawMaskingTape(ctx, plat.x + plat.w - 42, plat.y + 5, 48, 14, 0.12);
      }
    }
    if (plat.hasBrads) {
      drawBrassBrad(ctx, plat.x + 16, plat.y + 14, 4.5);
      drawBrassBrad(ctx, plat.x + plat.w - 16, plat.y + 14, 4.5);
    }
    ctx.restore();
  }
  function drawWindBellows(ctx, palette, wd, time) {
    ctx.save();
    const baseY = wd.y + wd.h;
    const cx = wd.x + wd.w / 2;
    const squeeze = 0.8 + Math.sin(time * 4.5 + wd.bellowsPhase) * 0.2;
    for (let i = 0; i < 4; i++) {
      const prog = (time * 1.45 + i * 0.25 + wd.bellowsPhase) % 1;
      const wy = baseY - 26 - prog * (wd.h - 24);
      const wx = cx + Math.sin(prog * 9 + i) * (wd.w * 0.26);
      const alpha = Math.sin(prog * Math.PI) * 0.72;
      ctx.strokeStyle = `rgba(255, 248, 224, ${alpha})`;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(wx, wy + 24);
      ctx.quadraticCurveTo(wx + 12, wy + 12, wx - 4, wy);
      ctx.stroke();
    }
    const bH = 26 * squeeze;
    drawCardboardBlock(ctx, palette, cx - 34, baseY - bH - 8, 68, bH + 8, palette.kraftMid, {
      thickness: 4,
      shadowOffset: 4,
      radius: 5
    });
    ctx.strokeStyle = "#382212";
    ctx.lineWidth = 2;
    for (let py = baseY - bH; py < baseY - 4; py += 7) {
      ctx.beginPath();
      ctx.moveTo(cx - 28, py);
      ctx.lineTo(cx + 28, py);
      ctx.stroke();
    }
    drawBrassBrad(ctx, cx - 22, baseY - bH - 2, 3.5);
    drawBrassBrad(ctx, cx + 22, baseY - bH - 2, 3.5);
    ctx.restore();
  }
  function drawHazard(ctx, palette, hz, time) {
    ctx.save();
    if (hz.kind === "spikes") {
      const up = hz.active !== false;
      const n = Math.max(3, Math.floor(hz.w / 16));
      const sw = hz.w / n;
      for (let i = 0; i < n; i++) {
        const sx = hz.x + i * sw;
        ctx.fillStyle = up ? "#d9d2c0" : "#3a3530";
        ctx.strokeStyle = "#1b1714";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, hz.y + hz.h);
        ctx.lineTo(sx + sw * 0.5, up ? hz.y - 4 : hz.y + hz.h - 5);
        ctx.lineTo(sx + sw, hz.y + hz.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = "#5a2a22";
      ctx.fillRect(hz.x, hz.y + hz.h - 3, hz.w, 4);
      ctx.restore();
      return;
    }
    if (hz.kind === "mud") {
      const shift = Math.sin(time * 1.4) * 10;
      ctx.fillStyle = "#3a2c1f";
      ctx.beginPath();
      ctx.moveTo(hz.x, hz.y + hz.h);
      for (let wx = hz.x; wx <= hz.x + hz.w; wx += 22) {
        ctx.lineTo(wx, hz.y + Math.sin((wx + shift) * 0.09) * 4);
      }
      ctx.lineTo(hz.x + hz.w, hz.y + hz.h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6d573d";
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let i = 0; i < Math.max(2, Math.floor(hz.w / 60)); i++) {
        const bx = hz.x + (i * 67 + time * 9) % hz.w;
        const pop = (time * 0.8 + i * 0.37) % 1;
        ctx.strokeStyle = `rgba(150, 122, 86, ${1 - pop})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(bx, hz.y + 8 - pop * 16, 3 + pop * 7, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    if (hz.kind === "ink_puddle") {
      const waveShift = Math.sin(time * 2.2) * 14;
      ctx.fillStyle = "#181a24";
      ctx.beginPath();
      ctx.moveTo(hz.x, hz.y + hz.h);
      for (let wx = hz.x; wx <= hz.x + hz.w; wx += 26) {
        const wy = hz.y + Math.sin((wx + waveShift) * 0.08) * 6;
        ctx.lineTo(wx, wy);
      }
      ctx.lineTo(hz.x + hz.w, hz.y + hz.h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d3b58c";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      const spikes2 = Math.max(3, Math.floor(hz.w / 18));
      const sw = hz.w / spikes2;
      ctx.fillStyle = "#4f2c33";
      ctx.strokeStyle = "#241315";
      ctx.lineWidth = 2;
      for (let i = 0; i < spikes2; i++) {
        const sx = hz.x + i * sw;
        ctx.beginPath();
        ctx.moveTo(sx, hz.y + hz.h);
        ctx.lineTo(sx + sw * 0.5, hz.y - 3);
        ctx.lineTo(sx + sw, hz.y + hz.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      if (palette.kraftDark) {
        drawMaskingTape(ctx, hz.x + hz.w / 2, hz.y + hz.h - 2, Math.min(46, hz.w), 10, 0);
      }
    }
    ctx.restore();
  }
  function drawCheckpoint(ctx, palette, x, y, activated, time) {
    ctx.save();
    ctx.translate(x, y);
    drawCardboardBlock(ctx, palette, -5, -78, 10, 80, palette.barkBrown, { thickness: 3, radius: 2 });
    drawCardboardBlock(ctx, palette, -22, -118, 44, 44, activated ? palette.birchCream : palette.kraftMid, {
      thickness: 4,
      shadowOffset: 5,
      radius: 4
    });
    ctx.fillStyle = activated ? "#d9584f" : "#85583a";
    ctx.strokeStyle = "#311e10";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-28, -114);
    ctx.lineTo(0, -140);
    ctx.lineTo(28, -114);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (activated) {
      const glow = ctx.createRadialGradient(0, -96, 3, 0, -96, 44);
      glow.addColorStop(0, "rgba(255, 224, 120, 0.72)");
      glow.addColorStop(1, "rgba(255, 200, 90, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -96, 44, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = activated ? "#ffe896" : "#311d11";
    ctx.beginPath();
    ctx.arc(0, -96, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (activated) {
      const flutter = Math.sin(time * 5) * 2.5;
      ctx.fillStyle = "#53b87a";
      ctx.strokeStyle = "#2d1c10";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(22, -112);
      ctx.lineTo(44, -120 + flutter);
      ctx.lineTo(39, -108 + flutter);
      ctx.lineTo(44, -98 + flutter);
      ctx.lineTo(22, -102);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawPortal(ctx, palette, portal, unlocked, time) {
    ctx.save();
    const cx = portal.x + portal.w / 2;
    const by = portal.y + portal.h;
    drawCardboardBlock(ctx, palette, portal.x - 10, portal.y - 10, portal.w + 20, portal.h + 12, palette.kraftMid, {
      thickness: 6,
      shadowOffset: 10,
      radius: 42
    });
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(portal.x + 6, portal.y + 8, portal.w - 12, portal.h - 6, [38, 38, 4, 4]);
    ctx.clip();
    if (unlocked) {
      const threadHex = portal.requiresThread ? THREAD_HEX[portal.requiresThread] : "#f5c242";
      const g = ctx.createRadialGradient(cx, by - portal.h / 2, 6, cx, by - portal.h / 2, portal.h * 0.75);
      g.addColorStop(0, "#fff7d4");
      g.addColorStop(0.55, threadHex);
      g.addColorStop(1, "#311e14");
      ctx.fillStyle = g;
      ctx.fillRect(portal.x, portal.y, portal.w, portal.h);
      ctx.strokeStyle = "rgba(255, 250, 224, 0.72)";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(cx, by - portal.h / 2, 22 + Math.sin(time * 3) * 4, time, time + Math.PI * 1.6);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = "#4e3c30";
      ctx.fillRect(portal.x, portal.y, portal.w, portal.h);
      ctx.strokeStyle = "rgba(255, 240, 200, 0.45)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(cx, by - portal.h / 2, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
    drawMaskingTape(ctx, cx, portal.y - 6, 50, 14, -0.05);
    drawBrassBrad(ctx, portal.x + 2, portal.y + 38, 4.5);
    drawBrassBrad(ctx, portal.x + portal.w - 2, portal.y + 38, 4.5);
    ctx.fillStyle = "#f6ebd2";
    ctx.strokeStyle = "#3c2515";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 72, portal.y - 44, 144, 26, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawCollectible(ctx, palette, item, time) {
    const bob = Math.sin(time * 3 + item.bobPhase) * 6;
    ctx.save();
    ctx.translate(item.x, item.y + bob);
    if (item.kind === "star") {
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
      g.addColorStop(0, "rgba(255, 232, 122, 0.55)");
      g.addColorStop(1, "rgba(255, 210, 80, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(Math.sin(time * 2 + item.bobPhase) * 0.16);
      drawFoilStarShape(ctx, 0, 0, 15, 7, "#f8cf52");
    } else if (item.kind === "seal") {
      const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 40);
      halo.addColorStop(0, "rgba(255,241,162,0.88)");
      halo.addColorStop(1, "rgba(255,220,100,0)");
      ctx.fillStyle = halo;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(Math.sin(time * 2.1) * 0.08);
      ctx.fillStyle = "#f4e4bc";
      ctx.strokeStyle = "#3d2917";
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.lineTo(18, 0);
      ctx.lineTo(0, 21);
      ctx.lineTo(-18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#b9802c";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.lineTo(0, 21);
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.stroke();
      drawBrassBrad(ctx, 0, 0, 5);
    } else if (item.kind === "postcard") {
      ctx.rotate(Math.sin(time * 1.8 + item.bobPhase) * 0.12);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
      g.addColorStop(0, "rgba(255, 236, 178, 0.55)");
      g.addColorStop(1, "rgba(255, 220, 140, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      drawCardboardBlock(ctx, palette, -18, -13, 36, 26, palette.birchCream, {
        thickness: 3,
        shadowOffset: 4,
        radius: 3
      });
      ctx.strokeStyle = "#5c3c20";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16, -11);
      ctx.lineTo(0, 2);
      ctx.lineTo(16, -11);
      ctx.stroke();
      ctx.fillStyle = "#c84245";
      ctx.beginPath();
      ctx.arc(0, 1, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.kind === "thread" && item.threadColor) {
      const col = THREAD_HEX[item.threadColor];
      const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 52);
      g.addColorStop(0, "#fff7dc");
      g.addColorStop(0.45, col);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 52, 0, Math.PI * 2);
      ctx.fill();
      drawCardboardBlock(ctx, palette, -17, -22, 34, 8, palette.barkBrown, { thickness: 2, shadowOffset: 2, radius: 3 });
      drawCardboardBlock(ctx, palette, -17, 14, 34, 8, palette.barkBrown, { thickness: 2, shadowOffset: 2, radius: 3 });
      ctx.fillStyle = col;
      ctx.strokeStyle = "#2d1a10";
      ctx.lineWidth = 2;
      ctx.fillRect(-12, -14, 24, 28);
      ctx.strokeRect(-12, -14, 24, 28);
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = 1.5;
      for (let ty = -9; ty <= 9; ty += 6) {
        ctx.beginPath();
        ctx.moveTo(-11, ty);
        ctx.lineTo(11, ty - 2);
        ctx.stroke();
      }
      ctx.strokeStyle = col;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(12, 4);
      ctx.bezierCurveTo(28, -4 + Math.sin(time * 5) * 8, 22, 22, 38, 12 + Math.cos(time * 5) * 6);
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawFoilStarShape(ctx, cx, cy, outerR, innerR, fill) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = i * Math.PI / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.save();
    ctx.translate(2.5, 3);
    ctx.fillStyle = "#75502a";
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = "#472c12";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  function drawNpc(ctx, palette, npc, time) {
    const bob = Math.sin(time * 2.5 + npc.bobPhase) * 2.5;
    ctx.save();
    ctx.translate(npc.x, npc.y + bob);
    ctx.scale(npc.facing, 1);
    if (npc.speakerId === "fyodor") {
      ctx.fillStyle = "rgba(20, 12, 6, 0.3)";
      ctx.beginPath();
      ctx.ellipse(5, 50, 22, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8b623b";
      ctx.fillRect(-4, 24, 8, 28);
      ctx.fillStyle = "#d7b68a";
      ctx.beginPath();
      ctx.ellipse(0, 6, 26, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = palette.kraftDark || "#9e7448";
      ctx.strokeStyle = "#2d1c10";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 6, 23, 27, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-16, -14);
      ctx.lineTo(-22, -29);
      ctx.lineTo(-6, -20);
      ctx.moveTo(16, -14);
      ctx.lineTo(22, -29);
      ctx.lineTo(6, -20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f2e3c6";
      ctx.beginPath();
      ctx.ellipse(0, 14, 14, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5c3c20";
      ctx.lineWidth = 1.5;
      [-6, 0, 6].forEach((fx) => {
        ctx.beginPath();
        ctx.arc(fx, 13, 3, 0, Math.PI);
        ctx.stroke();
      });
      [-9, 9].forEach((ex) => {
        ctx.fillStyle = "#f7d167";
        ctx.strokeStyle = "#2c1b10";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ex, -4, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#24140a";
        ctx.beginPath();
        ctx.arc(ex, -4, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "#e5923c";
      ctx.beginPath();
      ctx.moveTo(-4, 2);
      ctx.lineTo(4, 2);
      ctx.lineTo(0, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      const flap = Math.sin(time * 4) * 0.22;
      ctx.save();
      ctx.translate(-17, 4);
      ctx.rotate(flap);
      ctx.fillStyle = "#7e5835";
      ctx.strokeStyle = "#2d1c10";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-5, 8, 9, 16, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawBrassBrad(ctx, 0, 0, 3.8);
      ctx.restore();
    } else if (npc.speakerId === "arkadiy") {
      ctx.fillStyle = "rgba(20, 12, 6, 0.3)";
      ctx.beginPath();
      ctx.ellipse(4, 52, 28, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4e8a64";
      ctx.strokeStyle = "#243a2b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 48, 32, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#d7b589";
      ctx.beginPath();
      ctx.ellipse(0, 22, 28, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#609464";
      ctx.strokeStyle = "#281a10";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 22, 25, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f2e6cc";
      ctx.beginPath();
      ctx.ellipse(0, 28, 16, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c84b49";
      ctx.beginPath();
      ctx.moveTo(-7, 17);
      ctx.lineTo(7, 23);
      ctx.lineTo(7, 17);
      ctx.lineTo(-7, 23);
      ctx.closePath();
      ctx.fill();
      [-10, 10].forEach((ex) => {
        ctx.fillStyle = "#f6efd9";
        ctx.strokeStyle = "#2a1a10";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ex, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#24140a";
        ctx.beginPath();
        ctx.arc(ex + 1, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e5b842";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ex, 0, 9.5, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.fillStyle = "#f4ebd8";
      ctx.strokeStyle = "#332114";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -10);
      ctx.lineTo(24, -10);
      ctx.lineTo(14, -20);
      ctx.lineTo(0, -32);
      ctx.lineTo(-14, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawBrassBrad(ctx, 0, -14, 3.2);
    } else if (npc.speakerId === "shurshik") {
      ctx.fillStyle = "rgba(20, 12, 6, 0.28)";
      ctx.beginPath();
      ctx.ellipse(2, 48, 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      const wag = Math.sin(time * 6) * 0.25;
      ctx.save();
      ctx.translate(-14, 30);
      ctx.rotate(wag);
      ctx.fillStyle = "#de7337";
      ctx.strokeStyle = "#2f1c10";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-28, -14);
      ctx.lineTo(-22, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8eed7";
      ctx.beginPath();
      ctx.moveTo(-28, -14);
      ctx.lineTo(-18, -9);
      ctx.lineTo(-21, -2);
      ctx.closePath();
      ctx.fill();
      drawBrassBrad(ctx, 0, 0, 3.5);
      ctx.restore();
      ctx.fillStyle = "#e07a3d";
      ctx.strokeStyle = "#2e1b10";
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-14, 46);
      ctx.lineTo(14, 46);
      ctx.lineTo(10, 14);
      ctx.lineTo(-12, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f7eed7";
      ctx.beginPath();
      ctx.moveTo(-4, 16);
      ctx.lineTo(9, 16);
      ctx.lineTo(4, 36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e88242";
      ctx.beginPath();
      ctx.moveTo(-16, 4);
      ctx.lineTo(-14, -14);
      ctx.lineTo(-3, -2);
      ctx.lineTo(8, -14);
      ctx.lineTo(12, 2);
      ctx.lineTo(22, 11);
      ctx.lineTo(2, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#26160d";
      ctx.beginPath();
      ctx.arc(21, 10, 2.8, 0, Math.PI * 2);
      ctx.arc(6, 5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawEnemy(ctx, _palette, enemy2, time) {
    ctx.save();
    const cx = enemy2.x + enemy2.w / 2;
    const cy = enemy2.y + enemy2.h / 2;
    ctx.translate(cx, cy);
    if (enemy2.stunTimer > 0) {
      ctx.rotate(time * 5);
      drawFoilStarShape(ctx, 0, 0, 16, 8, "#ffe27c");
      ctx.restore();
      return;
    }
    if (enemy2.maxHp > 1) {
      for (let i = 0; i < enemy2.hp; i++) {
        ctx.fillStyle = enemy2.hp === 2 ? "#f7ca59" : "#e6605c";
        ctx.strokeStyle = "#29170f";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-6 + i * 9, -enemy2.h / 2 - 12, 6, 6);
        ctx.strokeRect(-6 + i * 9, -enemy2.h / 2 - 12, 6, 6);
      }
    }
    if (enemy2.kind === "mud_blob") {
      const squish = Math.abs(Math.sin(time * 4 + enemy2.animPhase));
      ctx.scale(enemy2.dir, 1);
      ctx.fillStyle = "#4a3828";
      ctx.strokeStyle = "#20170f";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-20, 19);
      ctx.quadraticCurveTo(-22, -4 - squish * 6, -8, -12 - squish * 4);
      ctx.quadraticCurveTo(0, -22 - squish * 6, 9, -12 - squish * 4);
      ctx.quadraticCurveTo(23, -4 - squish * 6, 20, 19);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#d8e06a";
      ctx.beginPath();
      ctx.arc(-5, -2, 3, 0, Math.PI * 2);
      ctx.arc(7, -3, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#20170f";
      ctx.beginPath();
      ctx.arc(-4, -2, 1.3, 0, Math.PI * 2);
      ctx.arc(8, -3, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4a3828";
      ctx.beginPath();
      ctx.arc(-14, -14 + time * 30 % 18, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (enemy2.kind === "ink_blot") {
      const hop = Math.abs(Math.sin(time * 7 + enemy2.animPhase)) * 5;
      ctx.translate(0, -hop);
      ctx.scale(enemy2.dir, 1);
      ctx.fillStyle = "#c8a578";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        const r = i % 2 === 0 ? 22 : 16;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1e1926";
      ctx.strokeStyle = "#3b2c44";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        const r = i % 2 === 0 ? 18 : 12;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff5d4";
      ctx.beginPath();
      ctx.arc(4, -3, 4.2, 0, Math.PI * 2);
      ctx.arc(-5, -2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#140f1a";
      ctx.beginPath();
      ctx.arc(5.5, -3, 1.8, 0, Math.PI * 2);
      ctx.arc(-3.5, -2, 1.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (enemy2.kind === "folded_spider") {
      ctx.scale(enemy2.dir, 1);
      ctx.strokeStyle = "#3e2934";
      ctx.lineWidth = 3.4;
      for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 4; i++) {
          const y = -11 + i * 7;
          ctx.beginPath();
          ctx.moveTo(side * 9, y);
          ctx.lineTo(side * (20 + i * 2), y - 6);
          ctx.lineTo(side * 23, y + 10);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "#be9c77";
      ctx.strokeStyle = "#2c1b1a";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(17, -2);
      ctx.lineTo(0, 17);
      ctx.lineTo(-17, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#743d49";
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(13, -2);
      ctx.lineTo(0, 13);
      ctx.lineTo(-13, -2);
      ctx.closePath();
      ctx.fill();
      drawBrassBrad(ctx, 0, -2, 4);
      ctx.fillStyle = "#ffe5a3";
      ctx.fillRect(4, -9, 3, 3);
      ctx.fillRect(9, -6, 3, 3);
    } else if (enemy2.kind === "paper_moth") {
      const flap = Math.sin(time * 10 + enemy2.animPhase) * 0.16;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(flap * side);
        ctx.fillStyle = "#ede2c4";
        ctx.strokeStyle = "#392619";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.lineTo(22, -16);
        ctx.lineTo(20, 4);
        ctx.lineTo(25, 15);
        ctx.lineTo(0, 9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#bd805a";
        ctx.beginPath();
        ctx.arc(14, -3, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#71523e";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawBrassBrad(ctx, 0, -2, 3.5);
    } else if (enemy2.kind === "shadow_bat") {
      ctx.scale(enemy2.dir, 1);
      const flap = Math.sin(time * 12 + enemy2.animPhase) * 12;
      ctx.fillStyle = "#36283f";
      ctx.strokeStyle = "#c1a88c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-25, -16 + flap);
      ctx.lineTo(-19, 9);
      ctx.lineTo(-10, 3);
      ctx.lineTo(0, 12);
      ctx.lineTo(10, 3);
      ctx.lineTo(19, 9);
      ctx.lineTo(25, -16 + flap);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e57d91";
      ctx.beginPath();
      ctx.arc(-5, 0, 2.5, 0, Math.PI * 2);
      ctx.arc(5, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      drawBrassBrad(ctx, 0, 7, 3.5);
    } else {
      ctx.strokeStyle = "rgba(225, 212, 190, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -180);
      ctx.lineTo(0, -8);
      ctx.stroke();
      ctx.scale(enemy2.dir, 1);
      const wingY = Math.sin(time * 9 + enemy2.animPhase) * 14;
      ctx.fillStyle = "#2d2838";
      ctx.strokeStyle = "#d4b589";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.lineTo(2, -8);
      ctx.lineTo(24, 2);
      ctx.lineTo(6, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#3f3850";
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(8, 0);
      ctx.lineTo(-4, -18 + wingY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e8b44c";
      ctx.beginPath();
      ctx.moveTo(19, -2);
      ctx.lineTo(29, 3);
      ctx.lineTo(18, 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff6d8";
      ctx.beginPath();
      ctx.arc(13, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function drawMemoryKnots(ctx, _palette, boss, time) {
    for (const knot of boss.knots) {
      const isActiveTarget = !knot.restored && boss.active && knot.activePhase <= boss.phase;
      const col = THREAD_HEX[knot.color];
      ctx.save();
      ctx.translate(knot.x, knot.y + Math.sin(time * 2.8 + knot.activePhase) * 6);
      ctx.strokeStyle = knot.restored ? col : "rgba(220, 200, 170, 0.45)";
      ctx.lineWidth = knot.restored ? 3 : 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -320);
      ctx.lineTo(0, -18);
      ctx.stroke();
      if (knot.restored) {
        const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 48);
        g.addColorStop(0, "#fff9de");
        g.addColorStop(0.5, col);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 48, 0, Math.PI * 2);
        ctx.fill();
        drawFoilStarShape(ctx, 0, 0, 19, 9, col);
      } else if (isActiveTarget) {
        const pulse = 26 + Math.sin(time * 5.5) * 7;
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#f2e4c7";
        ctx.strokeStyle = "#382213";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(130, 105, 85, 0.5)";
        ctx.strokeStyle = "rgba(230, 210, 180, 0.35)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  function drawSpiderGuardian(ctx, palette, boss, time) {
    ctx.save();
    ctx.translate(boss.x, boss.y);
    ctx.strokeStyle = "rgba(220, 226, 230, 0.6)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -380);
    ctx.lineTo(0, -40);
    ctx.stroke();
    ctx.translate(0, Math.sin(time * 2.3) * 6);
    ctx.lineCap = "round";
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const lift = Math.sin(time * 5 + i * 1.3 + side) * 10;
        const swing = (side === 1 ? boss.armAngleR : boss.armAngleL) * 0.4;
        const kx = side * (52 + i * 4) * Math.cos((-0.5 + i * 0.33 + swing) * 0.6);
        const ky = -10 + i * 9 + lift * 0.3;
        const fx = side * (92 + i * 6);
        const fy = 34 + i * 10 - lift;
        ctx.strokeStyle = "#17131a";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(side * 22, 4);
        ctx.lineTo(kx, ky - 26);
        ctx.lineTo(fx, fy);
        ctx.stroke();
        ctx.strokeStyle = "#b9a68c";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        drawBrassBrad(ctx, kx, ky - 26, 3.5);
      }
    }
    ctx.fillStyle = "#241d2b";
    ctx.strokeStyle = "#c9b79a";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, -30, 46, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(201, 183, 154, 0.45)";
    ctx.lineWidth = 1.4;
    for (let r = 12; r < 44; r += 11) {
      ctx.beginPath();
      ctx.ellipse(0, -30, r, r * 0.86, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let a = 0; a < 8; a++) {
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(Math.cos(a * Math.PI / 4) * 42, -30 + Math.sin(a * Math.PI / 4) * 36);
      ctx.stroke();
    }
    ctx.fillStyle = "#2e2536";
    ctx.strokeStyle = "#c9b79a";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 16, 30, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const eyes = [[-14, 8, 6], [14, 8, 6], [-6, 18, 4], [6, 18, 4], [-21, 18, 3], [21, 18, 3]];
    for (const [ex, ey, er] of eyes) {
      ctx.fillStyle = boss.defeated ? "#f2c66a" : "#e4574f";
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#120d14";
      ctx.beginPath();
      ctx.arc(ex, ey + 1, er * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#e8dcc2";
    ctx.beginPath();
    ctx.moveTo(-9, 34);
    ctx.lineTo(-4, 34);
    ctx.lineTo(-7, 48);
    ctx.closePath();
    ctx.moveTo(9, 34);
    ctx.lineTo(4, 34);
    ctx.lineTo(7, 48);
    ctx.closePath();
    ctx.fill();
    void palette;
    ctx.restore();
  }
  function drawBroom(ctx, player, time) {
    ctx.save();
    ctx.translate(0, -26);
    ctx.rotate(-0.1 + Math.sin(time * 8) * 0.04);
    ctx.strokeStyle = "#6b4a2c";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-52, 8);
    ctx.lineTo(46, -4);
    ctx.stroke();
    ctx.fillStyle = "#caa96e";
    ctx.strokeStyle = "#4a3018";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-52, 8);
    ctx.lineTo(-80, -8);
    ctx.lineTo(-72, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#8a6a44";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-46, 2);
    ctx.lineTo(-40, -12);
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 240, 190, 0.75)";
    for (let i = 0; i < 3; i++) {
      const sx = -58 - (time * 150 + i * 34) % 80;
      ctx.fillRect(sx, -2 + Math.sin(time * 7 + i * 2) * 6, 4, 4);
    }
    ctx.restore();
  }
  function drawWitchGuardian(ctx, palette, boss, time) {
    ctx.save();
    ctx.translate(boss.x, boss.y);
    const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 150);
    aura.addColorStop(0, boss.defeated ? "rgba(220,200,255,0.35)" : "rgba(110,70,160,0.4)");
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(0, Math.sin(time * 2.1) * 8);
    ctx.save();
    ctx.rotate(0.12 + Math.sin(time * 3) * 0.03);
    ctx.strokeStyle = "#5a4028";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-95, 62);
    ctx.lineTo(85, 46);
    ctx.stroke();
    ctx.fillStyle = "#a8875a";
    ctx.strokeStyle = "#3a2a18";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-95, 62);
    ctx.lineTo(-128, 44);
    ctx.lineTo(-118, 76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = boss.defeated ? "#4a4456" : "#23202c";
    ctx.strokeStyle = "#0c0a10";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-20, -30);
    ctx.lineTo(20, -30);
    ctx.lineTo(38, 44);
    ctx.lineTo(22, 34);
    ctx.lineTo(10, 48);
    ctx.lineTo(-4, 34);
    ctx.lineTo(-18, 48);
    ctx.lineTo(-30, 36);
    ctx.lineTo(-40, 44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (const side of [-1, 1]) {
      const ang = side === 1 ? boss.armAngleR : boss.armAngleL;
      ctx.save();
      ctx.translate(side * 20, -18);
      ctx.rotate(ang * 0.6 + side * 0.5);
      ctx.strokeStyle = "#23202c";
      ctx.lineWidth = 11;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(side * 44, 6);
      ctx.stroke();
      ctx.fillStyle = "#e8dcc2";
      ctx.fillRect(side * 44 - 3, -2, 7, 16);
      ctx.strokeStyle = "#2a2018";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(side * 44 - 3, -2, 7, 16);
      ctx.restore();
    }
    ctx.fillStyle = "#c9b391";
    ctx.strokeStyle = "#14100c";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, -52, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#b89f7e";
    ctx.beginPath();
    ctx.moveTo(12, -52);
    ctx.lineTo(26, -44);
    ctx.lineTo(11, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = boss.defeated ? "#3d3450" : "#191420";
    ctx.strokeStyle = "#14100c";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-30, -62);
    ctx.lineTo(6, -118);
    ctx.lineTo(14, -66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#191420";
    ctx.beginPath();
    ctx.ellipse(0, -64, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#7a4fc0";
    ctx.fillRect(-24, -72, 48, 7);
    if (boss.defeated) {
      ctx.strokeStyle = "#14100c";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-8, -54, 4, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8, -54, 4, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -44, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#c77dff";
      if (Math.sin(time * 6) > -0.96) {
        ctx.beginPath();
        ctx.arc(-8, -54, 3.4, 0, Math.PI * 2);
        ctx.arc(8, -54, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#14100c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -40, 5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const a = time * 1.4 + i * Math.PI * 2 / 5;
      ctx.save();
      ctx.translate(Math.cos(a) * 78, Math.sin(a) * 52 - 10);
      ctx.rotate(a + time);
      ctx.fillStyle = "#2e2e34";
      ctx.strokeStyle = "#0c0c10";
      ctx.lineWidth = 1.6;
      ctx.fillRect(-7, -7, 14, 14);
      ctx.strokeRect(-7, -7, 14, 14);
      ctx.restore();
    }
    void palette;
    ctx.restore();
  }
  function drawGuardian(ctx, palette, boss, time) {
    if (boss.kind === "witch") {
      drawWitchGuardian(ctx, palette, boss, time);
      return;
    }
    if (boss.kind === "spider") {
      drawSpiderGuardian(ctx, palette, boss, time);
      return;
    }
    if (boss.kind === "matryona") {
      drawMatryonaPuppet(ctx, palette, boss, time);
      return;
    }
    ctx.save();
    ctx.translate(boss.x, boss.y);
    ctx.rotate(Math.sin(time * 1.7) * 0.045);
    ctx.strokeStyle = "rgba(235, 222, 198, 0.68)";
    ctx.lineWidth = 1.8;
    for (const sx of [-50, 0, 50]) {
      ctx.beginPath();
      ctx.moveTo(sx, -350);
      ctx.lineTo(sx, -45);
      ctx.stroke();
    }
    const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 112);
    aura.addColorStop(0, boss.defeated ? "rgba(255,226,142,0.55)" : "rgba(134,102,168,0.29)");
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 112, 0, Math.PI * 2);
    ctx.fill();
    if (boss.kind === "crow") {
      const wing = Math.sin(time * (boss.active ? 7 : 2.2)) * 15;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.fillStyle = boss.defeated ? palette.mossGreen || "#658f58" : "#302a3d";
        ctx.strokeStyle = "#d5b28b";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(24, 0);
        ctx.lineTo(92, -47 + wing);
        ctx.lineTo(73, 18);
        ctx.lineTo(51, 35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(36, 4);
        ctx.lineTo(77, -30 + wing);
        ctx.stroke();
        drawBrassBrad(ctx, 26, 0, 6);
        ctx.restore();
      }
      ctx.fillStyle = boss.defeated ? "#678e62" : "#302a3d";
      ctx.strokeStyle = "#d6b68d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 10, 32, 43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f5e4c3";
      ctx.beginPath();
      ctx.arc(0, -36, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const ex of [-10, 10]) {
        ctx.fillStyle = "#d8a952";
        ctx.beginPath();
        ctx.arc(ex, -38, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#241a1a";
        ctx.beginPath();
        ctx.arc(ex + 1, -38, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#e6b34c";
      ctx.beginPath();
      ctx.moveTo(-8, -25);
      ctx.lineTo(10, -25);
      ctx.lineTo(0, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawMaskingTape(ctx, -4, 35, 32, 12, 0.2);
    } else if (boss.kind === "leviathan") {
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.strokeStyle = boss.defeated ? "#89caa0" : "#344b55";
        ctx.lineWidth = 13;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(30, 15);
        ctx.quadraticCurveTo(74, 50 + Math.sin(time * 3 + side) * 14, 87, -10);
        ctx.stroke();
        ctx.strokeStyle = "#d7b993";
        ctx.lineWidth = 2;
        ctx.stroke();
        drawBrassBrad(ctx, 30, 16, 5);
        ctx.restore();
      }
      drawCardboardBlock(
        ctx,
        palette,
        -52,
        -48,
        104,
        101,
        boss.defeated ? palette.marshTeal : palette.kraftDark,
        { thickness: 7, shadowOffset: 7, radius: 9 }
      );
      ctx.fillStyle = "#f4e8cf";
      ctx.strokeStyle = "#3b291a";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-44, -35);
      ctx.quadraticCurveTo(-21, -48, 0, -28);
      ctx.quadraticCurveTo(21, -48, 44, -35);
      ctx.lineTo(40, 35);
      ctx.quadraticCurveTo(17, 22, 0, 43);
      ctx.quadraticCurveTo(-17, 22, -40, 35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(0, 43);
      ctx.stroke();
      for (const ex of [-19, 19]) {
        ctx.fillStyle = "#273d46";
        ctx.beginPath();
        ctx.arc(ex, -3, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawBrassBrad(ctx, 0, 42, 5);
    } else {
      ctx.fillStyle = boss.defeated ? "#8270a1" : "#2e253e";
      ctx.strokeStyle = "#d7bd91";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-24, -45);
      ctx.lineTo(24, -45);
      ctx.lineTo(54, 84);
      ctx.lineTo(-54, 84);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = "#e9b3bd";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-30, 67);
      ctx.lineTo(30, 67);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(side === 1 ? boss.armAngleR : boss.armAngleL);
        ctx.fillStyle = "#d6b589";
        ctx.strokeStyle = "#321d18";
        ctx.fillRect(27, -14, 52, 12);
        ctx.strokeRect(27, -14, 52, 12);
        drawBrassBrad(ctx, 27, -8, 5);
        ctx.restore();
      }
      ctx.fillStyle = "#e7dcc8";
      ctx.strokeStyle = "#33231b";
      ctx.lineWidth = 2.7;
      ctx.beginPath();
      ctx.moveTo(-23, -58);
      ctx.lineTo(0, -90);
      ctx.lineTo(23, -58);
      ctx.lineTo(19, -18);
      ctx.lineTo(-19, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = boss.defeated ? "#e7a65c" : "#ca6775";
      for (const ex of [-9, 9]) {
        ctx.beginPath();
        ctx.arc(ex, -48, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawMaskingTape(ctx, 0, 67, 38, 12, -0.12);
    }
    ctx.restore();
  }
  function drawBossTelegraph(ctx, boss, time) {
    if (!boss.active || boss.windupTimer <= 0) return;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 140, 120, ${0.48 + Math.sin(time * 24) * 0.21})`;
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 8]);
    if (boss.pendingPattern === "drop") {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(boss.aimX + i * 130, 215);
        ctx.lineTo(boss.aimX + i * 130, 590);
        ctx.stroke();
      }
    } else if (boss.pendingPattern === "ring") {
      ctx.beginPath();
      ctx.arc(boss.x, boss.y, 80 + Math.sin(time * 15) * 8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (boss.pendingPattern === "sweep") {
      for (const y of [538, 475]) {
        ctx.beginPath();
        ctx.moveTo(boss.arenaX + 50, y);
        ctx.lineTo(boss.arenaX + boss.arenaWidth - 50, y);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(boss.x, boss.y);
      ctx.lineTo(boss.aimX, boss.aimY);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(boss.aimX, boss.aimY, 16, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }
  function drawMatryonaPuppet(ctx, palette, boss, time) {
    ctx.save();
    const sway = Math.sin(time * 1.9) * 0.05;
    ctx.translate(boss.x, boss.y);
    ctx.strokeStyle = boss.defeated ? "rgba(255, 232, 150, 0.8)" : "rgba(235, 222, 198, 0.65)";
    ctx.lineWidth = 1.6;
    [
      [-42, -32],
      [42, -32],
      [-16, -64],
      [16, -64]
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(sx, -420);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    });
    ctx.rotate(sway);
    const aura = ctx.createRadialGradient(0, 0, 10, 0, 0, 115);
    aura.addColorStop(0, boss.defeated ? "rgba(255, 230, 140, 0.52)" : "rgba(210, 120, 130, 0.26)");
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 115, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5e3c23";
    ctx.beginPath();
    ctx.moveTo(-22 + 6, -24 + 5);
    ctx.lineTo(22 + 6, -24 + 5);
    ctx.lineTo(54 + 6, 76 + 5);
    ctx.lineTo(-54 + 6, 76 + 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#d7b486";
    ctx.beginPath();
    ctx.moveTo(-25, -26);
    ctx.lineTo(25, -26);
    ctx.lineTo(58, 79);
    ctx.lineTo(-58, 79);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = boss.defeated ? palette.crimsonVelvet || "#be494d" : "#6b3b4e";
    ctx.strokeStyle = "#2b1810";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-22, -24);
    ctx.lineTo(22, -24);
    ctx.lineTo(52, 74);
    ctx.lineTo(-52, 74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f3e5c7";
    ctx.beginPath();
    ctx.moveTo(-14, -12);
    ctx.lineTo(14, -12);
    ctx.lineTo(26, 68);
    ctx.lineTo(-26, 68);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const restored = boss.knots.filter((k) => k.restored).length;
    const stripeColors = ["#45c77e", "#f5c242", "#e35656", "#45c77e", "#f5c242", "#e35656"];
    stripeColors.forEach((sc, i) => {
      ctx.strokeStyle = i < restored ? sc : "rgba(110, 88, 72, 0.35)";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-11 - i * 2, 15 + i * 10);
      ctx.lineTo(11 + i * 2, 15 + i * 10);
      ctx.stroke();
    });
    const drawArm = (side, ang) => {
      ctx.save();
      ctx.translate(side * 28, -14);
      ctx.rotate(ang);
      ctx.fillStyle = "#e5cfa9";
      ctx.strokeStyle = "#2d1a10";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-8, -6, side * 52, 16, 7);
      ctx.fill();
      ctx.stroke();
      if (side === 1 && !boss.defeated) {
        ctx.save();
        ctx.translate(46, 2);
        const snip = Math.abs(Math.sin(time * 5)) * 0.35;
        ctx.strokeStyle = "#332014";
        ctx.fillStyle = "#c8c3b8";
        ctx.lineWidth = 2;
        ctx.save();
        ctx.rotate(-0.2 - snip);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(38, -7);
        ctx.lineTo(34, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.rotate(0.2 + snip);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(38, 7);
        ctx.lineTo(34, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        drawBrassBrad(ctx, 4, 0, 3.5);
        ctx.restore();
      }
      drawBrassBrad(ctx, 0, 2, 4.5);
      ctx.restore();
    };
    drawArm(-1, boss.armAngleL);
    drawArm(1, boss.armAngleR);
    ctx.fillStyle = boss.defeated ? "#e6a944" : "#85584a";
    ctx.strokeStyle = "#2c1910";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, -54, 38, Math.PI, 0);
    ctx.lineTo(30, -42);
    ctx.lineTo(-30, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f6ebd5";
    ctx.beginPath();
    ctx.arc(0, -46, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(224, 112, 108, 0.45)";
    ctx.beginPath();
    ctx.arc(-12, -41, 4.5, 0, Math.PI * 2);
    ctx.arc(12, -41, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2c1910";
    ctx.fillStyle = "#2c1910";
    ctx.lineWidth = 2.2;
    if (boss.defeated) {
      [-8, 8].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, -49, 4.5, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(0, -39, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-8, -48, 3, 0, Math.PI * 2);
      ctx.arc(8, -48, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-14, -54);
      ctx.lineTo(-5, -56);
      ctx.moveTo(14, -54);
      ctx.lineTo(5, -56);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -33, 5, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawBossProjectiles(ctx, boss, time) {
    for (const p of boss.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle + time * 4);
      if (p.kind === "scissor_wave") {
        ctx.fillStyle = "#e8d7b8";
        ctx.strokeStyle = "#3b1e16";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, -0.7, 0.7);
        ctx.arc(-6, 0, p.radius * 0.85, 0.65, -0.65, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (p.kind === "shadow_shard") {
        ctx.fillStyle = "#613d68";
        ctx.strokeStyle = "#efbdce";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -p.radius);
        ctx.lineTo(p.radius, p.radius);
        ctx.lineTo(-p.radius, p.radius * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "#251e30";
        ctx.strokeStyle = "#d9b98c";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  function drawNastya(ctx, _palette, player, time, chapter) {
    const cx = player.x + player.w / 2;
    const bottomY = player.y + player.h;
    ctx.save();
    ctx.translate(cx, bottomY);
    if (player.invulnTimer > 0 && Math.floor(player.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.5;
    }
    const glowR = 95 + player.lanternGlow * 65 + Math.sin(time * 4) * 6;
    const lanternHalo = ctx.createRadialGradient(player.facing * 14, -30, 8, player.facing * 14, -30, glowR);
    lanternHalo.addColorStop(0, `rgba(255, 232, 148, ${0.38 + player.lanternGlow * 0.25})`);
    lanternHalo.addColorStop(0.55, "rgba(255, 206, 112, 0.12)");
    lanternHalo.addColorStop(1, "rgba(255, 195, 90, 0)");
    ctx.fillStyle = lanternHalo;
    ctx.beginPath();
    ctx.arc(player.facing * 14, -30, glowR, 0, Math.PI * 2);
    ctx.fill();
    if (player.onGround) {
      ctx.fillStyle = "rgba(20, 12, 6, 0.34)";
      ctx.beginPath();
      ctx.ellipse(2, 1, 18, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (player.gliding) {
      if (chapter && chapter.broom) {
        drawBroom(ctx, player, time);
      } else {
      ctx.save();
      ctx.translate(0, -64);
      const flutter = Math.sin(time * 12) * 0.05;
      ctx.rotate(flutter);
      ctx.strokeStyle = "#efe3c8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.lineTo(-6, 26);
      ctx.moveTo(22, 4);
      ctx.lineTo(6, 26);
      ctx.stroke();
      ctx.fillStyle = "#f6ebd2";
      ctx.strokeStyle = "#362213";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(-42, 6);
      ctx.lineTo(-14, 10);
      ctx.lineTo(0, 2);
      ctx.lineTo(14, 10);
      ctx.lineTo(42, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(130, 92, 50, 0.5)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 2);
      ctx.moveTo(0, -14);
      ctx.lineTo(-14, 10);
      ctx.moveTo(0, -14);
      ctx.lineTo(14, 10);
      ctx.stroke();
      ctx.restore();
      }
    }
    const absScaleX = Math.abs(player.visualScaleX);
    const runBob = player.onGround && Math.abs(player.vx) > 25 ? Math.abs(Math.sin(player.runCycle)) * 4 : 0;
    const runTilt = player.onGround ? player.vx / 320 * 0.09 : Math.max(-0.14, Math.min(0.14, player.vy * 25e-5));
    ctx.translate(0, -runBob);
    ctx.rotate(runTilt);
    ctx.scale(player.squashX, player.squashY);
    if (absScaleX < 0.18) {
      ctx.fillStyle = "#7c5530";
      ctx.strokeStyle = "#2d1c10";
      ctx.lineWidth = 2;
      ctx.fillRect(-3.5, -58, 7, 58);
      ctx.strokeRect(-3.5, -58, 7, 58);
      ctx.restore();
      return;
    }
    ctx.scale(player.visualScaleX, 1);
    const legSwing = player.onGround && Math.abs(player.vx) > 20 ? Math.sin(player.runCycle) * 0.45 : player.onGround ? 0 : 0.3;
    const drawSilhouette = (ox, oy, fill, expand = 0) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(ox, oy - 44, 15 + expand, 0, Math.PI * 2);
      ctx.roundRect(ox - 13 - expand, oy - 34 - expand, 26 + expand * 2, 26 + expand * 2, 8);
      ctx.fill();
    };
    drawSilhouette(3.5, 2, "#734e2c", 2.5);
    drawSilhouette(0, 0, "#e3c79e", 3.2);
    [-5, 5].forEach((lx, idx) => {
      ctx.save();
      ctx.translate(lx, -13);
      ctx.rotate(idx === 0 ? legSwing : -legSwing);
      ctx.fillStyle = "#5c3c24";
      ctx.strokeStyle = "#2b1a10";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-3.5, 0, 7, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    const braidSway = Math.sin(time * 5 + player.runCycle) * 0.14 - player.vx * 8e-4;
    ctx.save();
    ctx.translate(-9, -40);
    ctx.rotate(braidSway);
    ctx.fillStyle = "#6c3f24";
    ctx.strokeStyle = "#2c190f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-4, 7, 4.5, 6, 0.25, 0, Math.PI * 2);
    ctx.ellipse(-6, 15, 4, 5.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#d94848";
    ctx.beginPath();
    ctx.arc(-7, 20, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#3b7b7d";
    ctx.strokeStyle = "#2b1a10";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-10, -22);
    ctx.lineTo(10, -22);
    ctx.lineTo(15, -9);
    ctx.lineTo(-15, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e09a43";
    ctx.beginPath();
    ctx.roundRect(-11, -35, 22, 16, 5);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#f8eed6";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-7, -32);
    ctx.lineTo(0, -28);
    ctx.lineTo(7, -32);
    ctx.stroke();
    ctx.fillStyle = "#f9e3c6";
    ctx.strokeStyle = "#2c1a10";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -45, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#6c3f24";
    ctx.beginPath();
    ctx.arc(0, -47, 13.4, Math.PI * 0.92, Math.PI * 2.08);
    ctx.quadraticCurveTo(5, -45, -1, -50);
    ctx.quadraticCurveTo(-7, -45, -13, -46);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(229, 114, 108, 0.5)";
    ctx.beginPath();
    ctx.arc(5, -41, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#24140b";
    ctx.beginPath();
    ctx.arc(6.5, -45, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#3c2214";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(5, -40, 3, 0.1 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    ctx.save();
    ctx.translate(7, -30);
    const armBob = Math.sin(time * 3.5) * 0.08 - player.lanternGlow * 0.35;
    ctx.rotate(armBob);
    ctx.strokeStyle = "#e09a43";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(11, 3);
    ctx.stroke();
    ctx.strokeStyle = "#2c1a10";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.translate(13, 4);
    ctx.fillStyle = "#fff1a6";
    ctx.strokeStyle = "#382212";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-5, 3, 10, 12, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#5a391e";
    ctx.beginPath();
    ctx.moveTo(-7, 3);
    ctx.lineTo(0, -2);
    ctx.lineTo(7, 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }
  function drawParticles(ctx, particles) {
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (p.shape === "sparkle" || p.shape === "chalk") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "confetti" || p.shape === "leaf") {
        ctx.fillStyle = p.color;
        ctx.strokeStyle = "rgba(40, 24, 12, 0.45)";
        ctx.lineWidth = 1;
        ctx.fillRect(-p.size, -p.size * 0.6, p.size * 2, p.size * 1.2);
        ctx.strokeRect(-p.size, -p.size * 0.6, p.size * 2, p.size * 1.2);
      } else if (p.shape === "heart") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(-p.size * 0.4, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.arc(p.size * 0.4, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "ink") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  function drawWorldPrompt(ctx, x, y, keyHint, text, time) {
    const bob = Math.sin(time * 4) * 3.5;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.font = "700 17px Caveat, cursive";
    const full = `${keyHint}  ${text}`;
    const w = Math.max(106, ctx.measureText(full).width + 28);
    const h = 32;
    ctx.fillStyle = "rgba(20, 12, 6, 0.36)";
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 3, -h + 4, w, h, 8);
    ctx.fill();
    ctx.fillStyle = "#f6ebd2";
    ctx.strokeStyle = "#3b2413";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h, w, h, 8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(0, 7);
    ctx.lineTo(6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#351f10";
    ctx.textAlign = "center";
    ctx.fillText(full, 0, -10);
    ctx.restore();
  }
  function drawDioramaFrame(ctx, palette, viewW, viewH, isTheater, ambientTint) {
    ctx.save();
    ctx.fillStyle = ambientTint;
    ctx.fillRect(0, 0, viewW, viewH);
    const vig = ctx.createRadialGradient(
      viewW / 2,
      viewH / 2,
      Math.min(viewW, viewH) * 0.34,
      viewW / 2,
      viewH / 2,
      Math.max(viewW, viewH) * 0.72
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(18, 10, 5, 0.42)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewW, viewH);
    const curtainW = isTheater ? Math.min(72, viewW * 0.07) : Math.min(22, viewW * 0.02);
    ctx.fillStyle = isTheater ? palette.crimsonVelvet || "#8e3236" : palette.kraftDark || "#8a633e";
    ctx.strokeStyle = "#2d1a0f";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(curtainW + (isTheater ? 16 : 0), 0);
    ctx.quadraticCurveTo(curtainW * 0.55, viewH * 0.48, curtainW * 0.85, viewH);
    ctx.lineTo(0, viewH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(viewW, 0);
    ctx.lineTo(viewW - curtainW - (isTheater ? 16 : 0), 0);
    ctx.quadraticCurveTo(viewW - curtainW * 0.55, viewH * 0.48, viewW - curtainW * 0.85, viewH);
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const topLip = isTheater ? 26 : 12;
    ctx.fillStyle = isTheater ? palette.crimsonVelvet || "#8e3236" : palette.kraftDark || "#8a633e";
    ctx.fillRect(0, 0, viewW, topLip);
    ctx.beginPath();
    ctx.moveTo(0, topLip);
    ctx.lineTo(viewW, topLip);
    ctx.stroke();
    ctx.restore();
  }

  // src/game/story.ts
  var POSTCARDS = {
    pc_workshop: {
      id: "pc_workshop",
      chapter: 1,
      title: "Открытка №1: «Запах клея и корицы»",
      subtitle: "Найдено на Опушке Мастерской",
      text: "«Настюша, если когда-нибудь станет грустно в дождливый день — достань старый гофрокартон и белый мелок. Всё, что нарисовано с добрым сердцем, однажды оживёт». — Бабушка Вера, 1978 г.",
      illustration: "workshop"
    },
    pc_canopy: {
      id: "pc_canopy",
      chapter: 2,
      title: "Открытка №2: «Крылья из обрезков»",
      subtitle: "Найдена в Бумажных Кронах",
      text: "«Когда я вырезала ворона, он получился слишком большим. Я не выбросила его: приклеила к коробке нитку. Теперь он сторожит лес и боится, что кто-нибудь снова отрежет ему крылья». Бабушка Вера.",
      illustration: "workshop"
    },
    pc_marsh: {
      id: "pc_marsh",
      chapter: 3,
      title: "Открытка №3: «Бумажный кораблик»",
      subtitle: "Найдено на Болоте Клякс",
      text: "На обороте нарисован сложенный из тетрадного листа кораблик и подпись чернилами: «Даже если прольётся тушь, не рви лист — просто преврати кляксу в звёздное небо или смешного совёнка!»",
      illustration: "marsh"
    },
    pc_flight: {
      id: "pc_flight",
      chapter: 4,
      title: "Открытка №4: «Выше бумажных облаков»",
      subtitle: "Найдена во время полёта на Оригами-Планере",
      text: "«Если сложить лист по линиям ветра, он не просто упадёт красиво — он выберет свой путь. Главное в полёте не бояться менять направление».",
      illustration: "marsh"
    },
    pc_archive: {
      id: "pc_archive",
      chapter: 5,
      title: "Открытка №5: «Книга без последней страницы»",
      subtitle: "Найдена в Затонувшем Архиве",
      text: "«Я нарисовала хранителя старых страниц. Он запоминал истории, которые мы с Верой не успели закончить. Однажды вода смыла его имя. Если встретишь его, назови хранителем, а не чудовищем».",
      illustration: "marsh"
    },
    pc_unfinished: {
      id: "pc_unfinished",
      chapter: 6,
      title: "Открытка №6: «Неоконченный пейзаж»",
      subtitle: "Найдена на Недорисованной Опушке",
      text: "«Я всегда оставляла в макете одну поляну простым карандашным наброском. Так легче заметить, чего ей не хватает. Иногда заходила туда просто посидеть и придумать новый цвет».",
      illustration: "cottage"
    },
    pc_cottage: {
      id: "pc_cottage",
      chapter: 7,
      title: "Открытка №7: «Кукла в коробке»",
      subtitle: "Найдено в Шепчущем Бору",
      text: "«Я вырезала для своего картонного театра главную хранительницу — Матрёну. Она берегла краски леса, пока я была маленькой. Когда я выросла, коробка переехала на чердак... Надеюсь, однажды её снова откроют».",
      illustration: "cottage"
    },
    pc_dungeon: {
      id: "pc_dungeon",
      chapter: 10,
      title: "Открытка №10: «Грибы, которые светятся»",
      subtitle: "Найдена в Подземелье под Шепчущим Бором",
      text: "«В подвале старого дома росли грибы. Я боялась темноты, пока не заметила, что они светятся сами. С тех пор в каждом тёмном углу ищу маленький огонёк — и он всегда находится».",
      illustration: "cottage"
    },
    pc_night: {
      id: "pc_night",
      chapter: 8,
      title: "Открытка №8: «Маленький огонёк»",
      subtitle: "Найдена в Ночном Бору",
      text: "«На ночь оставляла Матрёне один фонарик. Она думала, что я забыла про неё, а я просто боялась разбудить её. Бывает, молчание ранит сильнее слов».",
      illustration: "cottage"
    },
    pc_yaga: {
      id: "pc_yaga",
      chapter: 9,
      title: "Открытка №9: «Сказка, рассказанная на ночь»",
      subtitle: "Найдена в Лесу Бабы Яги",
      text: "«Каждую ночь я рассказывала Насте сказку про лес Бабы Яги. Она слушала и рисовала его по-своему: кривые деревья, туман, избушку на курьих ножках. Я не мешала — так рождаются настоящие сказки».",
      illustration: "cottage"
    },
    pc_backstage: {
      id: "pc_backstage",
      chapter: 11,
      title: "Открытка №11: «Нитки и узелки»",
      subtitle: "Найдена за кулисами Театра",
      text: "«Шесть узелков на платье куклы: сосновый запах, звон дождя, горячая лампа, первая сказка, мамина улыбка и обещание вернуться. Эти воспоминания сильнее любых ножниц».",
      illustration: "theater"
    },
    pc_burning: {
      id: "pc_burning",
      chapter: 13,
      title: "Открытка №13: «Пепел и новый мелок»",
      subtitle: "Найдена в Горящем Картоне",
      text: "«Даже если сцена сгорит, бумага запомнит рисунок. Возьми новый мелок и начни с первой тропинки. Пока есть руки, которые рисуют, сказка не закончится».",
      illustration: "theater"
    },
    pc_char1: {
      id: "pc_char1",
      chapter: 14,
      title: "Открытка №14: «Уголь не врёт»",
      subtitle: "Найдена на Угольной опушке",
      text: "«Первый набросок всегда делают углем: его легко стереть и начать заново. Не бойся черновиков — бойся пустого листа».",
      illustration: "cottage"
    },
    pc_char2: {
      id: "pc_char2",
      chapter: 17,
      title: "Открытка №15: «Выше туч»",
      subtitle: "Найдена во время полёта на метле",
      text: "«Сверху даже самый страшный лес похож на рисунок. Запомни это, когда станет страшно: ты всегда больше, чем твой страх».",
      illustration: "marsh"
    },
    pc_theater: {
      id: "pc_theater",
      chapter: 12,
      title: "Открытка №12: «Занавес не закрывается»",
      subtitle: "Найдено у Театра Теней",
      text: "«Сказка не заканчивается, когда гаснет настольная лампа. Она ждёт тех, кто не боится взять мелок и дорисовать тропинку к чужому сердцу».",
      illustration: "theater"
    }
  };
  var DIALOGUES = {
    ch1_intro: {
      id: "ch1_intro",
      onCompleteFlag: "met_glade",
      lines: [
        {
          speaker: "narrator",
          speakerName: "Сказка на картоне",
          text: "Окно в бабушкиной мастерской хлопнуло от ветра, настольная лампа мигнула — и Настя очутилась прямо внутри своего картонного макета леса!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "curious",
          text: "Ой!.. Мои руки, платье, деревья вокруг — всё сделано из гофрокартона и раскрашено моей гуашью! Но почему краски на горизонте такие блёклые?"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "determined",
          text: "Вон там на пеньке сидит мой нарисованный совёнок! Пойду спрошу у него, что случилось с лесом."
        }
      ]
    },
    ch1_fyodor: {
      id: "ch1_fyodor",
      onCompleteFlag: "talked_fyodor",
      lines: [
        {
          speaker: "fyodor",
          speakerName: "Совёнок Фёдор",
          mood: "worried",
          text: "Ух-ух! Настя, неужели это ты?! Я тебя сразу узнал по косичке и красной ленточке — ты ведь сама приклеила мне крылья на латунные гвоздики!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "curious",
          text: "Фёдор, ты говоришь! Расскажи, пожалуйста, почему деревья теряют цвет и куда пропали тропинки?"
        },
        {
          speaker: "fyodor",
          speakerName: "Совёнок Фёдор",
          mood: "worried",
          text: "Ночью из глубины чащи пришла таинственная Вырезалка с картонными ножницами. Она перерезала три Нити Красок — Изумрудную, Золотую и Алую!",
          choices: [
            {
              label: "«Я найду все три Нити и спасу лес!»",
              flag: "brave_promise",
              responseLines: [
                {
                  speaker: "fyodor",
                  speakerName: "Совёнок Фёдор",
                  mood: "happy",
                  text: "Вот это дух настоящей художницы! У тебя в руках Меловой Фонарик — нажми кнопку Фонарика рядом с бледными меловыми контурами, и они станут твёрдыми мостиками!"
                }
              ]
            },
            {
              label: "«А почему Вырезалка так поступила? Она злая?»",
              flag: "empathetic_question",
              responseLines: [
                {
                  speaker: "fyodor",
                  speakerName: "Совёнок Фёдор",
                  mood: "curious",
                  text: "Странно... Когда она уходила, я услышал, как она шепчет: «Если сказка закончится, нас выбросят». Но без красок лес рассыплется! Свет твоего Мелового Фонарика оживит меловые мосты и прогонит Чернильных Клякс."
                }
              ]
            }
          ]
        },
        {
          speaker: "fyodor",
          speakerName: "Совёнок Фёдор",
          mood: "warm",
          text: "Сначала отыщи бумажные Знаки на верхних ветках. Они открывают арки между уровнями. А Изумрудную Нить охраняет Чернильный Ворон в самом сердце Бумажных Крон!"
        }
      ]
    },
    ch1_fyodor_repeat: {
      id: "ch1_fyodor_repeat",
      lines: [
        {
          speaker: "fyodor",
          speakerName: "Совёнок Фёдор",
          mood: "warm",
          text: "Ищи бумажные Знаки на верхних ветках: прыгай с грибных шляпок. Свет фонарика делает меловые мосты настоящими. Изумрудная Нить ждёт за Бумажными Кронами!"
        }
      ]
    },
    ch2_arkadiy: {
      id: "ch2_arkadiy",
      onCompleteFlag: "met_arkadiy",
      unlockGlide: true,
      lines: [
        {
          speaker: "arkadiy",
          speakerName: "Жаб-Переплётчик Аркадий",
          mood: "sad",
          text: "Ква-хруст... Какое горе! Мои бумажные мосты через Чернильное Болото совсем размокли, а озорные Вороны-Оригами унесли мой любимый клей!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "warm",
          text: "Не расстраивайтесь, Аркадий! Вы потрясающий мастер — вон какие у вас чудесные очки из фольги.",
          choices: [
            {
              label: "Поправить его картонную шляпу-кораблик",
              flag: "fixed_hat",
              responseLines: [
                {
                  speaker: "arkadiy",
                  speakerName: "Жаб-Переплётчик Аркадий",
                  mood: "happy",
                  text: "Ого, сразу стало уютнее! Добрые руки сразу чувствуются — точь-в-точь как у той девочки, что давным-давно клеила здесь наш старый театр."
                }
              ]
            },
            {
              label: "Пообещать нарисовать ему новую переплётную мастерскую",
              flag: "promised_shop",
              responseLines: [
                {
                  speaker: "arkadiy",
                  speakerName: "Жаб-Переплётчик Аркадий",
                  mood: "happy",
                  text: "Ква-ах! С полочками для цветного картона?! Тогда я просто обязан помочь тебе добраться до Золотой Нити!"
                }
              ]
            }
          ]
        },
        {
          speaker: "arkadiy",
          speakerName: "Жаб-Переплётчик Аркадий",
          mood: "happy",
          text: "Держи мой секретный Оригами-Планер! Удерживай кнопку ПРЫЖКА в воздухе — и бумажные крылья раскроются, позволяя плавно парить над чернильными обрывами!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "happy",
          text: "Ух ты, настоящий бумажный планер! Спасибо, Аркадий! Теперь я точно долечу до Золотой Нити за плакучей ивой!"
        }
      ]
    },
    ch2_arkadiy_repeat: {
      id: "ch2_arkadiy_repeat",
      lines: [
        {
          speaker: "arkadiy",
          speakerName: "Жаб-Переплётчик Аркадий",
          mood: "warm",
          text: "Удерживай ПРЫЖОК в полёте, чтобы раскрыть Оригами-Планер! И остерегайся Бумажных Ворон — свет твоего Фонарика превращает их в безвредный фейерверк из конфетти."
        }
      ]
    },
    ch3_shurshik: {
      id: "ch3_shurshik",
      onCompleteFlag: "met_shurshik",
      lines: [
        {
          speaker: "shurshik",
          speakerName: "Лисёнок Шуршик",
          mood: "curious",
          text: "Шурх-шурх! Тише, Настя! Здесь старый картон хрустит и сгибается под ногами, как страницы старой книги. Но я знаю тайную тропу к Избушке!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "happy",
          text: "Какой милый бумажный лисёнок! Ты знаешь, кто такая Вырезалка? Почему она прячется в глубине леса?"
        },
        {
          speaker: "shurshik",
          speakerName: "Лисёнок Шуршик",
          mood: "sad",
          text: "Я подсмотрел в замочную скважину Театра Теней... Она вовсе не чудовище! Это старая кукла Матрёна — её вырезала твоя бабушка Вера пятьдесят лет назад."
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "curious",
          text: "Бабушкина кукла?! Так значит, этот лес начался не с моего рисунка — я просто дорисовала бабушкину старую коробку на чердаке!"
        },
        {
          speaker: "shurshik",
          speakerName: "Лисёнок Шуршик",
          mood: "warm",
          text: "Да! Матрёна провела в тёмной коробке столько лет, что испугалась: вдруг ты закончишь рисунок, наиграешься и снова спрячешь всех во тьму? Поэтому она забрала краски, чтобы остановить время..."
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "determined",
          text: "Бедная Матрёна... Нам нужно найти последнюю Алую Нить, подняться на потоках бумажных мехов и поговорить с ней! Я докажу ей, что никто её не забудет."
        }
      ]
    },
    ch3_shurshik_repeat: {
      id: "ch3_shurshik_repeat",
      lines: [
        {
          speaker: "shurshik",
          speakerName: "Лисёнок Шуршик",
          mood: "warm",
          text: "Осторожнее со сгибающимися картонными мостиками — они держат недолго! А над гармошками-мехами раскрывай свой планер, ветер поднимет тебя прямо к облакам!"
        }
      ]
    },
    ch4_matryona_intro: {
      id: "ch4_matryona_intro",
      onCompleteFlag: "matryona_met",
      triggerBossStart: true,
      lines: [
        {
          speaker: "matryona",
          speakerName: "Хранительница Матрёна",
          mood: "sad",
          text: "Стой, маленькая художница... Не подходи ближе к кулисам! Ты собрала все три Нити Красок, но я не отдам тебе занавес!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "warm",
          text: "Матрёна! Я знаю, кто ты. Моя бабушка Вера берегла тебя, я нашла её открытки! Она никогда не хотела тебя забывать."
        },
        {
          speaker: "matryona",
          speakerName: "Хранительница Матрёна",
          mood: "worried",
          text: "Нет!.. Все дети вырастают, закрывают коробки и гасят лампы! Если я обрежу нити сказки, лес замрёт — и никто больше не уйдёт... Отойди, мои ножницы защитят сцену!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "determined",
          text: "Я не буду с тобой драться, Матрёна! На сцене висят шесть потухших Узелков Памяти. Я зажгу их Меловым Фонариком, даже если это будет нелегко!"
        }
      ]
    },
    ch4_matryona_healed: {
      id: "ch4_matryona_healed",
      onCompleteFlag: "game_completed",
      triggerVictory: true,
      lines: [
        {
          speaker: "matryona",
          speakerName: "Хранительница Матрёна",
          mood: "warm",
          text: "Ах... Эти краски... Запах соснового клея, тёплый свет лампы и смех Веры... Я вспомнила! Настоящая сказка не умирает, когда её передают дальше!"
        },
        {
          speaker: "nastya",
          speakerName: "Настя",
          mood: "happy",
          text: "Смотри, Матрёна! Все три Нити снова сплелись, и весь Картонный Лес расцвёл! Пойдём со мной — я поставлю тебя на самую светлую полку в мастерской, рядом с окном."
        },
        {
          speaker: "matryona",
          speakerName: "Хранительница Матрёна",
          mood: "happy",
          text: "Спасибо тебе, Настенька. Ты — чудесная художница. Возьми Картонный Билет Возвращения... Но приходи в гости на сцену, когда за окном снова пойдёт дождь!"
        }
      ]
    },
    ch1_canopy_intro: {
      id: "ch1_canopy_intro",
      lines: [
        { speaker: "narrator", speakerName: "Бумажные Кроны", text: "Дорожки превратились в лабиринт ветвей. По обрывкам картона тянулась чернильная тень огромного ворона." },
        { speaker: "nastya", speakerName: "Настя", text: "Здесь уже два Знака! Придётся забраться выше, прежде чем искать ворона." }
      ]
    },
    ch2_marsh_intro: {
      id: "ch2_marsh_intro",
      lines: [
        { speaker: "narrator", speakerName: "Чернильное Болото", text: "Изумрудная Нить вернула цвет лесу. Но впереди лежало болото, где страницы уходили под воду, а мосты скользили, как бумажные лодки." },
        { speaker: "nastya", speakerName: "Настя", text: "На причале ждёт жаба в бумажной шляпе. Может, она знает путь через топь?" }
      ]
    },
    ch2_flight_intro: {
      id: "ch2_flight_intro",
      lines: [
        { speaker: "narrator", speakerName: "Полёт над Вершинами", text: "Ветер подхватил Оригами-Планер и поднял Настю над картонными вершинами. До самого Затонувшего Архива предстоял длинный путь по воздуху." },
        { speaker: "nastya", speakerName: "Настя", text: "Я буду лететь вперёд, а мне нужно только выбирать высоту! Стрелки или W/S — вверх и вниз, A/D меняют скорость. Если удерживать Пробел или кнопку прыжка, планер потянется выше." },
        { speaker: "arkadiy", speakerName: "Голос Аркадия", text: "Ква-берегись ножниц, чернильных облаков и стай ворон! Смотри вперёд: каждое препятствие движется по своему ритму. Не спеши, Настя, воздушный поток поможет!" }
      ]
    },
    ch3_unfinished_intro: {
      id: "ch3_unfinished_intro",
      lines: [
        { speaker: "narrator", speakerName: "Недорисованная Опушка", text: "За страницей Архива оказался карандашный набросок: деревья намечены контуром, трава не раскрашена, а некоторые тропинки существуют лишь в виде меловых штрихов." },
        { speaker: "nastya", speakerName: "Настя", text: "Здесь будто остановилась бабушкина кисть. Но враги и ловушки уже настоящие! Отыщу два Знака на этой странице и помогу ей найти дорогу к цветному лесу." }
      ]
    },
    ch4_burning_intro: {
      id: "ch4_burning_intro",
      lines: [
        { speaker: "narrator", speakerName: "Горящая сцена", text: "Когда Матрёна зажгла последний узелок, старый картонный театр вспыхнул. Пламя бежало всё быстрее, пожирая декорации, занавес и Меловые мосты." },
        { speaker: "nastya", speakerName: "Настя", text: "Огонь уже позади! Нельзя останавливаться — нужно бежать по крышам, грибам и поручням до самого выхода. У меня есть время, только если я не буду медлить!" }
      ]
    },
    ch4_burning_escape: {
      id: "ch4_burning_escape",
      triggerVictory: true,
      lines: [
        { speaker: "narrator", speakerName: "Спасение", text: "Настя перепрыгнула последнюю горящую балку и выбежала из огня. Но вместо свежего воздуха её встретила серая бумага: краски сгорели, и она упала прямо на чужой макет." },
        { speaker: "nastya", speakerName: "Настя", text: "Где это я? Всё серое, нарисовано углем... Стоп. Этот почерк я узнаю. Это макет Ведьмы!" }
      ]
    },
    ch3_dungeon_intro: {
      id: "ch3_dungeon_intro",
      lines: [
        { speaker: "narrator", speakerName: "Пещера под Колодцем", text: "Ход из колодца привёл в сырую пещеру. С потолка капало, под ногами хрустели сухие листья, а вдалеке слышался мерный грохот." },
        { speaker: "nastya", speakerName: "Настя", text: "Сначала ловушки и прыжки: шипы, осыпающийся пол, камни с потолка. А потом... что это так грохочет?" },
        { speaker: "narrator", speakerName: "Пещера под Колодцем", text: "По дальнему коридору катился огромный картонный валун. В глубине пещеры его ждал Паук-Прядильщик." }
      ]
    },
    boss_spider_intro: {
      id: "boss_spider_intro",
      triggerBossStart: true,
      lines: [
        { speaker: "narrator", speakerName: "Паук-Прядильщик", text: "Ш-ш-ш... Кто зажёг свет в моём подземелье? Я спрял темноту, чтобы никто не нашёл дорогу в Театр. Свет приносит боль тем, кто долго был один." },
        { speaker: "nastya", speakerName: "Настя", text: "Бабушка говорила: в темноте боятся не света, а одиночества. Я зажгу твои четыре узелка Меловым Фонариком — и ты вспомнишь, как выглядит день." }
      ]
    },
    boss_spider_win: {
      id: "boss_spider_win",
      lines: [
        { speaker: "narrator", speakerName: "Паук-Прядильщик", text: "Тысячи нитей... и ни одна не держит страх. Свети, маленькая художница. Наверху тебя ждёт ночной бор, а мой грот отныне будет тёплым." },
        { speaker: "nastya", speakerName: "Настя", text: "Спасибо, Прядильщик. Теперь и в подземелье есть свет." }
      ]
    },
    ch4_yaga_intro: {
      id: "ch4_yaga_intro",
      lines: [
        { speaker: "nastya", speakerName: "Настя", text: "Бабушка рассказывала мне сказку про лес Бабы Яги, и я сама добавила этот лес в макет. Только деревья получились кривыми, вместо ям вышла грязь, а в тумане бродит нечисть..." },
        { speaker: "narrator", speakerName: "Лес Бабы Яги", text: "Чёрные тучи висели низко, как мокрый картон. Вдалеке, на курьих ножках, стояла избушка и поворачивалась, будто прислушиваясь к шагам." },
        { speaker: "nastya", speakerName: "Настя", text: "Это мой самый мрачный рисунок. Но я не боюсь: это ведь просто картон. Главное — не застрять в грязи. А в конце тропинки старый колодец: бабушка говорила, что на его дне всегда есть дверь." }
      ]
    },
    ch4_yaga_win: {
      id: "ch4_yaga_win",
      lines: [
        { speaker: "yaga", speakerName: "Баба Яга", text: "Ух, какая проворная! Все яйца собрала, как в старой игре. Ладно уж, открою тебе ход в пещеру. Там, внизу, не зевай: ловушек много, а сзади покатится валун." },
        { speaker: "nastya", speakerName: "Настя", text: "Спасибо, Баба Яга! Я не боюсь — я ведь сама этот лес нарисовала." }
      ]
    },
    ch2_archive_intro: {
      id: "ch2_archive_intro",
      lines: [
        { speaker: "narrator", speakerName: "Затонувший Архив", text: "Под водой скрывались рисунки и истории бабушки Веры. Их сторожил чернильный хранитель, которого никто уже не называл по имени." },
        { speaker: "nastya", speakerName: "Настя", text: "Здесь лодки движутся, а меловые мосты исчезают. Сначала отыщу все три Знака, потом встречусь с хранителем!" }
      ]
    },
    ch3_pine_intro: {
      id: "ch3_pine_intro",
      lines: [
        { speaker: "narrator", speakerName: "Башня Шепчущего Бора", text: "Золотая Нить озарила путь к исполинской картонной сосне-башне, уходящей ярусами под самые облака." },
        { speaker: "nastya", speakerName: "Настя", text: "Какая высота! Нужно подняться на самую вершину башни через ветряные шахты и сгибающиеся мосты... А кто там шуршит у избушки?" }
      ]
    },
    ch3_night_intro: {
      id: "ch3_night_intro",
      lines: [
        { speaker: "narrator", speakerName: "Ночной Бор Фонарей", text: "Настольная лампа погасла. Лес исчез во тьме, и только Меловой Фонарик Насти вырезал в ней маленький круг света." },
        { speaker: "nastya", speakerName: "Настя", text: "Я вижу дорогу лишь рядом с собой. Вспышка фонарика на миг осветит путь дальше. Надо прислушиваться к крыльям ночных мотыльков!" }
      ]
    },
    ch4_backstage_intro: {
      id: "ch4_backstage_intro",
      lines: [
        { speaker: "narrator", speakerName: "Театр Теней", text: "Три Нити Красок снова соединены. За бором открылся театр, полный зубчатых колёс, старых декораций и теней, умеющих летать." },
        { speaker: "nastya", speakerName: "Настя", text: "Матрёна совсем близко. Прежде чем поднять занавес, найду три спрятанных Знака за кулисами." }
      ]
    },
    ch4_final_intro: {
      id: "ch4_final_intro",
      lines: [
        { speaker: "narrator", speakerName: "Сердце Театра", text: "Последняя сцена длиннее и опаснее всех прежних. Портрет бабушки всё ещё бледный, а на платье куклы погасли шесть узелков." },
        { speaker: "nastya", speakerName: "Настя", text: "Сначала три Знака, затем Матрёна. Времени хватит, если не поддамся страху." }
      ]
    },
    boss_crow_intro: {
      id: "boss_crow_intro",
      triggerBossStart: true,
      lines: [
        { speaker: "crow", speakerName: "Чернильный Ворон", text: "Кар-р! Никто не тронет мою Изумрудную Нить! Я прятал её, потому что боялся снова остаться бумажным обрезком." },
        { speaker: "nastya", speakerName: "Настя", text: "Тебя не выбросят. Я зажгу твои два бумажных узла Фонариком, и ты увидишь, что твои крылья нужны лесу!" }
      ]
    },
    boss_crow_win: {
      id: "boss_crow_win",
      lines: [
        { speaker: "crow", speakerName: "Чернильный Ворон", text: "Кар... Какое лёгкое небо. Изумрудная Нить снова принадлежит лесу. Лети дальше, художница!" },
        { speaker: "nastya", speakerName: "Настя", text: "Первый мир спасён. Впереди Чернильное Болото!" }
      ]
    },
    boss_leviathan_intro: {
      id: "boss_leviathan_intro",
      triggerBossStart: true,
      lines: [
        { speaker: "leviathan", speakerName: "Архивный Левиафан", text: "Бульк... Все истории тонут. Я спрятал Золотую Нить, чтобы сохранить последнюю сухую страницу." },
        { speaker: "nastya", speakerName: "Настя", text: "Истории не исчезнут. Память можно вернуть: три световых узла, три страницы, и твоя книга снова раскроется!" }
      ]
    },
    boss_leviathan_win: {
      id: "boss_leviathan_win",
      lines: [
        { speaker: "leviathan", speakerName: "Архивный Левиафан", text: "Ты вспомнила моё имя: Хранитель. Спасибо. Бери Золотую Нить, а я досушу страницы на лунном ветру." },
        { speaker: "nastya", speakerName: "Настя", text: "Половина пути позади. Интересно, кто гасит фонари в бору?" }
      ]
    },
    boss_tailor_intro: {
      id: "boss_tailor_intro",
      triggerBossStart: true,
      lines: [
        { speaker: "tailor", speakerName: "Теневой Портной", text: "Шшш... Я зашил ночное небо. Без света Матрёна останется со мной и никогда не уйдёт." },
        { speaker: "nastya", speakerName: "Настя", text: "Любовь не удержать темнотой. Я найду четыре стежка в этой ночи и распущу швы!" }
      ]
    },
    boss_tailor_win: {
      id: "boss_tailor_win",
      lines: [
        { speaker: "tailor", speakerName: "Теневой Портной", text: "Свет... не режет. Он согревает. Алая Нить твоя. Пожалуйста, скажи Матрёне, что я ждал вместе с ней." },
        { speaker: "nastya", speakerName: "Настя", text: "Скажу. Осталось войти в Театр Теней и помочь самой Матрёне." }
      ]
    },
    ch5_ash_intro: {
      id: "ch5_ash_intro",
      lines: [
        { speaker: "narrator", speakerName: "Угольный макет", text: "Ни ярких красок, ни тёплой лампы. Только старая бумага, угольные штрихи и туман, в котором что-то шуршит." },
        { speaker: "nastya", speakerName: "Настя", text: "Ведьма нарисовала этот макет, чтобы я заблудилась. Но уголь можно стереть! Пройду опушку, найду Знаки и выберусь отсюда." },
        { speaker: "narrator", speakerName: "Угольный макет", text: "Ветер зашелестел бумагой. Где-то впереди скрипнула кисть: Ведьма уже перерисовывала тропинки." }
      ]
    },
    ch5_trails_intro: {
      id: "ch5_trails_intro",
      lines: [
        { speaker: "narrator", speakerName: "Перепутанные тропы", text: "Три тропинки разбегались от старой развилки. Ни одна не выглядела главной — и каждая прятала свой Знак." },
        { speaker: "nastya", speakerName: "Настя", text: "Значит, обойду все три и вернусь сюда. Ведьма любит путать, но я люблю доводить дело до конца!" }
      ]
    },
    ch5_stairs_intro: {
      id: "ch5_stairs_intro",
      lines: [
        { speaker: "narrator", speakerName: "Лестница наизнанку", text: "Впереди тянулась нижняя тропа, а выход висел высоко слева — за цепочкой пустых меловых контуров." },
        { speaker: "nastya", speakerName: "Настя", text: "Сначала направо по низу, потом наверх, а дальше — налево по мостам, зажигая их Фонариком. Не остановлюсь ни на секунду!" }
      ]
    },
    ch5_broom_intro: {
      id: "ch5_broom_intro",
      lines: [
        { speaker: "narrator", speakerName: "Метла ведьмы", text: "У края обрыва, прислонённая к угольной берёзе, стояла настоящая метла. Она нетерпеливо дрожала, будто давно ждала наездницу." },
        { speaker: "nastya", speakerName: "Настя", text: "Планер остался далеко внизу... Ну что, метла, полетели? Держись, ветер! Впереди — логово твоей хозяйки." }
      ]
    },
    boss_witch_intro: {
      id: "boss_witch_intro",
      triggerBossStart: true,
      lines: [
        { speaker: "witch", speakerName: "Ведьма", text: "Залетела-таки, художница! Это мой макет, мои правила и мой ветер. Я стираю и рисую заново всё, что захочу, — даже тебя!" },
        { speaker: "nastya", speakerName: "Настя", text: "Рисуй сколько хочешь! Мой Фонарик зажжёт все шесть узелков на твоей шали, и твой уголь рассыплется в пыль." }
      ]
    },
    boss_witch_win: {
      id: "boss_witch_win",
      triggerFinale: true,
      lines: [
        { speaker: "witch", speakerName: "Ведьма", text: "Стой... не гаси последний! Я рисовала этот макет, потому что боялась, что мою сказку никто не дочитает. Дорисуй её за меня..." },
        { speaker: "nastya", speakerName: "Настя", text: "Конечно, дорисую. Уголь — это только начало. Дальше будут краски. Обещаю!" }
      ]
    }
  };

  // src/game/engine.ts
  var INTRO_SECONDS = 3.1;
  var GAME_OVER_SECONDS = 3.6;
  var CardboardGameEngine = class {
    constructor(canvas, hudListener) {
      __publicField(this, "canvas");
      __publicField(this, "ctx");
      __publicField(this, "rafId", null);
      __publicField(this, "lastTimestamp", 0);
      __publicField(this, "time", 0);
      __publicField(this, "hudListener");
      __publicField(this, "hudEmitAccum", 0);
      __publicField(this, "screen", "splash");
      __publicField(this, "splashTimer", INTRO_SECONDS);
      __publicField(this, "gameoverTimer", GAME_OVER_SECONDS);
      __publicField(this, "deathTimer", 0);
      __publicField(this, "lives", 3);
      __publicField(this, "difficulty", "normal");
      __publicField(this, "chapters", createChapters());
      __publicField(this, "chapterIdx", 0);
      __publicField(this, "chapterBannerTimer", 0);
      __publicField(this, "player");
      __publicField(this, "boss", null);
      __publicField(this, "cameraX", 0);
      __publicField(this, "cameraY", 0);
      __publicField(this, "shakeTimer", 0);
      __publicField(this, "shakeIntensity", 0);
      __publicField(this, "particles", []);
      __publicField(this, "pulses", []);
      __publicField(this, "stepSoundTimer", 0);
      __publicField(this, "flightSpeed", 225);
      __publicField(this, "mudTime", 0);
      __publicField(this, "inMud", false);
      __publicField(this, "wellPhase", "forest");
      __publicField(this, "boulderX", 0);
      __publicField(this, "boulderRot", 0);
      __publicField(this, "boulderTime", 0);
      __publicField(this, "boulderState", "idle");
      __publicField(this, "eggGame", null);
      __publicField(this, "timeLeft", 0);
      __publicField(this, "fireX", 0);
      __publicField(this, "burningElapsed", 0);
      __publicField(this, "threads", {
        emerald: false,
        gold: false,
        crimson: false
      });
      __publicField(this, "starsCollectedIds", /* @__PURE__ */ new Set());
      __publicField(this, "sealsCollectedIds", /* @__PURE__ */ new Set());
      __publicField(this, "postcardsFound", /* @__PURE__ */ new Set());
      __publicField(this, "storyFlags", {});
      __publicField(this, "newestPostcard", null);
      __publicField(this, "playTimeSeconds", 0);
      __publicField(this, "dialogue", null);
      __publicField(this, "dialogueVoiceAccum", 0);
      __publicField(this, "pendingDialogueId", null);
      __publicField(this, "pendingDialogueTimer", 0);
      __publicField(this, "notification", null);
      __publicField(this, "lastInput");
      __publicField(this, "activeWorldPrompt", null);
      // External menu callback for gamepad menu navigation handled in React
      __publicField(this, "onMenuInput", null);
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.hudListener = hudListener;
      this.player = this.makeInitialPlayer(this.chapters[0]);
      this.lastInput = inputManager.poll();
      audio.requestMusic(18);
      this.seedAmbientParticles();
    }
    makeInitialPlayer(ch) {
      return {
        x: ch.spawnX,
        y: ch.spawnY,
        w: 32,
        h: 56,
        vx: 0,
        vy: 0,
        facing: 1,
        visualScaleX: 1,
        onGround: false,
        coyoteTimer: 0,
        jumpBufferTimer: 0,
        gliding: false,
        canGlide: ch.index > 2,
        hp: 3,
        maxHp: 3,
        invulnTimer: 0,
        lanternCooldown: 0,
        lanternGlow: 0,
        runCycle: 0,
        squashX: 1,
        squashY: 1,
        checkpointX: ch.spawnX,
        checkpointY: ch.spawnY
      };
    }
    createBossState(ch) {
      const arena = ch.bossArena;
      const kind = ch.bossKind;
      const positions = kind === "matryona" || kind === "witch" ? [
        [arena.x + 315, arena.groundY - 180],
        [arena.x + 1520, arena.groundY - 180],
        [arena.x + 615, arena.groundY - 265],
        [arena.x + 1235, arena.groundY - 265],
        [arena.x + 720, arena.groundY - 380],
        [arena.x + 1125, arena.groundY - 380]
      ] : [
        [arena.x + 305, arena.groundY - 180],
        [arena.x + 1165, arena.groundY - 265],
        [arena.x + 590, arena.groundY - 265],
        [arena.x + 715, arena.groundY - 350]
      ];
      const knotCount = { crow: 2, leviathan: 3, tailor: 4, spider: 4, witch: 6, matryona: 6 }[kind];
      const colors = ["emerald", "gold", "crimson"];
      const names = {
        crow: "Чернильный Ворон",
        leviathan: "Архивный Левиафан",
        tailor: "Теневой Портной",
        spider: "Паук-Прядильщик",
        witch: "Ведьма",
        matryona: "Хранительница Матрёна"
      };
      return {
        kind,
        name: names[kind],
        arenaX: arena.x,
        arenaWidth: arena.width,
        baseX: arena.x + arena.width * 0.52,
        baseY: 230,
        active: false,
        defeated: false,
        phase: 1,
        x: arena.x + arena.width * 0.52,
        y: 230,
        targetX: arena.x + arena.width * 0.52,
        targetY: 230,
        mood: "sorrow",
        attackTimer: 2.2,
        windupTimer: 0,
        attackSequence: 0,
        pendingPattern: "fan",
        aimX: arena.x + 350,
        aimY: 480,
        stunTimer: 0,
        stringSway: 0,
        armAngleL: 0.25,
        armAngleR: -0.25,
        knots: positions.slice(0, knotCount).map(([x, y], i) => ({
          id: `l${ch.index}_knot_${i}`,
          x,
          y,
          color: colors[i % 3],
          restored: false,
          pulseAnim: 0,
          activePhase: i + 1
        })),
        projectiles: []
      };
    }
    start() {
      inputManager.attach();
      this.lastTimestamp = performance.now();
      this.emitHud();
      const loop = (now) => {
        const dt = Math.min(0.05, Math.max(1e-3, (now - this.lastTimestamp) / 1e3));
        this.lastTimestamp = now;
        this.tick(dt);
        if (this.screen !== "title" && this.screen !== "splash") this.render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }
    destroy() {
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      audio.stopMusic();
      inputManager.detach();
    }
    startNewGame() {
      audio.unlock();
      audio.playUiClick();
      this.resetAdventure("playing");
    }
    resetAdventure(destination) {
      this.starsCollectedIds.clear();
      this.sealsCollectedIds.clear();
      this.postcardsFound.clear();
      this.storyFlags = {};
      this.newestPostcard = null;
      this.playTimeSeconds = 0;
      this.timeLeft = 0;
      this.fireX = 0;
      this.burningElapsed = 0;
      this.mudTime = 0;
      this.inMud = false;
      this.wellPhase = "forest";
      this.boulderState = "idle";
      this.boulderX = 0;
      this.boulderRot = 0;
      this.boulderTime = 0;
      this.eggGame = null;
      this.windState = "calm";
      this.windTimer = 3;
      this.windDir = 1;
      this.windForce = 0;
      this.redrawTimer = 12;
      this.redrawFlash = 0;
      this.threads = { emerald: false, gold: false, crimson: false };
      this.screen = destination;
      this.lives = DIFFICULTY_LIVES[this.difficulty];
      this.timeLeft = 0;
      this.fireX = 0;
      this.splashTimer = INTRO_SECONDS;
      this.gameoverTimer = GAME_OVER_SECONDS;
      this.deathTimer = 0;
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
      this.stepSoundTimer = 0;
      this.dialogueVoiceAccum = 0;
      this.loadChapter(0, true);
      this.emitHud();
    }
    resumeGame() {
      if (this.screen === "paused") {
        audio.playUiClick();
        this.screen = "playing";
        this.emitHud();
      }
    }
    pauseGame() {
      if (this.screen === "playing") {
        audio.playUiClick();
        this.screen = "paused";
        this.emitHud();
      }
    }
    returnToTitle() {
      audio.playUiClick();
      this.resetAdventure("title");
    }
    skipSplash() {
      if (this.screen === "splash") {
        this.screen = "title";
        this.splashTimer = 0;
        this.emitHud();
      }
    }
    setDifficulty(difficulty) {
      if (this.difficulty === difficulty) return;
      this.difficulty = difficulty;
      if (this.screen === "title" || this.screen === "splash") {
        this.lives = DIFFICULTY_LIVES[difficulty];
      }
      this.emitHud();
    }
    showCredits() {
      if (this.screen !== "epilogue") return;
      this.screen = "credits";
      audio.requestMusic(18);
      this.emitHud();
    }
    toggleMute() {
      audio.unlock();
      const m = audio.toggleMute();
      this.emitHud();
      return m;
    }
    toggleGodmode() {
      this.godmode = !this.godmode;
      if (this.godmode) {
        this.player.hp = this.player.maxHp;
        this.showNotification("★ Бессмертие ВКЛ — тестируй уровни!", "#8ee6b8");
      } else {
        this.showNotification("Бессмертие ВЫКЛ", "#e55454");
      }
      audio.playUiClick();
      this.emitHud();
      return this.godmode;
    }
    dismissPostcardModal() {
      this.newestPostcard = null;
      audio.playUiClick();
      this.emitHud();
    }
    advanceDialogueByClick() {
      if (!this.dialogue) return;
      audio.unlock();
      this.handleDialogueConfirm();
    }
    selectDialogueChoiceByClick(idx) {
      if (!this.dialogue) return;
      audio.unlock();
      this.dialogue.selectedChoice = idx;
      this.handleDialogueConfirm();
    }
    loadChapter(idx, resetChapters) {
      if (resetChapters) {
        this.chapters = createChapters();
      } else {
        const fresh = createChapters();
        this.chapters[idx] = fresh[idx];
      }
      this.chapterIdx = idx;
      const ch = this.chapters[idx];
      const hadGlide = !resetChapters && this.player.canGlide || idx > 2;
      this.player = this.makeInitialPlayer(ch);
      this.player.canGlide = hadGlide || Boolean(ch.flight);
      this.player.gliding = Boolean(ch.flight);
      this.flightSpeed = 225;
      this.burningElapsed = 0;
      this.mudTime = 0;
      this.inMud = false;
      this.wellPhase = "forest";
      this.boulderState = "idle";
      this.boulderX = 0;
      this.boulderRot = 0;
      this.boulderTime = 0;
      this.eggGame = null;
      this.windState = "calm";
      this.windTimer = 3;
      this.windDir = 1;
      this.windForce = 0;
      this.redrawTimer = 12;
      this.redrawFlash = 0;
      this.timeLeft = ch.timeLimit ?? 0;
      this.fireX = ch.spawnX - 480;
      for (const npc of ch.npcs) {
        npc.talked = Boolean(this.storyFlags["npc_" + npc.id]);
      }
      this.boss = ch.hasBoss ? this.createBossState(ch) : null;
      this.sealsCollectedIds.clear();
      this.particles = [];
      this.pulses = [];
      this.dialogue = null;
      this.pendingDialogueId = null;
      this.pendingDialogueTimer = 0;
      this.notification = null;
      this.activeWorldPrompt = null;
      this.chapterBannerTimer = 3.2;
      this.cameraX = Math.max(0, Math.min(Math.max(0, ch.worldWidth - 1100), ch.spawnX - 240));
      this.cameraY = Math.max(0, Math.min(Math.max(0, ch.worldHeight - 700), ch.spawnY - 430));
      this.seedAmbientParticles();
      audio.requestMusic(this.screen === "playing" ? idx : 18);
      if (this.screen === "playing" && ch.introDialogueId && !this.storyFlags["intro_" + idx]) {
        this.storyFlags["intro_" + idx] = true;
        this.startDialogue(ch.introDialogueId);
      }
    }
    seedAmbientParticles() {
      const ch = this.chapters[this.chapterIdx];
      for (let i = 0; i < 36; i++) {
        this.particles.push({
          x: Math.random() * ch.worldWidth,
          y: 60 + Math.random() * Math.max(540, ch.worldHeight - 120),
          vx: (Math.random() - 0.5) * 14,
          vy: -4 - Math.random() * 10,
          size: 1.5 + Math.random() * 2.5,
          color: "#ffe9aa",
          alpha: 0.25 + Math.random() * 0.45,
          life: Math.random() * 5,
          maxLife: 5 + Math.random() * 4,
          rotation: 0,
          vRot: 0,
          shape: "chalk"
        });
      }
    }
    startDialogue(scriptId) {
      const script = DIALOGUES[scriptId];
      if (!script) return;
      this.dialogue = {
        id: script.id,
        lines: script.lines.map((l) => ({ ...l })),
        currentIndex: 0,
        charCount: 0,
        selectedChoice: 0,
        onCompleteFlag: script.onCompleteFlag,
        unlockGlide: script.unlockGlide,
        triggerBossStart: script.triggerBossStart,
        triggerVictory: script.triggerVictory,
        triggerFinale: script.triggerFinale
      };
      this.player.vx = 0;
      this.emitHud();
    }
    handleDialogueConfirm() {
      if (!this.dialogue) return;
      const line = this.dialogue.lines[this.dialogue.currentIndex];
      if (!line) {
        this.finishDialogue();
        return;
      }
      if (this.dialogue.charCount < line.text.length) {
        this.dialogue.charCount = line.text.length;
        audio.playUiClick();
        this.emitHud();
        return;
      }
      if (line.choices && line.choices.length > 0) {
        const choice = line.choices[this.dialogue.selectedChoice] || line.choices[0];
        if (choice.flag) {
          this.storyFlags[choice.flag] = true;
        }
        audio.playUiClick();
        if (choice.responseLines && choice.responseLines.length > 0) {
          const cloned = choice.responseLines.map((rl) => ({ ...rl }));
          this.dialogue.lines.splice(this.dialogue.currentIndex + 1, 0, ...cloned);
        }
        this.dialogue.currentIndex++;
        this.dialogue.charCount = 0;
        this.dialogue.selectedChoice = 0;
        if (this.dialogue.currentIndex >= this.dialogue.lines.length) {
          this.finishDialogue();
        } else {
          this.emitHud();
        }
        return;
      }
      audio.playUiClick();
      this.dialogue.currentIndex++;
      this.dialogue.charCount = 0;
      this.dialogue.selectedChoice = 0;
      if (this.dialogue.currentIndex >= this.dialogue.lines.length) {
        this.finishDialogue();
      } else {
        this.emitHud();
      }
    }
    finishDialogue() {
      if (!this.dialogue) return;
      const d = this.dialogue;
      this.dialogue = null;
      if (d.onCompleteFlag) {
        this.storyFlags[d.onCompleteFlag] = true;
      }
      if (d.unlockGlide && !this.player.canGlide) {
        this.player.canGlide = true;
        audio.playThreadCollect();
        inputManager.rumble(0.3, 0.5, 220);
        this.showNotification("Получен Оригами-Планер! Удерживай Прыжок в полёте", "#f5c242");
      }
      if (d.triggerBossStart && this.boss && !this.boss.active && !this.boss.defeated) {
        this.boss.active = true;
        this.boss.attackTimer = 1.35;
        this.showNotification(`Зажги ${this.boss.knots.length} Узелков Меловым Фонариком!`, "#f29c55");
      }
      if (d.triggerVictory) {
        if (this.chapterIdx < this.chapters.length - 1) {
          this.loadChapter(this.chapterIdx + 1, false);
          this.screen = "playing";
          audio.requestMusic(this.chapterIdx);
        } else {
          this.screen = "epilogue";
          audio.playThreadCollect();
        }
      }
      if (d.triggerFinale) {
        this.screen = "credits";
        audio.requestMusic(18);
      }
      this.emitHud();
    }
    showNotification(text, color = "#f6d57c") {
      this.notification = { text, color, timer: 4 };
      this.emitHud();
    }
    triggerShake(intensity, duration) {
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
      this.shakeTimer = Math.max(this.shakeTimer, duration);
    }
    spawnBurst(x, y, count, colors, shape = "confetti", speed = 190) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = speed * (0.35 + Math.random() * 0.75);
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 60,
          size: 3 + Math.random() * 4.5,
          color: colors[i % colors.length],
          alpha: 1,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.65,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 10,
          shape
        });
      }
    }
    tick(dt) {
      this.time += dt;
      const input = inputManager.poll();
      this.lastInput = input;
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      if (this.redrawFlash > 0) {
        this.redrawFlash = Math.max(0, this.redrawFlash - dt);
      }
      if (this.notification) {
        this.notification.timer -= dt;
        if (this.notification.timer <= 0) {
          this.notification = null;
          this.emitHud();
        }
      }
      if (this.screen === "splash") {
        this.splashTimer -= dt;
        if (this.splashTimer <= 0 || input.navConfirm || input.pausePressed) {
          this.screen = "title";
          this.emitHud();
        }
        return;
      }
      if (this.screen === "death") {
        this.deathTimer -= dt;
        this.updateParticles(dt);
        if (this.deathTimer <= 0) this.restartLevel();
        return;
      }
      if (this.screen === "gameover") {
        this.gameoverTimer -= dt;
        if (input.navConfirm || input.navBack) {
          this.resetAdventure("title");
        } else if (this.gameoverTimer <= 0) {
          this.resetAdventure("splash");
        }
        return;
      }
      if (this.screen !== "playing") {
        if (this.screen === "paused" && input.pausePressed) {
          this.resumeGame();
          return;
        }
        if (this.onMenuInput) {
          this.onMenuInput(input);
        }
        this.hudEmitAccum += dt;
        if (this.hudEmitAccum > 0.25) {
          this.hudEmitAccum = 0;
          this.emitHud();
        }
        return;
      }
      if (this.newestPostcard) {
        if (input.navConfirm || input.navBack || input.interactPressed) {
          this.dismissPostcardModal();
        }
        return;
      }
      if (input.pausePressed && !this.dialogue) {
        this.pauseGame();
        return;
      }
      if (this.chapterBannerTimer > 0) {
        this.chapterBannerTimer = Math.max(0, this.chapterBannerTimer - dt);
      }
      if (this.pendingDialogueId && !this.dialogue) {
        this.pendingDialogueTimer -= dt;
        if (this.pendingDialogueTimer <= 0) {
          const nextId = this.pendingDialogueId;
          this.pendingDialogueId = null;
          this.startDialogue(nextId);
          return;
        }
      }
      if (this.dialogue) {
        this.updateDialogue(dt, input);
        this.updateParticles(dt);
        this.updateCamera(dt);
        return;
      }
      const ch = this.chapters[this.chapterIdx];
      this.playTimeSeconds += dt;
      if (this.eggGame) {
        this.updateEggGame(dt, input);
        return;
      }
      if (ch.well && this.wellPhase === "descent") {
        this.updateWellDescent(dt, input);
        if (this.screen !== "playing") return;
        this.updatePulses(dt);
        this.updateParticles(dt);
        this.updateCamera(dt);
        this.hudEmitAccum += dt;
        if (this.hudEmitAccum >= 0.08) {
          this.hudEmitAccum = 0;
          this.emitHud();
        }
        return;
      }
      if (ch.flight) {
        if (ch.wind) this.updateWind(dt);
        this.updateFlight(dt, input);
        if (this.screen !== "playing") return;
        this.updateCollectibles();
        this.updatePulses(dt);
        this.updateParticles(dt);
        this.updateCamera(dt);
        this.hudEmitAccum += dt;
        if (this.hudEmitAccum >= 0.08) {
          this.hudEmitAccum = 0;
          this.emitHud();
        }
        return;
      }
      this.updatePlatforms(dt);
      this.updateTimedHazards();
      if (ch.wind) this.updateWind(dt);
      if (ch.redraw) this.updateRedraw(dt);
      if (ch.falling) this.updateFallingRocks(dt);
      const interacted = this.updateNpcsAndPrompts(dt, input);
      if (interacted) {
        this.updateParticles(dt);
        this.updateCamera(dt);
        return;
      }
      this.updatePlayer(dt, input);
      if (this.screen !== "playing") return;
      this.updateEnemies(dt);
      if (this.screen !== "playing") return;
      if (ch.boulder) {
        this.updateBoulder(dt);
        if (this.screen !== "playing") return;
      }
      this.updateCollectibles();
      if (!ch.burning) this.updateCheckpoints();
      if (this.boss) {
        this.updateBoss(dt);
      }
      if (this.screen !== "playing") return;
      if (ch.burning) {
        this.updateBurningSet(dt);
        if (this.screen !== "playing") return;
      }
      this.updatePulses(dt);
      this.updateParticles(dt);
      this.updateCamera(dt);
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.08) {
        this.hudEmitAccum = 0;
        this.emitHud();
      }
    }
    updateWind(dt) {
      const ch = this.chapters[this.chapterIdx];
      if (this.windState === void 0) {
        this.windState = "calm";
        this.windTimer = 3;
        this.windDir = 1;
        this.windForce = 0;
      }
      this.windTimer -= dt;
      if (this.windState === "calm" && this.windTimer <= 0) {
        this.windState = "warn";
        this.windTimer = 1.2;
        this.windDir = Math.random() < 0.5 ? -1 : 1;
        audio.playGlideOpen();
        this.emitHud();
      } else if (this.windState === "warn" && this.windTimer <= 0) {
        this.windState = "gust";
        this.windTimer = 2.6;
        audio.playCardboardFold();
        this.emitHud();
      } else if (this.windState === "gust" && this.windTimer <= 0) {
        this.windState = "calm";
        this.windTimer = 3.5 + Math.random() * 2.5;
        this.windForce = 0;
        this.emitHud();
      }
      const target = this.windState === "gust" ? 250 * this.windDir : 0;
      this.windForce += (target - this.windForce) * Math.min(1, dt * (this.windState === "gust" ? 2.2 : 4));
      if (this.windState !== "calm") {
        for (let i = 0; i < 2; i++) {
          const y = this.cameraY + Math.random() * 700;
          this.particles.push({
            x: this.windDir > 0 ? this.cameraX - 40 : this.cameraX + 1300,
            y,
            vx: this.windDir * (380 + Math.random() * 260),
            vy: (Math.random() - 0.5) * 60,
            size: 2 + Math.random() * 2,
            color: "#cfd6cf",
            alpha: 0.5,
            life: 0,
            maxLife: 1.6,
            rotation: 0,
            vRot: 0,
            shape: "chalk"
          });
        }
        if (this.particles.length > 220) this.particles.splice(0, this.particles.length - 220);
      }
      void ch;
    }
    updateRedraw(dt) {
      const ch = this.chapters[this.chapterIdx];
      if (this.redrawTimer === void 0) {
        this.redrawTimer = 12;
        this.redrawFlash = 0;
      }
      if (this.dialogue) return;
      this.redrawTimer -= dt;
      if (this.redrawTimer > 0) return;
      this.redrawTimer = 12 + Math.random() * 5;
      this.redrawLevel(false);
      void ch;
    }
    redrawLevel(silent) {
      const ch = this.chapters[this.chapterIdx];
      let moved = 0;
      for (const p of ch.platforms) {
        if (p.sketch && p.altX !== void 0 && p.kind !== "moving") {
          const tx = p.altX, ty = p.altY ?? p.y;
          p.altX = p.x;
          p.altY = p.y;
          p.x = tx;
          p.y = ty;
          moved++;
        }
      }
      if (!moved) return;
      this.redrawFlash = 1.1;
      this.triggerShake(6, 0.3);
      audio.playCardboardFold();
      audio.playVoiceBlip("witch");
      if (!silent) this.showNotification("Ведьма перерисовывает уровень!", "#c9a0d8");
      const pl = this.player;
      this.spawnBurst(pl.x + 200, pl.y - 100, 18, ["#3a3a3e", "#6a6a70", "#c9a0d8"], "confetti", 200);
    }
    updateFallingRocks(dt) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      for (const r of ch.falling ?? []) {
        r.timer -= dt;
        if (r.state === "hanging") {
          if (r.timer <= 0) {
            r.state = "warning";
            r.timer = 0.75;
            audio.playCardboardFold();
          }
        } else if (r.state === "warning") {
          if (r.timer <= 0) {
            r.state = "falling";
            r.y = r.topY;
            r.vy = 40;
          }
        } else if (r.state === "falling") {
          r.vy += 1500 * dt;
          r.y += r.vy * dt;
          if (pl.x + pl.w - 5 > r.x - 16 && pl.x + 5 < r.x + 16 && pl.y + pl.h - 4 > r.y && pl.y + 6 < r.y + 36) {
            this.hurtPlayer(false);
            r.state = "broken";
            r.timer = r.interval;
            this.spawnBurst(r.x, r.y + 18, 10, ["#8a7a66", "#5c5046", "#d8c9a8"], "confetti", 150);
          } else if (r.y + 36 >= r.bottomY) {
            r.state = "broken";
            r.timer = r.interval;
            audio.playLand();
            this.spawnBurst(r.x, r.bottomY - 6, 8, ["#8a7a66", "#5c5046", "#d8c9a8"], "chalk", 110);
          }
        } else if (r.timer <= 0) {
          r.state = "hanging";
          r.y = r.topY;
          r.vy = 0;
          r.timer = r.interval * 0.35;
        }
      }
    }
    updateTimedHazards() {
      for (const hz of this.chapters[this.chapterIdx].hazards) {
        if (hz.kind === "spikes" && hz.period) {
          hz.active = (this.time + (hz.phase ?? 0)) % hz.period < hz.period * 0.5;
        }
      }
    }
    updateBoulder(dt) {
      const ch = this.chapters[this.chapterIdx];
      const b = ch.boulder;
      const pl = this.player;
      if (this.boulderState === "idle") {
        if (pl.x > b.startX + 170) {
          this.boulderState = "rolling";
          this.boulderX = b.startX - 150;
          this.boulderTime = 0;
          this.showNotification("Валун катится! Беги и перепрыгивай препятствия!", "#ff9d57");
        }
        return;
      }
      if (this.boulderState === "crashed") return;
      this.boulderTime += dt;
      this.boulderX += (236 + this.boulderTime * 0.5) * dt;
      if (pl.x - this.boulderX > 430) this.boulderX = pl.x - 430;
      this.boulderRot += dt * 4.2;
      const px = pl.x + pl.w / 2;
      const py = pl.y + pl.h / 2;
      if (Math.hypot(px - this.boulderX, py - (b.floorY - 92)) < 106) {
        this.spawnBurst(px, py, 22, ["#b89468", "#6d5a44", "#e8d7b8"], "confetti", 240);
        this.loseLife();
        return;
      }
      if (this.boulderX >= b.endX) {
        this.boulderState = "crashed";
        this.triggerShake(9, 0.4);
        audio.playCardboardFold();
        this.spawnBurst(b.endX + 40, b.floorY - 60, 26, ["#b89468", "#6d5a44", "#e8d7b8"], "confetti", 260);
      }
    }
    startWellDescent() {
      const well = this.chapters[this.chapterIdx].well;
      const pl = this.player;
      this.wellPhase = "descent";
      this.activeWorldPrompt = null;
      pl.x = well.x + well.width / 2 - pl.w / 2;
      pl.y = well.topY;
      pl.vx = 0;
      pl.vy = 120;
      pl.onGround = false;
      pl.gliding = true;
      pl.canGlide = true;
      pl.hp = pl.maxHp;
      pl.invulnTimer = 1.1;
      audio.playGlideOpen();
      this.showNotification("Настя падает в колодец! Держи Прыжок, чтобы планировать", "#bfe8d8");
      this.emitHud();
    }
    updateWellDescent(dt, input) {
      const well = this.chapters[this.chapterIdx].well;
      const pl = this.player;
      pl.invulnTimer = Math.max(0, pl.invulnTimer - dt);
      pl.lanternCooldown = Math.max(0, pl.lanternCooldown - dt);
      pl.lanternGlow = Math.max(0, pl.lanternGlow - dt * 2.2);
      pl.x += input.moveX * 265 * dt;
      pl.x = Math.max(well.x + 46, Math.min(well.x + well.width - pl.w - 46, pl.x));
      pl.vy += ((input.jumpHeld ? 198 : 455) - pl.vy) * Math.min(1, dt * 4.5);
      pl.y += pl.vy * dt;
      pl.gliding = input.jumpHeld;
      pl.onGround = false;
      if (Math.abs(input.moveX) > 0.1) pl.facing = input.moveX > 0 ? 1 : -1;
      pl.visualScaleX += (pl.facing - pl.visualScaleX) * Math.min(1, dt * 10);
      if (input.lanternPressed && pl.lanternCooldown <= 0) {
        pl.lanternCooldown = 0.65;
        pl.lanternGlow = 1;
        audio.playLanternPulse();
        this.pulses.push({ x: pl.x + 16, y: pl.y + 20, radius: 18, maxRadius: 170, alpha: 0.9 });
      }
      if (pl.invulnTimer <= 0) {
        for (const o of well.obstacles) {
          const pos = flightObstaclePosition(o, this.time);
          if (pl.x + pl.w - 6 > pos.x + 6 && pl.x + 6 < pos.x + o.w - 6 && pl.y + pl.h - 6 > pos.y + 6 && pl.y + 6 < pos.y + o.h - 6) {
            this.hurtDuringDescent();
            pl.vy = Math.max(pl.vy * 0.72, -70);
            pl.x += pl.x + pl.w / 2 < pos.x + o.w / 2 ? -30 : 30;
            pl.x = Math.max(well.x + 46, Math.min(well.x + well.width - pl.w - 46, pl.x));
            break;
          }
        }
      }
      if (pl.y + pl.h >= well.bottomY) {
        pl.y = well.bottomY - pl.h;
        pl.vy = 0;
        pl.onGround = true;
        pl.gliding = false;
        pl.hp = pl.maxHp;
        pl.invulnTimer = 1.2;
        this.wellPhase = "chamber";
        audio.playLand();
        this.showNotification("Дно колодца. Впереди дверь!", "#ffe17a");
        this.emitHud();
      }
    }
    /** Obstacles knock Nastya around the shaft but never cost her the game. */
    hurtDuringDescent() {
      const pl = this.player;
      if (pl.invulnTimer > 0) return;
      audio.playHurt();
      inputManager.rumble(0.5, 0.35, 160);
      this.triggerShake(6, 0.22);
      this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h / 2, 12, ["#e55454", "#d8b688", "#f6ebd2"], "confetti", 150);
      pl.hp = Math.max(0, pl.hp - 1);
      pl.invulnTimer = 2;
      if (pl.hp <= 0) {
        pl.hp = 1;
        pl.invulnTimer = 2.2;
        this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h / 2, 22, ["#8ee6b8", "#e55454", "#fff1b8"], "confetti", 185);
        this.showNotification("Корни колодца поймали Настю!", "#8ee6b8");
      }
    }
    startEggGame() {
      this.wellPhase = "eggs";
      this.eggGame = newEggGame();
      this.activeWorldPrompt = null;
      audio.playUiClick();
      this.emitHud();
    }
    updateEggGame(dt, input) {
      const g = this.eggGame;
      if (!g) return;
      g.time += dt;
      g.flash = Math.max(0, g.flash - dt);
      g.basket = Math.max(0, Math.min(1, g.basket + input.moveX * EGG_BASKET_SPEED * dt / (EGG_MAX_X - EGG_MIN_X)));
      g.spawn -= dt;
      if (g.spawn <= 0) {
        g.spawn = Math.max(0.36, 0.98 - g.caught * 0.04);
        g.eggs.push({
          x: EGG_CHUTES[Math.floor(Math.random() * EGG_CHUTES.length)],
          y: EGG_START_Y,
          vy: 150 + g.caught * 8 + Math.random() * 50,
          done: false,
          caught: false
        });
      }
      const basketX = EGG_MIN_X + g.basket * (EGG_MAX_X - EGG_MIN_X);
      for (const egg of g.eggs) {
        if (egg.done) continue;
        egg.vy += 130 * dt;
        egg.y += egg.vy * dt;
        if (egg.y >= EGG_FLOOR) {
          egg.done = true;
          if (Math.abs(egg.x - basketX) < 66) {
            egg.caught = true;
            g.caught++;
            g.flash = 0.25;
            audio.playStarPickup();
          } else {
            g.missed++;
            audio.playLand();
          }
        }
      }
      g.eggs = g.eggs.filter((egg) => !egg.done);
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.1) {
        this.hudEmitAccum = 0;
        this.emitHud();
      }
      if (g.caught >= EGG_GOAL) {
        this.eggGame = null;
        this.wellPhase = "done";
        audio.playThreadCollect();
        this.startDialogue("ch4_yaga_win");
        return;
      }
      if (g.missed >= EGG_MAX_MISSED) {
        this.eggGame = null;
        if (!this.godmode) {
          this.lives = Math.max(0, this.lives - 1);
          if (this.lives <= 0) {
            this.screen = "gameover";
            this.gameoverTimer = GAME_OVER_SECONDS;
            audio.requestMusic(18);
            this.emitHud();
            return;
          }
        }
        this.showNotification("Яйца рассыпались! Баба Яга сердится. Ещё раз!", "#ff9d57");
        this.startEggGame();
      }
    }
    updateBurningSet(dt) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      this.burningElapsed += dt;
      this.fireX += (235 + this.burningElapsed * 0.45) * dt;
      if (pl.x - this.fireX > 480) this.fireX = pl.x - 480;
      this.timeLeft = Math.max(0, (ch.timeLimit ?? 75) - this.burningElapsed);
      if (this.fireX >= pl.x + pl.w - 24) {
        this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h / 2, 24, ["#ffbc55", "#e4522f", "#5c2b20"], "confetti", 260);
        this.loseLife();
        return;
      }
      if (this.timeLeft <= 0) {
        this.loseLife();
        return;
      }
      const exitX = (ch.portal?.x ?? ch.worldWidth - 150) + 20;
      if (pl.x >= exitX && !this.dialogue && !this.pendingDialogueId) {
        this.startDialogue(ch.portal?.finalDialogueId ?? "ch4_burning_escape");
      }
    }
    updateFlight(dt, input) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      const progress = Math.max(0, Math.min(1, (pl.x - ch.spawnX) / (ch.worldWidth - ch.spawnX - 130)));
      this.flightSpeed = 225 + progress * 85;
      pl.invulnTimer = Math.max(0, pl.invulnTimer - dt);
      pl.lanternCooldown = Math.max(0, pl.lanternCooldown - dt);
      pl.lanternGlow = Math.max(0, pl.lanternGlow - dt * 2.2);
      pl.gliding = true;
      pl.canGlide = true;
      pl.onGround = false;
      pl.facing = 1;
      pl.visualScaleX += (1 - pl.visualScaleX) * Math.min(1, dt * 10);
      pl.vx = this.flightSpeed + input.moveX * 72;
      pl.x += pl.vx * dt;
      pl.x += (this.windForce || 0) * dt;
      const inLift = ch.windDrafts.some(
        (w) => pl.x + pl.w > w.x && pl.x < w.x + w.w && pl.y + pl.h > w.y && pl.y < w.y + w.h
      );
      const desiredVy = input.moveY * 255 + (input.jumpHeld ? -155 : 34) - (inLift ? 95 : 0);
      pl.vy += (desiredVy - pl.vy) * Math.min(1, dt * 4.3);
      pl.y += pl.vy * dt;
      if (pl.y < 62) {
        pl.y = 62;
        pl.vy = Math.max(20, pl.vy);
      }
      if (pl.y > 638) {
        pl.y = 638;
        pl.vy = Math.min(-20, pl.vy);
      }
      if (input.lanternPressed && pl.lanternCooldown <= 0) {
        pl.lanternCooldown = 0.65;
        pl.lanternGlow = 1;
        audio.playLanternPulse();
        this.pulses.push({ x: pl.x + 16, y: pl.y + 20, radius: 18, maxRadius: 160, alpha: 0.9 });
      }
      if (pl.invulnTimer <= 0) {
        for (const obstacle of ch.flightObstacles ?? []) {
          const pos = flightObstaclePosition(obstacle, this.time);
          if (pl.x + pl.w - 7 > pos.x + 8 && pl.x + 7 < pos.x + obstacle.w - 8 && pl.y + pl.h - 9 > pos.y + 8 && pl.y + 9 < pos.y + obstacle.h - 8) {
            this.hurtPlayer(false);
            pl.x = Math.max(ch.spawnX, pl.x - 95);
            pl.vy = pl.y < pos.y ? -220 : 220;
            this.spawnBurst(pl.x + 16, pl.y + 26, 12, ["#f0d5aa", "#dd7660", "#fff1b8"], "confetti", 165);
            break;
          }
        }
      }
      if (this.screen !== "playing") return;
      if (pl.x >= ch.worldWidth - 130) {
        this.loadChapter(this.chapterIdx + 1, false);
        this.showNotification("Мягкая посадка! Полёт пройден.", "#ffe17a");
      }
    }
    updateDialogue(dt, input) {
      if (!this.dialogue) return;
      const line = this.dialogue.lines[this.dialogue.currentIndex];
      if (!line) return;
      if (this.dialogue.charCount < line.text.length) {
        const prevFloor = Math.floor(this.dialogue.charCount);
        this.dialogue.charCount = Math.min(line.text.length, this.dialogue.charCount + dt * 44);
        const nextFloor = Math.floor(this.dialogue.charCount);
        this.dialogueVoiceAccum += dt;
        if (nextFloor > prevFloor && this.dialogueVoiceAccum >= 0.06) {
          this.dialogueVoiceAccum = 0;
          audio.playVoiceBlip(line.speaker);
        }
        this.emitHud();
      } else if (line.choices && line.choices.length > 0) {
        if (input.navUp) {
          this.dialogue.selectedChoice = (this.dialogue.selectedChoice - 1 + line.choices.length) % line.choices.length;
          audio.playUiClick();
          this.emitHud();
        } else if (input.navDown) {
          this.dialogue.selectedChoice = (this.dialogue.selectedChoice + 1) % line.choices.length;
          audio.playUiClick();
          this.emitHud();
        }
      }
      if (input.navConfirm || input.jumpPressed || input.interactPressed) {
        this.handleDialogueConfirm();
      }
    }
    updatePlatforms(dt) {
      const ch = this.chapters[this.chapterIdx];
      for (const p of ch.platforms) {
        if (p.bounceAnim && p.bounceAnim > 0) {
          p.bounceAnim = Math.max(0, p.bounceAnim - dt * 3.8);
        }
        if (p.kind === "chalk" && !p.permanentlyLit && p.revealTimer && p.revealTimer > 0) {
          p.revealTimer = Math.max(0, p.revealTimer - dt);
        }
        if (p.kind === "folding") {
          if (p.foldState === "shaking") {
            p.foldTimer = (p.foldTimer ?? 0) - dt;
            if (p.foldTimer <= 0) {
              p.foldState = "folded";
              p.foldTimer = 2.6;
              audio.playCardboardFold();
              this.spawnBurst(p.x + p.w / 2, p.y + 10, 6, ["#d6b385", "#f2e4c7"], "chalk", 90);
            }
          } else if (p.foldState === "folded") {
            p.foldAngle = Math.min(1.38, (p.foldAngle ?? 0) + dt * 5.8);
            p.foldTimer = (p.foldTimer ?? 0) - dt;
            if (p.foldTimer <= 0) {
              p.foldState = "solid";
              p.foldTimer = 0;
            }
          } else if ((p.foldAngle ?? 0) > 0) {
            p.foldAngle = Math.max(0, (p.foldAngle ?? 0) - dt * 4.5);
          }
        }
        if (p.kind === "moving" && p.originX !== void 0 && p.originY !== void 0) {
          const prevX = p.x;
          const prevY = p.y;
          const phase = (p.movePhase ?? 0) + this.time * (p.moveSpeed ?? 1);
          const offset = Math.sin(phase) * (p.moveRange ?? 80);
          if (p.moveAxis === "x") {
            p.x = p.originX + offset;
          } else {
            p.y = p.originY + offset;
          }
          p.vx = (p.x - prevX) / dt;
          p.vy = (p.y - prevY) / dt;
        }
      }
    }
    updatePlayer(dt, input) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      if (pl.invulnTimer > 0) pl.invulnTimer = Math.max(0, pl.invulnTimer - dt);
      if (pl.lanternCooldown > 0) pl.lanternCooldown = Math.max(0, pl.lanternCooldown - dt);
      if (pl.lanternGlow > 0) pl.lanternGlow = Math.max(0, pl.lanternGlow - dt * 2.2);
      pl.squashX += (1 - pl.squashX) * Math.min(1, dt * 12);
      pl.squashY += (1 - pl.squashY) * Math.min(1, dt * 12);
      const maxSpeed = this.inMud ? 128 : 305;
      const accel = pl.onGround ? 2400 : 1650;
      const targetVx = input.moveX * maxSpeed;
      if (Math.abs(input.moveX) > 0.08) {
        const diff = targetVx - pl.vx;
        const maxDelta = accel * dt;
        pl.vx += Math.sign(diff) * Math.min(Math.abs(diff), maxDelta);
        pl.facing = input.moveX > 0 ? 1 : -1;
      } else {
        const friction = pl.onGround ? 2100 : 620;
        if (Math.abs(pl.vx) <= friction * dt) pl.vx = 0;
        else pl.vx -= Math.sign(pl.vx) * friction * dt;
      }
      const flipSpeed = 14;
      if (pl.visualScaleX < pl.facing) {
        pl.visualScaleX = Math.min(pl.facing, pl.visualScaleX + flipSpeed * dt);
      } else if (pl.visualScaleX > pl.facing) {
        pl.visualScaleX = Math.max(pl.facing, pl.visualScaleX - flipSpeed * dt);
      }
      if (pl.onGround) {
        pl.coyoteTimer = 0.13;
      } else {
        pl.coyoteTimer = Math.max(0, pl.coyoteTimer - dt);
      }
      if (input.jumpPressed) {
        pl.jumpBufferTimer = 0.13;
      } else {
        pl.jumpBufferTimer = Math.max(0, pl.jumpBufferTimer - dt);
      }
      if (pl.jumpBufferTimer > 0 && pl.coyoteTimer > 0) {
        pl.vy = this.inMud ? -470 : -565;
        pl.onGround = false;
        pl.coyoteTimer = 0;
        pl.jumpBufferTimer = 0;
        pl.squashX = 0.82;
        pl.squashY = 1.22;
        audio.unlock();
        audio.playJump();
        this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, 5, ["#e4c89b", "#f8eed8"], "chalk", 80);
      }
      if (!input.jumpHeld && pl.vy < -210) {
        pl.vy += 1200 * dt;
      }
      const wasGliding = pl.gliding;
      const inWind = ch.windDrafts.some(
        (w) => w.active && pl.x + pl.w > w.x && pl.x < w.x + w.w && pl.y + pl.h > w.y && pl.y < w.y + w.h
      );
      if (pl.canGlide && !pl.onGround && input.jumpHeld && (pl.vy > 10 || inWind)) {
        pl.gliding = true;
        if (!wasGliding) {
          audio.playGlideOpen();
        }
      } else {
        pl.gliding = false;
      }
      const gravity = pl.gliding ? 320 : 1280;
      pl.vy += gravity * dt;
      if (inWind) {
        const lift = pl.gliding ? 1150 : 620;
        pl.vy -= lift * dt;
        pl.vy = Math.max(-390, pl.vy);
      }
      const maxFall = pl.gliding ? 115 : 740;
      if (pl.vy > maxFall) pl.vy = maxFall;
      if (input.lanternPressed && pl.lanternCooldown <= 0) {
        this.triggerLanternPulse();
      }
      pl.x += pl.vx * dt;
      pl.x += (this.windForce || 0) * dt;
      pl.x = Math.max(12, Math.min(ch.worldWidth - pl.w - 12, pl.x));
      const prevBottom = pl.y + pl.h;
      const wasOnGround = pl.onGround;
      pl.y += pl.vy * dt;
      pl.onGround = false;
      for (const p of ch.platforms) {
        const isSolidChalk = p.kind !== "chalk" || p.permanentlyLit || (p.revealTimer ?? 0) > 0;
        const isSolidFold = p.kind !== "folding" || p.foldState !== "folded";
        if (!isSolidChalk || !isSolidFold) continue;
        const overlapsX = pl.x + pl.w - 4 > p.x && pl.x + 4 < p.x + p.w;
        if (!overlapsX) continue;
        const prevPlatTop = p.kind === "moving" && p.vy ? p.y - p.vy * dt : p.y;
        const descendingLift = wasOnGround && p.kind === "moving" && (p.vy ?? 0) > 0 && Math.abs(prevBottom - prevPlatTop) <= 10;
        if (pl.vy >= 0 && (prevBottom <= prevPlatTop + 16 && pl.y + pl.h >= p.y || descendingLift)) {
          if (p.kind === "mushroom") {
            pl.y = p.y - pl.h;
            pl.vy = -785;
            pl.onGround = false;
            pl.gliding = false;
            pl.squashX = 0.78;
            pl.squashY = 1.28;
            p.bounceAnim = 1;
            audio.playBounce();
            inputManager.rumble(0.32, 0.45, 110);
            this.spawnBurst(pl.x + pl.w / 2, p.y, 10, ["#f7e9c7", "#e55c55", "#ffd76b"], "confetti", 150);
            break;
          }
          pl.y = p.y - pl.h;
          if (!wasOnGround && pl.vy > 180) {
            pl.squashX = 1.2;
            pl.squashY = 0.82;
            audio.playLand();
            inputManager.rumble(0.14, 0.2, 55);
            this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, 5, ["#d5b384", "#f3e5c7"], "chalk", 65);
          }
          pl.vy = 0;
          pl.onGround = true;
          if (p.kind === "moving" && p.vx) {
            pl.x += p.vx * dt;
          }
          if (p.kind === "folding" && p.foldState === "solid") {
            p.foldState = "shaking";
            p.foldTimer = ch.worldIndex >= 2 ? 0.56 : 0.74;
            audio.playCardboardFold();
          }
        }
      }
      if (pl.onGround && Math.abs(pl.vx) > 35) {
        pl.runCycle += dt * (Math.abs(pl.vx) * 0.045);
        this.stepSoundTimer -= dt;
        if (this.stepSoundTimer <= 0) {
          this.stepSoundTimer = 0.25;
          audio.playStep();
        }
      }
      this.inMud = false;
      for (const hz of ch.hazards) {
        if (hz.kind !== "mud") continue;
        if (pl.x + pl.w - 4 > hz.x && pl.x + 4 < hz.x + hz.w && pl.vy >= 0 && pl.y + pl.h >= hz.y + 26) {
          pl.y = hz.y + 26 - pl.h;
          pl.vy = 0;
          pl.onGround = true;
          this.inMud = true;
        }
      }
      if (this.inMud) {
        this.mudTime += dt;
        if (Math.random() < dt * 14) {
          this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, 1, ["#6a5238", "#4a3a28"], "ink", 45);
        }
        if (this.mudTime > 1.5) {
          this.mudTime = 0;
          this.hurtPlayer(false);
          if (this.screen === "playing") {
            pl.vy = -540;
            pl.onGround = false;
          }
        }
      } else {
        this.mudTime = Math.max(0, this.mudTime - dt * 2);
      }
      for (const hz of ch.hazards) {
        if (hz.kind === "mud") continue;
        if (hz.kind === "spikes" && hz.active === false) continue;
        if (pl.x + pl.w - 6 > hz.x && pl.x + 6 < hz.x + hz.w && pl.y + pl.h - 4 > hz.y && pl.y + 8 < hz.y + hz.h) {
          if (hz.kind === "ink_puddle") {
            this.hurtPlayer(true);
          } else {
            this.hurtPlayer(false);
          }
          break;
        }
      }
      if (ch.well && this.wellPhase === "forest" && pl.x + pl.w / 2 >= ch.well.triggerX) {
        if (this.sealsCollectedIds.size >= ch.sealsRequired) {
          this.startWellDescent();
          return;
        }
        pl.x = ch.well.triggerX - pl.w / 2 - 2;
        this.activeWorldPrompt = {
          text: `Колодец закрыт: Знаки ${this.sealsCollectedIds.size}/${ch.sealsRequired}`,
          x: ch.well.triggerX + 70,
          y: 455,
          keyHint: "!",
          action: "portal"
        };
      }
      if (pl.y > ch.worldHeight + 60) {
        this.hurtPlayer(true);
      }
    }
    triggerLanternPulse() {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      const cx = pl.x + pl.w / 2;
      const cy = pl.y + pl.h / 2 - 4;
      const pulseRadius = 215;
      pl.lanternCooldown = 0.65;
      pl.lanternGlow = 1;
      audio.unlock();
      audio.playLanternPulse();
      inputManager.rumble(0.22, 0.45, 95);
      this.pulses.push({ x: cx, y: cy, radius: 18, maxRadius: pulseRadius, alpha: 0.95 });
      this.spawnBurst(cx, cy, 14, ["#fff7cb", "#ffd86b", "#f2b84b"], "sparkle", 175);
      const chalkDuration = ch.worldIndex === 0 ? 6.5 : ch.worldIndex === 1 ? 5.2 : ch.worldIndex === 2 ? 4.4 : 3.9;
      for (const p of ch.platforms) {
        if (p.kind !== "chalk") continue;
        const px = Math.max(p.x, Math.min(cx, p.x + p.w));
        const py = Math.max(p.y, Math.min(cy, p.y + p.h));
        if (Math.hypot(cx - px, cy - py) <= pulseRadius) {
          p.revealTimer = chalkDuration;
          this.spawnBurst(p.x + p.w / 2, p.y + p.h / 2, 10, ["#fff8d8", "#f5d26a"], "chalk", 120);
        }
      }
      for (const e of ch.enemies) {
        if (e.purified) continue;
        const ex = e.x + e.w / 2;
        const ey = e.y + e.h / 2;
        if (Math.hypot(cx - ex, cy - ey) <= pulseRadius) {
          if (e.hp > 1 && e.stunTimer <= 0) {
            e.hp--;
            e.stunTimer = 1.65;
            this.spawnBurst(ex, ey, 8, ["#ffe680", "#fff7dd"], "sparkle", 135);
          } else {
            e.purified = true;
            audio.playStarPickup();
            this.spawnBurst(ex, ey, 16, ["#ffe680", "#70d69c", "#f5a962", "#fff7dd"], "confetti", 210);
          }
        }
      }
      if (this.boss && this.boss.active && !this.boss.defeated) {
        this.boss.projectiles = this.boss.projectiles.filter((proj) => {
          if (proj.kind === "ink_orb" && Math.hypot(cx - proj.x, cy - proj.y) <= pulseRadius * 0.8) {
            this.spawnBurst(proj.x, proj.y, 7, ["#ffe896", "#fff5d1"], "confetti", 130);
            return false;
          }
          return true;
        });
        for (const knot of this.boss.knots) {
          if (!knot.restored && knot.activePhase <= this.boss.phase) {
            if (Math.hypot(cx - knot.x, cy - knot.y) <= (this.boss.kind === "matryona" ? 132 : 165)) {
              this.restoreMemoryKnot(knot.id);
              break;
            }
          }
        }
      }
    }
    restoreMemoryKnot(knotId) {
      if (!this.boss) return;
      const knot = this.boss.knots.find((k) => k.id === knotId);
      if (!knot || knot.restored) return;
      knot.restored = true;
      this.boss.projectiles = [];
      this.boss.stunTimer = this.boss.kind === "matryona" || this.boss.kind === "witch" ? 0.55 : 1.35;
      this.boss.windupTimer = 0;
      this.boss.attackTimer = this.boss.kind === "matryona" || this.boss.kind === "witch" ? 0.55 : 1.15;
      this.triggerShake(8, 0.35);
      audio.playThreadCollect();
      inputManager.rumble(0.55, 0.75, 280);
      this.spawnBurst(knot.x, knot.y, 28, ["#45c77e", "#f5c242", "#e35656", "#fff8d4"], "confetti", 280);
      const restoredCount = this.boss.knots.filter((k) => k.restored).length;
      if (restoredCount >= this.boss.knots.length) {
        this.boss.defeated = true;
        this.boss.active = false;
        this.boss.mood = "healed";
        this.spawnBurst(this.boss.x, this.boss.y, 48, ["#45c77e", "#f5c242", "#e35656", "#fff6ce"], "confetti", 340);
        const threadByWorld = ["emerald", "gold", "crimson"];
        const thread = threadByWorld[this.chapters[this.chapterIdx].worldIndex];
        if (thread) this.threads[thread] = true;
        this.showNotification(this.boss.kind === "witch" ? "Ведьма побеждена! Угольный макет рассыпается!" : thread ? "Нить Красок возвращена! Арка открылась!" : "Все шесть Узелков зажжены! Лес спасён!", "#ffe17a");
        this.pendingDialogueId = this.chapters[this.chapterIdx].bossVictoryDialogueId ?? null;
        this.pendingDialogueTimer = 1.3;
      } else {
        this.boss.phase = restoredCount + 1;
        if (this.boss.kind === "witch") this.redrawLevel(true);
        this.showNotification(`Узелок зажжён (${restoredCount}/${this.boss.knots.length})!`, "#ffe17a");
        if (this.boss.kind === "matryona" && (restoredCount === 2 || restoredCount === 4 || restoredCount === 5)) {
          const ch = this.chapters[this.chapterIdx];
          for (let i = 0; i < 2; i++) {
            const x = this.boss.arenaX + 380 + i * 960;
            ch.enemies.push({
              id: `matryona_bat_${restoredCount}_${i}`,
              kind: restoredCount === 5 && i === 1 ? "folded_spider" : "shadow_bat",
              x,
              y: restoredCount === 5 && i === 1 ? 552 : 305,
              w: 46,
              h: 34,
              originX: x,
              originY: restoredCount === 5 && i === 1 ? 552 : 305,
              patrolRange: 210,
              speed: 155 + restoredCount * 10,
              dir: i === 0 ? 1 : -1,
              stunTimer: 0,
              hp: 2,
              maxHp: 2,
              purified: false,
              animPhase: i * 2
            });
          }
        }
      }
      this.emitHud();
    }
    hurtPlayer(fatal) {
      const pl = this.player;
      if (this.godmode) return;
      if (this.screen !== "playing" || pl.invulnTimer > 0 && !fatal) return;
      audio.playHurt();
      inputManager.rumble(0.6, 0.4, 180);
      this.triggerShake(7, 0.25);
      this.spawnBurst(pl.x + pl.w / 2, pl.y + pl.h / 2, 12, ["#e55454", "#d8b688", "#f6ebd2"], "confetti", 170);
      pl.hp = fatal ? 0 : Math.max(0, pl.hp - 1);
      pl.invulnTimer = 1.4;
      if (pl.hp > 0) {
        pl.vy = -360;
        pl.vx = -pl.facing * 220;
        this.emitHud();
        return;
      }
      this.loseLife();
    }
    loseLife() {
      const pl = this.player;
      if (this.godmode) {
        pl.hp = pl.maxHp;
        this.emitHud();
        return;
      }
      this.lives = Math.max(0, this.lives - 1);
      pl.vx = 0;
      pl.vy = 0;
      pl.gliding = false;
      this.dialogue = null;
      this.pendingDialogueId = null;
      this.notification = null;
      this.newestPostcard = null;
      if (this.lives <= 0) {
        this.screen = "gameover";
        this.gameoverTimer = GAME_OVER_SECONDS;
        audio.requestMusic(18);
      } else {
        this.screen = "death";
        this.deathTimer = 2;
      }
      this.emitHud();
    }
    restartLevel() {
      this.screen = "playing";
      this.loadChapter(this.chapterIdx, false);
      this.emitHud();
    }
    updateEnemies(dt) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      for (const e of ch.enemies) {
        if (e.purified) continue;
        e.animPhase += dt;
        if (e.stunTimer > 0) {
          e.stunTimer = Math.max(0, e.stunTimer - dt);
          if (pl.x + pl.w - 6 > e.x + 4 && pl.x + 6 < e.x + e.w - 4 && pl.y + pl.h - 4 > e.y + 4 && pl.y + 8 < e.y + e.h - 4 && pl.vy > 0 && pl.y + pl.h - pl.vy * dt <= e.y + 18) {
            e.purified = true;
            pl.vy = -450;
            audio.playBounce();
            this.spawnBurst(e.x + e.w / 2, e.y + e.h / 2, 14, ["#ffe382", "#fff7dc", "#78d49c"], "confetti", 180);
          }
          continue;
        }
        e.x += e.dir * e.speed * dt;
        if (e.x > e.originX + e.patrolRange) {
          e.x = e.originX + e.patrolRange;
          e.dir = -1;
        } else if (e.x < e.originX - e.patrolRange) {
          e.x = e.originX - e.patrolRange;
          e.dir = 1;
        }
        if (e.kind === "paper_crow" || e.kind === "paper_moth" || e.kind === "shadow_bat") {
          const wave = Math.sin(this.time * (e.kind === "paper_moth" ? 5.2 : 2.9) + e.animPhase);
          const dive = e.kind === "shadow_bat" && Math.abs(pl.x - e.x) < 235 && pl.y > e.y ? 85 : 0;
          e.y = e.originY + wave * (e.kind === "paper_moth" ? 35 : 26) + dive;
        }
        if (pl.x + pl.w - 6 > e.x + 4 && pl.x + 6 < e.x + e.w - 4 && pl.y + pl.h - 4 > e.y + 4 && pl.y + 8 < e.y + e.h - 4) {
          if (pl.vy > 0 && pl.y + pl.h - pl.vy * dt <= e.y + 18) {
            e.purified = true;
            pl.vy = -445;
            audio.playBounce();
            this.spawnBurst(e.x + e.w / 2, e.y + e.h / 2, 14, ["#ffe382", "#fff7dc", "#78d49c"], "confetti", 180);
          } else {
            this.hurtPlayer(false);
          }
        }
      }
    }
    updateNpcsAndPrompts(dt, input) {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      const pCx = pl.x + pl.w / 2;
      const pCy = pl.y + pl.h / 2;
      this.activeWorldPrompt = null;
      const interactKey = input.inputMode === "gamepad" ? "[Y / B]" : "[E]";
      for (const npc of ch.npcs) {
        npc.facing = pCx < npc.x ? -1 : 1;
        if (npc.followPlayer && npc.talked) {
          const targetX = pl.x - pl.facing * 64;
          const dx = targetX - npc.x;
          if (Math.abs(dx) > 12 && Math.abs(dx) < 260 && Math.abs(pl.y - npc.y) < 55) {
            npc.x += Math.sign(dx) * Math.min(Math.abs(dx), 150 * dt);
            npc.facing = dx > 0 ? 1 : -1;
          }
        }
        const dist = Math.hypot(pCx - npc.x, pCy - npc.y);
        if (npc.autoTriggerRadius && !npc.talked && dist <= npc.autoTriggerRadius) {
          npc.talked = true;
          this.storyFlags["npc_" + npc.id] = true;
          this.startDialogue(npc.dialogueId);
          return true;
        }
        if (npc.speakerId !== "matryona" && dist < 96) {
          this.activeWorldPrompt = {
            text: `Поговорить: ${npc.name}`,
            x: npc.x,
            y: npc.y - 44,
            keyHint: interactKey,
            action: "interact"
          };
          if (input.interactPressed) {
            const repeatId = npc.dialogueId + "_repeat";
            const scriptToRun = npc.talked && DIALOGUES[repeatId] ? repeatId : npc.dialogueId;
            npc.talked = true;
            this.storyFlags["npc_" + npc.id] = true;
            this.startDialogue(scriptToRun);
            return true;
          }
        }
      }
      if (this.boss && ch.bossArena && !this.boss.active && !this.boss.defeated) {
        if (pCx > ch.bossArena.x + 105) {
          if (this.sealsCollectedIds.size >= ch.sealsRequired) {
            this.startDialogue(ch.bossIntroDialogueId);
            return true;
          }
          this.activeWorldPrompt = {
            text: `Вернись за Знаками: ${this.sealsCollectedIds.size}/${ch.sealsRequired}`,
            x: ch.bossArena.x + 210,
            y: 455,
            keyHint: "!",
            action: "portal"
          };
        }
      }
      if (ch.portal) {
        const portalCx = ch.portal.x + ch.portal.w / 2;
        const portalCy = ch.portal.y + ch.portal.h / 2;
        const dist = Math.hypot(pCx - portalCx, pCy - portalCy);
        if (dist < 88) {
          const hasSeals = this.sealsCollectedIds.size >= ch.sealsRequired;
          const bossReady = !this.boss || this.boss.defeated && !this.pendingDialogueId;
          const hasThread = !ch.portal.requiresThread || this.threads[ch.portal.requiresThread];
          const wellReady = !ch.well || this.wellPhase === "done";
          const unlocked = hasSeals && bossReady && hasThread && wellReady;
          this.activeWorldPrompt = {
            text: unlocked ? ch.portal.label : !hasSeals ? `Найди Знаки: ${this.sealsCollectedIds.size}/${ch.sealsRequired}` : "Сначала помоги Хранителю!",
            x: portalCx,
            y: ch.portal.y - 54,
            keyHint: unlocked ? interactKey : "!",
            action: "portal"
          };
          if (ch.well && this.wellPhase === "chamber" && dist < 130) {
            this.activeWorldPrompt = null;
            this.startEggGame();
            return true;
          }
          if (unlocked && input.interactPressed) {
            audio.playThreadCollect();
            inputManager.rumble(0.3, 0.5, 160);
            if (ch.burning) {
              this.startDialogue(ch.portal.finalDialogueId ?? "ch4_burning_escape");
              return true;
            }
            if (this.chapterIdx + 1 < this.chapters.length) {
              this.loadChapter(this.chapterIdx + 1, false);
              this.emitHud();
              return true;
            }
          }
        }
      }
      return false;
    }
    updateCollectibles() {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      const pCx = pl.x + pl.w / 2;
      const pCy = pl.y + pl.h / 2;
      for (const item of ch.collectibles) {
        if (item.collected) continue;
        if (Math.hypot(pCx - item.x, pCy - item.y) < 40) {
          item.collected = true;
          if (item.kind === "star") {
            this.starsCollectedIds.add(item.id);
            audio.playStarPickup();
            inputManager.rumble(0.12, 0.25, 65);
            this.spawnBurst(item.x, item.y, 12, ["#ffd95c", "#fff6cc", "#f2a841"], "sparkle", 150);
          } else if (item.kind === "seal") {
            this.sealsCollectedIds.add(item.id);
            audio.playStarPickup();
            inputManager.rumble(0.2, 0.38, 110);
            this.spawnBurst(item.x, item.y, 16, ["#f6e9c8", "#f4c763", "#75c897"], "confetti", 170);
            this.showNotification(`Бумажный Знак: ${this.sealsCollectedIds.size}/${ch.sealsRequired}`, "#f5d477");
          } else if (item.kind === "postcard" && item.postcardId) {
            const isNewCard = !this.postcardsFound.has(item.postcardId);
            this.postcardsFound.add(item.postcardId);
            audio.playThreadCollect();
            inputManager.rumble(0.25, 0.4, 140);
            this.spawnBurst(item.x, item.y, 18, ["#f6ebd2", "#e5b84b", "#d95858"], "confetti", 170);
            const pc = POSTCARDS[item.postcardId];
            if (pc && isNewCard) {
              this.newestPostcard = pc;
            }
          } else if (item.kind === "thread" && item.threadColor) {
            this.threads[item.threadColor] = true;
            audio.playThreadCollect();
            inputManager.rumble(0.45, 0.65, 240);
            this.triggerShake(5, 0.25);
            const names = {
              emerald: "Изумрудная Нить возвращена! Арка открыта!",
              gold: "Золотая Нить возвращена! Арка открыта!",
              crimson: "Алая Нить возвращена! Путь в Театр открыт!"
            };
            const hexes = {
              emerald: "#5ad490",
              gold: "#f7c948",
              crimson: "#f06767"
            };
            this.spawnBurst(item.x, item.y, 26, [hexes[item.threadColor], "#fff8d4", "#f6c758"], "confetti", 230);
            this.showNotification(names[item.threadColor], hexes[item.threadColor]);
          }
          this.emitHud();
        }
      }
    }
    updateCheckpoints() {
      const ch = this.chapters[this.chapterIdx];
      const pl = this.player;
      const pCx = pl.x + pl.w / 2;
      for (const cp of ch.checkpoints) {
        if (!cp.activated && Math.abs(pCx - cp.x) < 46 && Math.abs(pl.y + pl.h - cp.y) < 75) {
          cp.activated = true;
          pl.checkpointX = cp.x - pl.w / 2;
          pl.checkpointY = cp.y - pl.h;
          audio.playStarPickup();
          inputManager.rumble(0.18, 0.35, 110);
          this.spawnBurst(cp.x, cp.y - 95, 14, ["#ffe680", "#58c785", "#fff8d6"], "confetti", 150);
          pl.hp = pl.maxHp;
          this.showNotification(`Скворечник: ${cp.name}. Сердца восстановлены!`, "#88d99a");
        }
      }
    }
    updateBoss(dt) {
      const boss = this.boss;
      if (!boss) return;
      const world = this.chapters[this.chapterIdx].worldIndex;
      const isFinal = boss.kind === "matryona" || boss.kind === "witch";
      boss.targetX = boss.baseX + Math.sin(this.time * (0.95 + world * 0.18 + (isFinal ? boss.phase * 0.08 : 0))) * (boss.active ? 165 + world * 45 : 24);
      boss.targetY = boss.defeated ? 340 : boss.baseY + Math.cos(this.time * (1.4 + (isFinal ? 0.45 : 0))) * (isFinal ? 46 : 28);
      boss.x += (boss.targetX - boss.x) * Math.min(1, dt * (isFinal ? 3.4 : 2.5));
      boss.y += (boss.targetY - boss.y) * Math.min(1, dt * (isFinal ? 3.2 : 2.5));
      if (boss.defeated) {
        boss.armAngleL = -0.35 + Math.sin(this.time * 2.2) * 0.12;
        boss.armAngleR = 0.35 - Math.sin(this.time * 2.2) * 0.12;
        return;
      }
      if (!boss.active) return;
      if (boss.stunTimer > 0) {
        boss.stunTimer = Math.max(0, boss.stunTimer - dt);
        boss.armAngleL = -0.6;
        boss.armAngleR = 0.6;
      } else {
        boss.armAngleL = 0.2 + Math.sin(this.time * 3.5) * 0.38;
        boss.armAngleR = -0.2 - Math.cos(this.time * 4.1) * 0.45;
        if (boss.windupTimer > 0) {
          boss.windupTimer -= dt;
          if (boss.windupTimer <= 0) {
            this.fireBossAttack(boss, world);
            boss.attackTimer = isFinal ? Math.max(0.62, 1.48 - boss.phase * 0.14) : Math.max(0.84, 2.1 - world * 0.24 - boss.phase * 0.14);
          }
        } else {
          boss.attackTimer -= dt;
          if (boss.attackTimer <= 0) {
            boss.attackSequence++;
            boss.pendingPattern = boss.kind === "witch" ? ["fan", "drop", "ring", "sweep"][boss.attackSequence % 4] : boss.kind === "spider" ? boss.attackSequence % 3 === 1 ? "drop" : boss.attackSequence % 3 === 2 ? "ring" : "fan" : world >= 2 && boss.attackSequence % 3 === 0 ? "sweep" : world >= 1 && boss.attackSequence % 2 === 0 ? "ring" : "fan";
            boss.aimX = this.player.x + this.player.w / 2;
            boss.aimY = this.player.y + this.player.h / 2;
            boss.windupTimer = isFinal ? boss.phase >= 4 ? 0.34 : 0.42 : 0.6;
            audio.playCardboardFold();
          }
        }
      }
      const pl = this.player;
      const pCx = pl.x + pl.w / 2;
      const pCy = pl.y + pl.h / 2;
      boss.projectiles = boss.projectiles.filter((proj) => {
        proj.x += proj.vx * dt;
        proj.y += proj.vy * dt;
        proj.life -= dt;
        if (proj.life <= 0) return false;
        if (Math.hypot(pCx - proj.x, pCy - proj.y) < proj.radius + 17) {
          this.hurtPlayer(false);
          return false;
        }
        return true;
      });
    }
    fireBossAttack(boss, world) {
      const isFinal = boss.kind === "matryona" || boss.kind === "witch";
      const speed = 215 + world * 35 + boss.phase * (isFinal ? 15 : 12);
      const addShot = (x, y, angle, kind, shotSpeed = speed) => {
        boss.projectiles.push({
          id: `bp_${this.time}_${boss.projectiles.length}`,
          x,
          y,
          vx: Math.cos(angle) * shotSpeed,
          vy: Math.sin(angle) * shotSpeed,
          radius: kind === "shadow_shard" ? 11 : 14,
          kind,
          angle,
          life: 5.5
        });
      };
      if (boss.pendingPattern === "drop") {
        const spread = 120 + boss.phase * 14;
        for (let i = -1; i <= 1; i++) {
          const x = Math.max(boss.arenaX + 40, Math.min(boss.arenaX + boss.arenaWidth - 40, boss.aimX + i * spread));
          addShot(x, 215, Math.PI / 2, "shadow_shard", 300 + boss.phase * 22);
        }
      } else if (boss.pendingPattern === "ring") {
        const count = 8 + boss.phase + world * 2;
        for (let i = 0; i < count; i++) {
          const angle = i * Math.PI * 2 / count + boss.attackSequence * 0.21;
          addShot(boss.x, boss.y, angle, world >= 2 ? "shadow_shard" : "ink_orb", speed * 0.82);
        }
        if (isFinal && boss.phase >= 3) {
          const aim = Math.atan2(boss.aimY - boss.y, boss.aimX - boss.x);
          addShot(boss.x, boss.y, aim, "scissor_wave", speed * 1.05);
        }
      } else if (boss.pendingPattern === "sweep") {
        const toRight = boss.attackSequence % 2 === 0;
        const x = toRight ? boss.arenaX + 55 : boss.arenaX + boss.arenaWidth - 60;
        const angle = toRight ? 0 : Math.PI;
        addShot(x, 540, angle, "scissor_wave", speed * 1.06);
        addShot(x, 450, angle, "shadow_shard", speed * 0.92);
        if (isFinal) {
          addShot(x, 345, angle, "scissor_wave", speed * 0.84);
          if (boss.phase >= 4) {
            const revX = toRight ? boss.arenaX + boss.arenaWidth - 60 : boss.arenaX + 55;
            addShot(revX, 265, toRight ? Math.PI : 0, "shadow_shard", speed * 0.88);
          }
        }
      } else {
        const baseAngle = Math.atan2(boss.aimY - boss.y, boss.aimX - boss.x);
        const count = 1 + world + Math.floor(boss.phase / 2) + (isFinal ? 1 : 0);
        for (let i = 0; i < count; i++) {
          const spread = (i - (count - 1) / 2) * (isFinal ? 0.19 : 0.26);
          addShot(
            boss.x,
            boss.y + 12,
            baseAngle + spread,
            world >= 2 && i % 2 ? "shadow_shard" : "scissor_wave"
          );
        }
        if (isFinal && boss.phase >= 5) {
          addShot(boss.x, boss.y - 24, baseAngle - 0.55, "shadow_shard", speed * 0.9);
          addShot(boss.x, boss.y - 24, baseAngle + 0.55, "shadow_shard", speed * 0.9);
        }
      }
      inputManager.rumble(0.12 + world * 0.04, 0.2, 75);
    }
    updatePulses(dt) {
      this.pulses = this.pulses.filter((p) => {
        p.radius += dt * 490;
        p.alpha = Math.max(0, 1 - p.radius / p.maxRadius);
        return p.radius < p.maxRadius;
      });
    }
    updateParticles(dt) {
      this.particles = this.particles.filter((p) => {
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot * dt;
        if (p.shape === "confetti") {
          p.vy += 320 * dt;
          p.vx *= 0.985;
        }
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);
        return p.life < p.maxLife;
      });
      if (this.particles.length < 34 && Math.random() < dt * 8) {
        this.particles.push({
          x: this.cameraX + Math.random() * 1150,
          y: this.cameraY + 40 + Math.random() * 640,
          vx: (Math.random() - 0.5) * 16,
          vy: -6 - Math.random() * 12,
          size: 1.5 + Math.random() * 2.5,
          color: "#ffeca8",
          alpha: 0.55,
          life: 0,
          maxLife: 4 + Math.random() * 3,
          rotation: 0,
          vRot: 0,
          shape: "chalk"
        });
      }
      if (this.particles.length > 180) {
        this.particles.splice(0, this.particles.length - 180);
      }
    }
    updateCamera(dt) {
      const ch = this.chapters[this.chapterIdx];
      const dispW = this.canvas.clientWidth || 1280;
      const dispH = this.canvas.clientHeight || 720;
      const aspect = dispW / Math.max(1, dispH);
      const viewH = aspect < 1.15 ? 760 : 700;
      const viewW = viewH * aspect;
      const inWell = Boolean(ch.well) && this.wellPhase !== "forest";
      let targetX = inWell ? this.player.x + this.player.w / 2 - viewW * 0.5 : ch.burning ? this.player.x + this.player.w / 2 - viewW * 0.56 : ch.flight ? this.player.x + this.player.w / 2 - viewW * 0.3 : ch.vertical ? this.player.x + this.player.w / 2 - viewW * 0.5 : this.player.x + this.player.w / 2 - viewW * 0.42 + this.player.facing * 55;
      if (this.boss && this.boss.active) {
        const arena = ch.bossArena;
        targetX = Math.max(
          arena.x - 40,
          Math.min(arena.x + arena.width - viewW + 70, this.player.x - viewW * 0.44)
        );
      }
      targetX = Math.max(0, Math.min(Math.max(0, ch.worldWidth - viewW), targetX));
      const targetYFocus = inWell ? 0.5 : ch.vertical ? 0.54 : 0.56;
      const targetY = Math.max(
        0,
        Math.min(Math.max(0, ch.worldHeight - viewH), this.player.y - viewH * targetYFocus)
      );
      this.cameraX += (targetX - this.cameraX) * Math.min(1, dt * 6);
      this.cameraY += (targetY - this.cameraY) * Math.min(1, dt * (ch.vertical ? 6.5 : 4.8));
    }
    render() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = this.canvas.clientWidth || window.innerWidth;
      const displayH = this.canvas.clientHeight || window.innerHeight;
      if (this.canvas.width !== Math.floor(displayW * dpr) || this.canvas.height !== Math.floor(displayH * dpr)) {
        this.canvas.width = Math.floor(displayW * dpr);
        this.canvas.height = Math.floor(displayH * dpr);
      }
      this.ctx.save();
      this.ctx.scale(dpr, dpr);
      const shakeX = this.shakeTimer > 0 ? (Math.random() - 0.5) * 2 * this.shakeIntensity : 0;
      const shakeY = this.shakeTimer > 0 ? (Math.random() - 0.5) * 2 * this.shakeIntensity : 0;
      const threadsCount = Object.values(this.threads).filter(Boolean).length;
      const chapter = this.chapters[this.chapterIdx];
      renderWorld(this.ctx, displayW, displayH, {
        chapter,
        player: this.player,
        boss: this.boss,
        cameraX: this.cameraX,
        cameraY: this.cameraY,
        shakeX,
        shakeY,
        time: this.time,
        particles: this.particles,
        pulses: this.pulses,
        fireX: this.fireX,
        redrawFlash: this.redrawFlash || 0,
        redrawFlash: this.redrawFlash || 0,
        boulderX: this.boulderX,
        boulderRot: this.boulderRot,
        boulderVisible: this.boulderState === "rolling" && Boolean(chapter.boulder),
        wellDark: Boolean(chapter.well) && this.wellPhase !== "forest" && this.wellPhase !== "eggs",
        eggGame: this.eggGame,
        threadsCollected: this.threads,
        portalUnlocked: this.sealsCollectedIds.size >= chapter.sealsRequired && (!this.boss || this.boss.defeated && !this.pendingDialogueId),
        inputMode: this.lastInput.inputMode,
        activePrompt: this.dialogue ? null : this.activeWorldPrompt,
        worldColorProgress: 0.35 + threadsCount / 3 * 0.65
      });
      this.ctx.restore();
      if (this.eggGame) drawEggGame(this.ctx, displayW, displayH, this.eggGame);
    }
    emitHud() {
      const ch = this.chapters[this.chapterIdx];
      const totalStars = this.chapters.reduce((sum, level) => sum + level.collectibles.filter((item) => item.kind === "star").length, 0);
      const topPortalY = ch.portal ? ch.portal.y + ch.portal.h : 250;
      const altSpan = Math.max(1, ch.spawnY - topPortalY);
      const altPct = ch.vertical ? Math.max(0, Math.min(100, Math.round((ch.spawnY - this.player.y) / altSpan * 100))) : 0;
      const snapshot = {
        screen: this.screen,
        chapterIndex: this.chapterIdx,
        worldIndex: ch.worldIndex,
        stageInWorld: ch.stageInWorld,
        night: Boolean(ch.night),
        vertical: Boolean(ch.vertical),
        flight: Boolean(ch.flight),
        flightProgress: ch.flight ? Math.max(0, Math.min(100, Math.round((this.player.x - ch.spawnX) / (ch.worldWidth - ch.spawnX - 130) * 100))) : 0,
        flightSpeed: Math.round(this.flightSpeed),
        burning: Boolean(ch.burning),
        dungeon: Boolean(ch.dungeon),
        fog: Boolean(ch.fog),
        wellPhase: this.wellPhase,
        wind: this.windState === "gust" ? 2 : this.windState === "warn" ? 1 : 0,
        windDir: this.windDir || 1,
        broom: Boolean(ch.broom),
        wind: this.windState === "gust" ? 2 : this.windState === "warn" ? 1 : 0,
        windDir: this.windDir || 1,
        broom: Boolean(ch.broom),
        burningProgress: ch.burning ? Math.max(0, Math.min(100, Math.round((this.fireX - ch.spawnX) / (ch.worldWidth - ch.spawnX) * 100))) : 0,
        timeLeft: Math.ceil(this.timeLeft),
        totalLevels: this.chapters.length,
        altitudePercent: altPct,
        chapterRoman: ch.roman,
        chapterTitle: ch.title,
        chapterSubtitle: ch.subtitle,
        chapterBannerTimer: this.chapterBannerTimer,
        hp: this.player.hp,
        maxHp: this.player.maxHp,
        lives: this.lives,
        maxLives: DIFFICULTY_LIVES[this.difficulty],
        difficulty: this.difficulty,
        godmode: Boolean(this.godmode),
        starsCollected: this.starsCollectedIds.size,
        totalStars,
        sealsCollected: this.sealsCollectedIds.size,
        sealsRequired: ch.sealsRequired,
        threads: { ...this.threads },
        postcardsFound: Array.from(this.postcardsFound),
        canGlide: this.player.canGlide,
        lanternReady: Math.max(0, 1 - this.player.lanternCooldown / 0.65),
        inputMode: this.lastInput.inputMode,
        gamepadConnected: this.lastInput.gamepadConnected,
        gamepadName: this.lastInput.gamepadName,
        muted: audio.isMuted(),
        dialogue: this.dialogue ? {
          ...this.dialogue,
          lines: this.dialogue.lines
        } : null,
        activePrompt: this.activeWorldPrompt ? { text: this.activeWorldPrompt.text, action: this.activeWorldPrompt.action } : null,
        notification: this.notification ? { ...this.notification } : null,
        bossBar: this.boss && (this.boss.active || this.boss.defeated) ? {
          active: this.boss.active,
          name: this.boss.name,
          knotsRestored: this.boss.knots.filter((k) => k.restored).length,
          totalKnots: this.boss.knots.length,
          defeated: this.boss.defeated
        } : null,
        playTimeSeconds: Math.floor(this.playTimeSeconds),
        storyFlags: { ...this.storyFlags },
        newestPostcard: this.newestPostcard
      };
      this.hudListener(snapshot);
    }
  };

  // src/game/creditsData.ts
  var CREDIT_ROLES = [
    { role: "Производство", name: "Retro Nastya studio" },
    { role: "Дизайн и сценарий", name: "Pevel" }
  ];
  var CREDIT_STORY = [
    {
      title: "Коробка на чердаке",
      text: "Всё началось с картонной коробки. Настя сидела у окна бабушкиной мастерской и дорисовывала старый макет леса. Настольная лампа мигнула — и лес стал настоящим."
    },
    {
      title: "Три Нити Красок",
      text: "Внутри оказалось пусто: краски кто-то унёс. Совёнок Фёдор рассказал про Вырезалку, которая перерезала Изумрудную, Золотую и Алую Нити, чтобы остановить сказку."
    },
    {
      title: "Меловой Фонарик",
      text: "Настя зажгла фонарик и пошла по собственному рисунку. За каждым поворотом её ждали хранители. Они прятали нити не от злости, а от страха, что сказку закроют и о них забудут."
    },
    {
      title: "Дорога через четыре мира",
      text: "Она вернула Изумрудную Нить, взлетела на Оригами-Планере, переплыла чернильное болото, поднялась на вершину Шепчущего Бора и зажгла фонари в ночном лесу."
    },
    {
      title: "Колодец Бабы Яги",
      text: "В лесу из бабушкиной сказки, который Настя нарисовала сама, она сорвалась в старый колодец, спланировала на дно, переловила все яйца и уговорила старуху открыть ход в пещеру."
    },
    {
      title: "Валун и Паук",
      text: "В пещере Настя прошла ловушки, убежала от картонного валуна и освободила Паука-Прядильщика. А в Театре Теней узнала, что Вырезалка — это Матрёна, кукла бабушки Веры."
    },
    {
      title: "Занавес не закрывается",
      text: "Когда сцена загорелась, Настя выбежала из пожара вместе с Матрёной и всеми героями. Но краски сгорели — и Настя упала на чужой макет."
    },
    {
      title: "Угольный макет ведьмы",
      text: "Серый мир, нарисованный углем на старой бумаге. Ветер пытался сдуть Настю, а Ведьма перерисовывала тропинки прямо у неё под ногами. Но Настя прошла все испытания, оседлала метлу и зажгла шесть узелков на шали самой Ведьмы."
    }
  ];
  var CREDIT_JOKES = [
    "Совёнок Фёдор умеет летать только вниз. Вверх он предпочитает ходить пешком — так надёжнее.",
    "Аркадий клеит лодки на века. Век у бумажной лодки, к сожалению, короткий.",
    "Лисёнок Шуршик уверяет, что он не шуршит. Это шуршит лес, который ходит за ним следом.",
    "Если в пещере светятся грибы — это не грибы светятся. Это ты наконец нашёл розетку.",
    "Валун катится строго по расписанию. Расписание составляет лично Баба Яга.",
    "Яйца Бабы Яги бьются только об пол. Об корзинку они бьются исключительно из уважения.",
    "Матрёна семь лет репетировала роль злодейки. Премьера прошла с аншлагом.",
    "Настя рисует левой рукой, а закрашивает правой. Так быстрее. Бабушка говорила — не спеши.",
    "В недорисованном лесу не хватает только одного цвета. Настя называет его «цветом вторника».",
    "Паук-Прядильщик сплёл столько нитей, что запутался в них сам. Спасибо, что пришла Настя."
  ];
  var CREDIT_CAST = [
    { name: "Настя", note: "девочка с Меловым Фонариком и очень упрямой косичкой" },
    { name: "Совёнок Фёдор", note: "сторож опушки, специалист по полётам вниз" },
    { name: "Жаб-Переплётчик Аркадий", note: "мастер бумажных лодок и клея" },
    { name: "Лисёнок Шуршик", note: "главный шуршик леса" },
    { name: "Баба Яга", note: "хозяйка колодца, яиц и правил" },
    { name: "Паук-Прядильщик", note: "прял темноту, пока не вспомнил день" },
    { name: "Хранительница Матрёна", note: "кукла, которая дождалась" },
    { name: "Бабушка Вера", note: "автор всего этого леса" },
    { name: "Ведьма", note: "хозяйка угольного макета. Рисует быстро, стирает ещё быстрее" }
  ];
  var CREDIT_FOOTER = "производство Pevel 2026";
  return __toCommonJS(stdin_exports);
})();
