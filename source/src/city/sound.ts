import { quietAir } from './quiet';
import { isChristmas } from './season';
import type { Heard } from './cafe/drinks';
import { type RecordId, TUNES, type Voice } from './cafe/tunes';
import { AULD_LANG_SYNE, CAROLS, HAPPY_BIRTHDAY, type Song } from './songs';

/**
 * Every sound in the city, made on the spot so there are no files to load.
 * It is on unless the visitor turned it off, but browsers keep it silent until the first click or tap.
 * The radio plays when someone switches it on.
 */
const hertz = (key: number) => 440 * 2 ** ((key - 69) / 12);

/** Places with a sound of their own, for whoever comes close. */
export type Nearby = 'waves' | 'market' | 'projector' | 'train' | 'court' | 'jet' | 'harbour' | 'school';

/** Remembers on this device whether the visitor wants sound. */
export function keepSound(on: boolean) {
  try {
    localStorage.setItem('sound', on ? 'on' : 'off');
  } catch {}
}
export function wantsSound() {
  try {
    return localStorage.getItem('sound') !== 'off';
  } catch {
    return true;
  }
}

/** The quiet between two songs, in seconds. */
const REST = 9;

export class Sound {
  on = false;
  playing = false;
  private audio: AudioContext | null = null;
  private air!: GainNode;
  private muffle!: BiquadFilterNode;
  private near!: GainNode;
  private radio!: GainNode;
  private song!: GainNode;
  private songMuffle!: BiquadFilterNode;
  private songFrom = 0;
  private songNext = 0;
  private tune: Song = CAROLS[0]!;
  /** How close the visitor is to the square the music comes from. */
  private closeness = 0.7;
  /** How much of the music is left beside a place with sounds of its own, from 0 to 1. */
  private room = 1;
  /** How far the picture is above the city, where no birds are. */
  private high = 0;
  private humming = true;
  private nearby: Partial<Record<Nearby, { gain: GainNode; level: number }>> = {};
  private round: GainNode | null = null;
  private waiting = false;
  private hiss!: AudioBuffer;
  private dark = false;
  private where: 'out' | 'in' | 'open' = 'out';
  private timers: Record<string, ReturnType<typeof setInterval>> = {};
  private beat = 0;
  private nextBeat = 0;
  private boil: { stop(): void } | null = null;
  private away = false;
  private motors: { drone: GainNode; tones: OscillatorNode[]; jet: GainNode } | null = null;
  /** Told whenever sound goes on or off, for the rooms with a voice of their own. */
  readonly changed = new Set<() => void>();
  private engine: { gain: GainNode; wind: GainNode } | null = null;

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) void this.audio?.suspend();
      else if (this.on || this.playing || this.singing) void this.audio?.resume();
    });
  }

  /** Browsers only allow sound after a click, so nothing is made before the first one. */
  private ready() {
    if (this.audio) return void this.audio.resume();
    const audio = (this.audio = new AudioContext());
    const out = audio.createDynamicsCompressor();
    out.connect(audio.destination);
    this.air = new GainNode(audio, { gain: 0 });
    this.muffle = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 9000 });
    this.air.connect(this.muffle).connect(out);
    this.near = new GainNode(audio, { gain: 0 });
    this.near.connect(out);
    this.song = new GainNode(audio, { gain: 0 });
    this.songMuffle = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 12000 });
    this.song.connect(this.songMuffle).connect(out);
    // A small old speaker has no deep or very high notes
    this.radio = new GainNode(audio, { gain: 0 });
    this.radio.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: 170 })).connect(new BiquadFilterNode(audio, { type: 'lowpass', frequency: 2900 })).connect(out);
    this.hiss = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
    const wave = this.hiss.getChannelData(0);
    for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1;
    // A slow breeze under everything else
    const wind = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
    const swell = new GainNode(audio, { gain: 0.018 });
    const gusts = new OscillatorNode(audio, { frequency: 0.09 });
    gusts.connect(new GainNode(audio, { gain: 0.009 })).connect(swell.gain);
    wind.connect(new BiquadFilterNode(audio, { type: 'lowpass', frequency: 420 })).connect(swell).connect(this.air);
    wind.start();
    gusts.start();
  }

  turn(on: boolean) {
    this.on = on;
    if (on) this.ready();
    if (on && this.away && this.humming) this.hum();
    // Away from the city the songs wait until the visitor is back
    if (on && !this.away) this.jingle();
    else clearInterval(this.timers.song);
    clearInterval(this.timers.air);
    clearInterval(this.timers.places);
    if (on) this.timers.places = setInterval(() => this.audio?.state === 'running' && !this.away && this.life(), 260);
    if (on) this.timers.air = setInterval(() => this.audio?.state === 'running' && (this.dark ? this.cricket() : Math.random() < 0.42 && this.bird()), 900);
    if (on && this.inCafe) {
      this.cafe(true, this.wetness);
      this.playOwn();
    }
    if (!on) this.own?.el.pause();
    this.level();
    this.changed.forEach((tell) => tell());
    if (!on && !this.playing) setTimeout(() => !this.on && !this.playing && !this.singing && void this.audio?.suspend(), 700);
  }

  /** Birds by day, crickets by night. */
  night(dark: boolean) {
    this.dark = dark;
  }

  /** Outside, in a room, or on the open terrace. */
  place(where: 'out' | 'in' | 'open', visitingHome: boolean) {
    this.where = where;
    if (this.playing && !visitingHome) this.play(false);
    this.level();
  }

  private level() {
    if (!this.audio) return;
    const now = this.audio.currentTime;
    const inside = this.where === 'in';
    this.air.gain.setTargetAtTime(this.on && !this.away ? (inside ? 0.45 : 1) * (1 - this.high) : 0, now, this.away ? 0.25 : 0.6);
    this.engine?.gain.gain.setTargetAtTime(this.on && this.away && this.humming ? 1 : 0, now, 0.5);
    this.muffle.frequency.setTargetAtTime(inside ? 1900 : 9000, now, 0.25);
    this.near.gain.setTargetAtTime(this.on ? 1 : 0, now, 0.1);
    // The song comes from the square: softer indoors, and it makes way for the radio, the carol and the clock
    const song = !this.on || this.playing || this.singing || this.waiting || this.away ? 0 : this.room * (this.where === 'out' ? this.closeness : this.where === 'open' ? 0.6 : 0.4);
    this.song.gain.setTargetAtTime(song, now, song ? 0.7 : 0.2);
    this.songMuffle.frequency.setTargetAtTime(inside ? 2400 : 12000, now, 0.25);
    this.radio.gain.setTargetAtTime(this.playing ? (inside ? 0.5 : 0.18) : 0, now, 0.2);
  }

  /** One soft note that fades away. */
  private note(to: AudioNode, frequency: number, at: number, length: number, loud: number, type: OscillatorType = 'sine', slide = frequency) {
    const audio = this.audio!;
    const tone = new OscillatorNode(audio, { type, frequency });
    const volume = new GainNode(audio, { gain: 0 });
    tone.frequency.setValueAtTime(frequency, at);
    if (slide !== frequency) tone.frequency.exponentialRampToValueAtTime(slide, at + length);
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(loud, at + Math.min(0.012, length / 4));
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length);
    tone.connect(volume).connect(to);
    tone.start(at);
    tone.stop(at + length + 0.02);
  }

  private puff(to: AudioNode, at: number, length: number, loud: number, frequency: number, type: BiquadFilterType = 'lowpass') {
    const audio = this.audio!;
    const noise = new AudioBufferSourceNode(audio, { buffer: this.hiss });
    const volume = new GainNode(audio, { gain: 0 });
    volume.gain.setValueAtTime(loud, at);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length);
    noise.connect(new BiquadFilterNode(audio, { type, frequency })).connect(volume).connect(to);
    noise.start(at, Math.random());
    noise.stop(at + length);
  }

  private bird() {
    const start = this.audio!.currentTime + Math.random() * 0.4;
    const base = 2100 + Math.random() * 1700;
    const loud = 0.012 + Math.random() * 0.02;
    const calls = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < calls; i++) this.note(this.air, base * (1 + (i % 2) * 0.12), start + i * 0.15, 0.1, loud, 'sine', base * (i % 2 ? 0.86 : 1.3));
  }

  private cricket() {
    const start = this.audio!.currentTime + Math.random() * 0.15;
    for (const [pitch, loud, late] of [[4300, 0.011, 0], [4750, 0.005, 0.4]] as const)
      for (let i = 0; i < 4; i++) this.note(this.air, pitch, start + late + i * 0.055, 0.045, loud);
  }

  /** A ship's horn, from across the water. */
  horn() {
    if (!this.on || !this.audio) return;
    const start = this.audio.currentTime + 0.05;
    for (const [late, long] of [[0, 1.5], [2, 2.6]] as const) for (const [pitch, loud] of [[116.5, 0.05], [174.6, 0.03], [233, 0.018]] as const) this.note(this.air, pitch, start + late, long, loud, 'sawtooth');
  }

  /** Out in space there are no birds and no songs, only a low hum. Rooms with a voice of their own go without the hum. */
  space(away: boolean, humming = true) {
    const was = this.away;
    this.away = away;
    if (away) {
      this.humming = humming;
      this.quieten();
      clearInterval(this.timers.song);
      if (this.on && humming) this.hum();
    } else {
      this.rush(0);
      // Back in the city the song begins again
      if (was && this.on) this.jingle();
    }
    this.level();
  }

  /** The music box at the crib makes way for a film or a tour. */
  private quieten() {
    if (!this.singing) return;
    const { sung } = this;
    this.carol(false);
    sung?.();
  }

  private hum() {
    if (this.engine || !this.audio) return;
    const audio = this.audio;
    const gain = new GainNode(audio, { gain: 0 });
    gain.connect(audio.destination);
    quietAir(audio, this.hiss, 0.02, gain);
    const wind = new GainNode(audio, { gain: 0 });
    const air = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
    air.connect(new BiquadFilterNode(audio, { type: 'bandpass', frequency: 620, Q: 0.5 })).connect(wind).connect(gain);
    air.start();
    this.engine = { gain, wind };
    this.level();
  }

  /** The wind on the way down, from 0 to 1. */
  rush(speed: number) {
    if (this.engine && this.audio) this.engine.wind.gain.setTargetAtTime(speed * speed * 0.22, this.audio.currentTime, 0.12);
  }

  ping() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime + 0.02;
    this.note(this.near, 880, at, 1.6, 0.06);
    this.note(this.near, 1320, at, 1.1, 0.02);
  }

  step() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.puff(this.near, at, 0.09, 0.16, 300 + Math.random() * 120);
    this.note(this.near, 95 + Math.random() * 20, at, 0.08, 0.06, 'sine', 60);
  }

  purr() {
    if (!this.on || !this.audio) return;
    const start = this.audio.currentTime;
    for (let i = 0; i < 90; i++) this.puff(this.near, start + i * 0.042, 0.036, 0.05 * Math.sin((i / 90) * Math.PI) * (Math.floor(i / 22) % 2 ? 0.65 : 1) + 0.001, 210);
  }

  /** Paper through the slot, then a soft thud at the bottom of the box. */
  post() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime + 1.3;
    this.puff(this.near, at, 0.16, 0.12, 2600, 'bandpass');
    this.note(this.near, 130, at + 0.42, 0.16, 0.12, 'sine', 70);
  }

  /** The city's own music in December: one song after another, with a rest in between. */
  private jingle(song = this.tune, from = 0) {
    clearInterval(this.timers.song);
    this.round?.disconnect();
    if (!isChristmas()) return;
    const audio = this.audio!;
    const to = (this.round = new GainNode(audio));
    to.connect(this.song);
    this.tune = song;
    this.songFrom = audio.currentTime + 0.25 - from * song.eighth;
    this.songNext = song.beats.findIndex((b) => b.at >= from);
    const tick = () => {
      if (audio.state !== 'running') return;
      for (;;) {
        const beat = this.tune.beats[this.songNext]!;
        const at = this.songFrom + beat.at * this.tune.eighth;
        if (at > audio.currentTime + 3) return;
        // A sleeping tab wakes this up late: what was missed stays unplayed
        if (at >= audio.currentTime && !this.waiting) {
          for (const [key, length, loud] of beat.notes) this.note(to, hertz(key), at, length, loud);
          if (beat.shake) {
            for (const pitch of [3136, 3951, 5274]) this.note(to, pitch * (0.99 + Math.random() * 0.02), at + Math.random() * 0.012, 0.15, 0.0045 * beat.shake);
            this.puff(to, at, 0.05, 0.011 * beat.shake, 7000, 'highpass');
          }
        }
        if (++this.songNext === this.tune.beats.length) {
          this.songNext = 0;
          this.songFrom += this.tune.length * this.tune.eighth + REST;
          this.tune = CAROLS[(CAROLS.indexOf(this.tune) + 1) % CAROLS.length]!;
        }
      }
    };
    tick();
    this.timers.song = setInterval(tick, 300);
  }

  /** What can be heard from here: each place from 0 to 1, and how close the square is. */
  hear(levels: Record<Nearby, number>, closeness: number, room: number) {
    if (!this.on || !this.audio) return;
    const now = this.audio.currentTime;
    for (const [name, level] of Object.entries(levels) as [Nearby, number][]) {
      const had = this.nearby[name];
      if (!had && level < 0.02) continue;
      const it = had ?? this.open(name);
      if (Math.abs(it.level - level) > 0.01) it.gain.gain.setTargetAtTime((it.level = level), now, 0.5);
    }
    if (Math.abs(closeness - this.closeness) > 0.01 || Math.abs(room - this.room) > 0.01) {
      this.closeness = closeness;
      this.room = room;
      this.level();
    }
  }

  /** Makes the steady part of a place's sound the first time someone comes near. */
  private open(name: Nearby) {
    const audio = this.audio!;
    const gain = new GainNode(audio, { gain: 0 });
    gain.connect(this.air);
    const loop = (buffer: AudioBuffer, type: BiquadFilterType, frequency: number, loud: number, Q = 0.7) => {
      const noise = new AudioBufferSourceNode(audio, { buffer, loop: true });
      const volume = new GainNode(audio, { gain: loud });
      noise.connect(new BiquadFilterNode(audio, { type, frequency, Q })).connect(volume).connect(gain);
      noise.start(0, Math.random());
      return volume;
    };
    if (name === 'waves') {
      // Two swells that never quite meet, as on a shore
      for (const [frequency, loud, every] of [[520, 0.1, 0.105], [1500, 0.035, 0.137]] as const) {
        const swell = loop(this.hiss, 'lowpass', frequency, loud * 0.55);
        const pull = new OscillatorNode(audio, { frequency: every });
        pull.connect(new GainNode(audio, { gain: loud * 0.45 })).connect(swell.gain);
        pull.start();
      }
    } else if (name === 'school') loop(this.hiss, 'bandpass', 640, 0.012, 1.1);
    else if (name === 'market') loop(this.hiss, 'bandpass', 520, 0.05, 0.9);
    else if (name === 'jet') {
      // A soft rush with a thin whistle in it
      loop(this.hiss, 'lowpass', 320, 0.2);
      loop(this.hiss, 'bandpass', 1250, 0.03, 5);
    } else if (name === 'train') loop(this.hiss, 'lowpass', 150, 0.4);
    else if (name === 'projector') {
      // The film passes the lamp 18 times a second
      const film = audio.createBuffer(1, Math.round(audio.sampleRate / 18), audio.sampleRate);
      const wave = film.getChannelData(0);
      for (let i = 0; i < wave.length; i++) wave[i] = (Math.random() * 2 - 1) * (Math.exp(-i / 160) + 0.35 * Math.exp(-Math.abs(i - wave.length * 0.45) / 120) + 0.03);
      loop(film, 'bandpass', 2300, 0.16, 0.8);
    }
    return (this.nearby[name] = { gain, level: 0 });
  }

  /** The parts of those sounds that come and go. */
  private life() {
    const now = this.audio!.currentTime + 0.03;
    const near = (name: Nearby) => {
      const it = this.nearby[name];
      return it && it.level > 0.03 ? it.gain : null;
    };
    const market = near('market');
    // Many voices at once, too far away to be words
    if (market) for (let i = 0; i < 2; i++) if (Math.random() < 0.75) {
      const pitch = 120 + Math.random() * 150;
      const at = now + Math.random() * 0.2;
      for (const [k, loud] of [[1, 0.016], [2, 0.012], [3.1, 0.009], [5, 0.004]] as const) this.note(market, pitch * k, at, 0.13 + Math.random() * 0.14, loud, 'triangle', pitch * k * (0.86 + Math.random() * 0.25));
    }
    if (market && Math.random() < 0.03) this.note(market, 1900, now, 0.5, 0.012);
    const train = near('train');
    // Wheels over the joints in the rails: two and two
    if (train && now > this.nextJoint) {
      this.nextJoint = now + 0.76;
      for (const late of [0, 0.11, 0.3, 0.41]) this.puff(train, now + late, 0.07, late === 0.11 || late === 0.41 ? 0.2 : 0.3, 420);
    }
    const port = near('harbour');
    if (port) this.port(port, now);
    const yard = near('school');
    if (yard) this.yard(yard, now);
    const court = near('court');
    // A ball bounces a few times, then someone shoots
    if (court && now > this.nextBall) {
      this.nextBall = now + 5 + Math.random() * 5;
      const bounces = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < bounces; i++) {
        this.note(court, 150, now + i * 0.42, 0.11, 0.16, 'sine', 78);
        this.puff(court, now + i * 0.42, 0.05, 0.16, 520);
      }
      if (Math.random() < 0.6) this.puff(court, now + bounces * 0.42 + 0.7, 0.22, 0.14, 2600, 'bandpass');
    }
  }
  private nextJoint = 0;
  private nextGull = 0;
  private nextShip = 0;
  private nextChild = 0;
  private nextLesson = 0;

  /** Gulls over the quay, and now and then a ship far out. */
  private port(to: AudioNode, now: number) {
    if (now > this.nextGull) {
      this.nextGull = now + 2.5 + Math.random() * 6;
      const base = 1250 + Math.random() * 450;
      const loud = 0.02 + Math.random() * 0.026;
      const cries = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < cries; i++) {
        const at = now + i * (0.34 - i * 0.02);
        this.voice(to, base * (1 - i * 0.03), base * (0.62 - i * 0.02), at, 0.3 - i * 0.02, loud, [1900, 3300]);
      }
    }
    if (now > this.nextShip) {
      // Not at once, so it doesn't answer the visitor's own arrival
      if (this.nextShip) for (const [pitch, loud] of [[98, 0.05], [147, 0.03], [196, 0.016]] as const) this.note(to, pitch, now, 3.2, loud, 'sawtooth');
      this.nextShip = now + (this.nextShip ? 38 + Math.random() * 35 : 9);
    }
  }

  /** The bell rings the break in, and then the children are out in the yard. */
  private yard(to: AudioNode, now: number) {
    if (now > this.nextLesson) {
      this.nextLesson = now + 70 + Math.random() * 30;
      this.nextChild = now + 3.4;
      this.ringing(to, now, 6);
    }
    if (now < this.nextChild) return;
    this.nextChild = now + 0.25 + Math.random() * 0.9;
    const pitch = 340 + Math.random() * 230;
    const loud = 0.012 + Math.random() * 0.02;
    const vowel: [number, number] = Math.random() < 0.5 ? [950, 2700] : [620, 2300];
    const what = Math.random();
    if (what < 0.3) {
      // Laughing
      const many = 4 + Math.floor(Math.random() * 4);
      for (let i = 0; i < many; i++) this.voice(to, pitch * (1.25 - i * 0.05), pitch * (1.05 - i * 0.05), now + i * 0.13, 0.1, loud, [1000, 2800]);
    } else if (what < 0.55) {
      // Calling a friend: two notes, the second one lower and longer
      this.voice(to, pitch * 1.3, pitch * 1.42, now, 0.2, loud * 1.3, vowel);
      this.voice(to, pitch * 1.2, pitch * 1.05, now + 0.24, 0.42, loud * 1.3, vowel);
    } else for (let i = 0, many = 2 + Math.floor(Math.random() * 4); i < many; i++) this.voice(to, pitch * (0.9 + Math.random() * 0.3), pitch * (0.85 + Math.random() * 0.3), now + i * 0.17, 0.14, loud * 0.8, i % 2 ? [620, 2300] : [950, 2700]);
  }

  /** A throat and a mouth: a buzzing tone through two openings. */
  private voice(to: AudioNode, pitch: number, end: number, at: number, length: number, loud: number, mouth: readonly [number, number]) {
    const audio = this.audio!;
    const tone = new OscillatorNode(audio, { type: 'sawtooth', frequency: pitch });
    tone.frequency.setValueAtTime(pitch, at);
    tone.frequency.linearRampToValueAtTime((pitch + end) * 0.54, at + length * 0.35);
    tone.frequency.linearRampToValueAtTime(end, at + length);
    const volume = new GainNode(audio, { gain: 0 });
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(loud, at + length * 0.2);
    volume.gain.linearRampToValueAtTime(0, at + length);
    mouth.forEach((frequency, i) => tone.connect(new BiquadFilterNode(audio, { type: 'bandpass', frequency, Q: 4 })).connect(new GainNode(audio, { gain: i ? 0.7 : 1.6 })).connect(volume));
    volume.connect(to);
    tone.start(at);
    tone.stop(at + length + 0.02);
  }

  /** A brass bell, struck by hand. */
  private ringing(to: AudioNode, at: number, strokes: number) {
    for (let i = 0; i < strokes; i++) for (const [k, loud, length] of [[1, 0.05, 1.5], [2.02, 0.035, 1.1], [2.74, 0.03, 0.7], [4.1, 0.016, 0.4], [5.4, 0.01, 0.2]] as const) this.note(to, 640 * k, at + i * 0.42, length, loud);
  }

  /** The drone and the jet of a letter's film, each from 0 to 1. `effort` is how hard the drone works, and `high` how far above the city it all is. */
  motor(drone: number, effort: number, jet: number, high = 0) {
    if (Math.abs(high - this.high) > 0.02 || (!high && this.high)) {
      this.high = high;
      this.level();
    }
    const { audio } = this;
    if (!audio || !this.on) return;
    if (!this.motors) {
      if (!drone && !jet) return;
      // Four small propellers that never turn at quite the same speed
      const buzz = new GainNode(audio, { gain: 0 });
      const soft = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 1700 });
      soft.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: 150 })).connect(buzz).connect(this.near);
      const tones = [172, 176.5, 181, 187].map((frequency) => {
        const tone = new OscillatorNode(audio, { type: 'sawtooth', frequency });
        tone.connect(new GainNode(audio, { gain: 0.2 })).connect(soft);
        tone.start();
        return tone;
      });
      const engine = new GainNode(audio, { gain: 0 });
      engine.connect(this.near);
      for (const [type, frequency, loud, Q] of [['lowpass', 380, 0.5, 0.5], ['bandpass', 1400, 0.06, 4]] as const) {
        const air = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
        air.connect(new BiquadFilterNode(audio, { type, frequency, Q })).connect(new GainNode(audio, { gain: loud })).connect(engine);
        air.start(0, Math.random());
      }
      this.motors = { drone: buzz, tones, jet: engine };
    }
    const now = audio.currentTime;
    this.motors.drone.gain.setTargetAtTime(drone * 0.11, now, 0.12);
    this.motors.jet.gain.setTargetAtTime(jet * 0.5, now, 0.2);
    this.motors.tones.forEach((tone) => tone.detune.setTargetAtTime(effort * 500, now, 0.15));
  }

  private nextBall = 0;

  /** The pointer rests on a building. */
  tick() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.note(this.near, 1250, at, 0.05, 0.016, 'triangle', 900);
  }

  /** A key of the lock: each has its own note. */
  key(n: number) {
    if (!this.on || !this.audio) return;
    this.note(this.near, 620 + n * 46, this.audio.currentTime, 0.09, 0.05, 'triangle');
  }

  /** The lock says no, or yes. */
  answer(right: boolean) {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    if (right) [660, 880, 1320].forEach((pitch, i) => this.note(this.near, pitch, at + i * 0.09, 0.3, 0.05, 'triangle'));
    else [0, 0.2].forEach((late) => this.note(this.near, 118, at + late, 0.16, 0.09, 'sawtooth'));
  }

  /** The wheel of the hatch turns, the lid groans open and falls against its stop. */
  hatch() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    for (let i = 0; i < 9; i++) this.puff(this.near, at + 0.3 + i * 0.16, 0.05, 0.09, 1700, 'bandpass');
    this.note(this.near, 92, at + 1.6, 1.7, 0.09, 'sawtooth', 61);
    this.puff(this.near, at + 3.3, 0.5, 0.4, 240);
    this.note(this.near, 62, at + 3.3, 0.6, 0.2, 'sine', 40);
  }

  /** Something very large moves, or burns. */
  rumble(seconds: number, loud: number) {
    if (!this.on || !this.audio) return;
    const audio = this.audio;
    const at = audio.currentTime;
    const noise = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
    const low = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 90 + 260 * loud });
    const volume = new GainNode(audio, { gain: 0 });
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(0.5 * loud, at + seconds * 0.3);
    volume.gain.linearRampToValueAtTime(0.34 * loud, at + seconds * 0.6);
    volume.gain.linearRampToValueAtTime(0, at + seconds);
    noise.connect(low).connect(volume).connect(this.near);
    noise.start(at, Math.random());
    noise.stop(at + seconds + 0.05);
  }

  /** The clock tower counts the last seconds. */
  tock() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.note(this.near, 880, at, 0.09, 0.05, 'triangle', 900);
    this.note(this.near, 440, at, 0.14, 0.04, 'triangle', 700);
  }

  /** Air going past on the way to a place. */
  whoosh(seconds: number) {
    if (!this.on || !this.audio) return;
    const audio = this.audio;
    const at = audio.currentTime;
    const noise = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
    const band = new BiquadFilterNode(audio, { type: 'bandpass', frequency: 260, Q: 0.8 });
    const volume = new GainNode(audio, { gain: 0 });
    band.frequency.setValueAtTime(260, at);
    band.frequency.exponentialRampToValueAtTime(850, at + seconds * 0.45);
    band.frequency.exponentialRampToValueAtTime(240, at + seconds);
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(0.075, at + seconds * 0.42);
    volume.gain.linearRampToValueAtTime(0, at + seconds);
    noise.connect(band).connect(volume).connect(this.near);
    noise.start(at, Math.random());
    noise.stop(at + seconds + 0.05);
  }

  /** The tree changes its lights. */
  chime() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    [72, 76, 79, 84, 88, 91].forEach((key, i) => this.note(this.near, hertz(key + 12), at + i * 0.085, 1.1, 0.03));
  }

  /** The two notes before an announcement. */
  dingDong() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    [76, 72].forEach((key, i) => [1, 2, 3].forEach((k) => this.note(this.near, hertz(key) * k, at + i * 0.55, 1.6 / k, 0.045 / k ** 1.6)));
  }

  /** The little bell over the door of the shop. */
  doorBell() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    [0, 0.16, 0.36].forEach((after, i) => [1, 2.4, 3.9].forEach((k) => this.note(this.near, 2090 * k * (i % 2 ? 1.06 : 1), at + after, 1.1 / k, 0.022 / (k * (i + 1)))));
  }

  /* ---------- the coffee shop ---------- */

  private lounge: { gain: GainNode; keys: GainNode; rain: GainNode; groove: GainNode; dust: GainNode; at: number; next: number } | null = null;
  /** The record that plays in the coffee shop. The rain is one too, and a song of the visitor's own. */
  private record: RecordId | null = 'piano';
  private own: { el: HTMLAudioElement; url: string; wired: boolean } | null = null;
  /** The coffee shop's own quiet: a record, and rain against the window. `wet` is how hard it rains, from 0 to 1. */
  cafe(inside: boolean, wet: number) {
    this.inCafe = inside;
    this.wetness = wet;
    if (!this.audio || (!inside && !this.lounge)) return;
    const audio = this.audio;
    if (!this.lounge) {
      const gain = new GainNode(audio, { gain: 0 });
      gain.connect(this.near);
      const groove = new GainNode(audio, { gain: 1 });
      groove.connect(gain);
      const keys = new GainNode(audio, { gain: 1 });
      const soft = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 3000, Q: 0.3 });
      keys.connect(soft).connect(groove);
      // The room answers the music a little
      const length = Math.round(audio.sampleRate * 2.6);
      const answer = audio.createBuffer(2, length, audio.sampleRate);
      for (let c = 0; c < 2; c++) {
        const wave = answer.getChannelData(c);
        for (let i = 0; i < length; i++) wave[i] = (Math.random() * 2 - 1) * Math.exp((-i / length) * 6.5);
      }
      const hall = new ConvolverNode(audio, { buffer: answer });
      soft.connect(hall).connect(new GainNode(audio, { gain: 0.22 })).connect(groove);
      // The dust in the groove: a very soft hiss
      const dust = new GainNode(audio, { gain: 0 });
      const hush = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
      hush.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: 2400 })).connect(dust).connect(groove);
      hush.start();
      const rain = new GainNode(audio, { gain: 0 });
      rain.connect(gain);
      for (const [type, frequency, loud] of [['lowpass', 700, 0.055], ['bandpass', 2600, 0.016]] as const) {
        const noise = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true, playbackRate: type === 'lowpass' ? 0.8 : 1 });
        noise.connect(new BiquadFilterNode(audio, { type, frequency, Q: 0.4 })).connect(new GainNode(audio, { gain: loud })).connect(rain);
        noise.start(0, Math.random());
      }
      this.lounge = { gain, keys, rain, groove, dust, at: 0, next: 0 };
    }
    const now = audio.currentTime;
    const { gain, rain } = this.lounge;
    gain.gain.setTargetAtTime(inside ? 1 : 0, now, inside ? 1.2 : 0.35);
    rain.gain.setTargetAtTime(this.falls, now, 1.2);
    if (!inside) {
      clearInterval(this.timers.cafe);
      delete this.timers.cafe;
      this.own?.el.pause();
    } else if (!this.timers.cafe) {
      this.lounge.at = now + 1.4;
      this.lounge.next = 0;
      this.timers.cafe = setInterval(() => this.playCafe(), 300);
      this.playOwn();
    }
  }
  private inCafe = false;
  private wetness = 0;
  /** How hard it rains to the ear: the rain outside, or the record of it. */
  private get falls() {
    return Math.max(this.wetness, this.record === 'rain' ? 0.95 : 0);
  }

  /** Puts another record on, or lifts the needle. Both let what was there fade first. `song` is a file from the visitor's own device: it is played here and goes nowhere. */
  playRecord(id: RecordId | null, song?: File) {
    this.record = id;
    this.own?.el.pause();
    if (this.own && (song || (id && id !== 'own'))) {
      URL.revokeObjectURL(this.own.url);
      this.own = null;
    }
    const [room, audio] = [this.lounge, this.audio];
    if (id === 'own' && song) {
      const url = URL.createObjectURL(song);
      const el = new Audio(url);
      el.loop = true;
      this.own = { el, url, wired: false };
    }
    if (id === 'own') this.playOwn();
    if (!room || !audio) return;
    const now = audio.currentTime;
    // Notes that were already on their way fade with the old record
    const old = room.keys;
    old.gain.setTargetAtTime(0, now, 0.12);
    setTimeout(() => old.disconnect(), 1500);
    room.keys = new GainNode(audio, { gain: 1 });
    room.keys.connect(new BiquadFilterNode(audio, { type: 'lowpass', frequency: 3000, Q: 0.3 })).connect(room.groove);
    room.dust.gain.setTargetAtTime(id ? 0.0022 : 0, now, 0.2);
    room.rain.gain.setTargetAtTime(this.falls, now, 0.8);
    room.at = now + 0.9;
    room.next = 0;
  }
  /** The visitor's own song goes through the same speakers, once they are on. */
  private playOwn() {
    const { own, lounge, audio } = this;
    if (!own || !lounge || !audio || !this.on || !this.inCafe || this.record !== 'own') return;
    if (!own.wired) {
      own.wired = true;
      new MediaElementAudioSourceNode(audio, { mediaElement: own.el }).connect(new GainNode(audio, { gain: 0.32 })).connect(lounge.groove);
    }
    void own.el.play().catch(() => null);
  }
  /** The needle finds the groove. */
  needle(down: boolean) {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.puff(this.near, at, down ? 0.09 : 0.05, 0.05, 500);
    if (down) for (let i = 0; i < 9; i++) this.puff(this.near, at + 0.12 + Math.random() * 1.1, 0.012, 0.02 + Math.random() * 0.025, 3000, 'bandpass');
  }

  private playCafe() {
    const [room, audio] = [this.lounge, this.audio];
    if (!room || !audio || audio.state !== 'running' || !this.on) return;
    const now = audio.currentTime;
    // Single drops against the glass
    if (this.falls > 0) for (let i = 0; i < 3; i++) if (Math.random() < this.falls) this.note(room.rain, 1500 + Math.random() * 2600, now + Math.random() * 0.3, 0.035, 0.004 + Math.random() * 0.007, 'triangle');
    if (this.record === 'rain' && Math.random() < 0.008) this.rumble(5, 0.5);
    if (this.record && Math.random() < 0.35) this.puff(room.groove, now + Math.random() * 0.3, 0.008, 0.005 + Math.random() * 0.01, 3400, 'bandpass');
    const tune = this.record && TUNES[this.record];
    if (!tune) return;
    for (;;) {
      const note = tune.notes[room.next]!;
      const at = room.at + note.at * tune.beat;
      if (at > now + 1.5) return;
      if (at >= now) this.sounds(room.keys, note.voice ?? 'piano', note.key, at + Math.random() * 0.012, note.length * tune.beat, note.loud * (0.88 + Math.random() * 0.24));
      if (++room.next === tune.notes.length) {
        room.next = 0;
        room.at += tune.beats * tune.beat;
        // After a long sleep it begins again, and doesn't race through what was missed
        if (room.at < now) room.at = now + 1;
      }
    }
  }
  /** One note of one instrument, made of a few plain tones or a breath of noise. */
  private sounds(to: AudioNode, voice: Voice, key: number, at: number, length: number, loud: number) {
    const base = hertz(key);
    const tones = (list: readonly (readonly [number, number, number])[], type: OscillatorType = 'sine') => {
      for (const [k, share, fades] of list) this.note(to, base * k, at, Math.max(0.12, length * fades), loud * share, type);
    };
    switch (voice) {
      case 'piano': return this.pianoKey(to, key, at, length, loud);
      case 'electric': return tones([[1, 1, 1], [1.004, 0.4, 0.9], [2, 0.16, 0.6], [7.01, 0.05, 0.12]]);
      case 'bells': return tones([[1, 1, 1], [3.99, 0.16, 0.35], [10.1, 0.03, 0.08]]);
      case 'bass': return tones([[1, 1, 1], [2, 0.42, 0.55], [3, 0.14, 0.3], [4.02, 0.05, 0.12]]);
      case 'string': return tones([[1, 0.8, 1], [2, 0.46, 0.62], [3, 0.26, 0.4], [4.01, 0.14, 0.26], [5.02, 0.07, 0.16], [6.03, 0.04, 0.1]]);
      case 'kick': return this.note(to, 118, at, 0.26, loud, 'sine', 44);
      case 'snare':
        this.puff(to, at, 0.16, loud, 1700, 'bandpass');
        return this.note(to, 190, at, 0.09, loud * 0.5, 'triangle', 150);
      case 'brush': return this.puff(to, at, length, loud, 2700, 'bandpass');
      case 'hat': return this.puff(to, at, 0.045, loud, 7000, 'highpass');
    }
  }

  /** A pin goes into the cork. */
  pin() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.puff(this.near, at, 0.05, 0.12, 1100);
    this.note(this.near, 210, at, 0.07, 0.08, 'sine', 120);
  }

  /** One key of a soft piano. */
  private pianoKey(to: AudioNode, key: number, at: number, length: number, loud: number) {
    const base = hertz(key);
    for (const [k, share, fades] of [[1, 1, 1], [2.001, 0.34, 0.6], [3.003, 0.13, 0.4], [4.01, 0.05, 0.25]] as const) this.note(to, base * k, at, Math.max(0.3, length * fades), loud * share);
    this.puff(to, at, 0.03, loud * 0.12, 900);
  }

  /** What is heard while a drink is made, and at the table. `seconds` is how long it lasts. */
  drink(what: Heard, seconds: number) {
    if (!this.on || !this.audio) return;
    const audio = this.audio;
    const at = audio.currentTime + 0.02;
    const random = Math.random;
    /** A steady rush of air or water that swells and dies away. */
    const rush = (from: number, long: number, loud: number, low: number, high: number, type: BiquadFilterType, Q = 0.7) => {
      const noise = new AudioBufferSourceNode(audio, { buffer: this.hiss, loop: true });
      const filter = new BiquadFilterNode(audio, { type, frequency: low, Q });
      filter.frequency.setValueAtTime(low, from);
      filter.frequency.linearRampToValueAtTime(high, from + long);
      const volume = new GainNode(audio, { gain: 0 });
      volume.gain.setValueAtTime(0, from);
      volume.gain.linearRampToValueAtTime(loud, from + Math.min(0.25, long / 4));
      volume.gain.setValueAtTime(loud, from + long * 0.82);
      volume.gain.linearRampToValueAtTime(0, from + long);
      noise.connect(filter).connect(volume).connect(this.near);
      noise.start(from, random());
      noise.stop(from + long + 0.05);
    };
    const china = (t: number, loud: number, pitch = 1) => {
      for (const [k, share, long] of [[1, 1, 0.5], [2.71, 0.45, 0.25], [4.3, 0.2, 0.12]] as const) this.note(this.near, 1720 * pitch * k, t, long, loud * share);
    };
    switch (what) {
      case 'grind': {
        const motor = new OscillatorNode(audio, { type: 'sawtooth', frequency: 60 });
        motor.frequency.setValueAtTime(48, at);
        motor.frequency.linearRampToValueAtTime(112, at + 0.35);
        motor.frequency.setValueAtTime(112, at + seconds - 0.25);
        motor.frequency.linearRampToValueAtTime(52, at + seconds);
        const volume = new GainNode(audio, { gain: 0 });
        volume.gain.setValueAtTime(0, at);
        volume.gain.linearRampToValueAtTime(0.03, at + 0.2);
        volume.gain.setValueAtTime(0.03, at + seconds - 0.25);
        volume.gain.linearRampToValueAtTime(0, at + seconds);
        motor.connect(new BiquadFilterNode(audio, { type: 'lowpass', frequency: 520 })).connect(volume).connect(this.near);
        motor.start(at);
        motor.stop(at + seconds + 0.05);
        rush(at + 0.1, seconds - 0.15, 0.03, 1300, 1700, 'bandpass', 1.4);
        // Beans crack
        for (let t = 0.2; t < seconds - 0.2; t += 0.025 + random() * 0.05) this.puff(this.near, at + t, 0.02, 0.012 + random() * 0.035, 900 + random() * 1500, 'bandpass');
        return;
      }
      case 'press':
        this.note(this.near, 150, at + 0.05, 0.12, 0.09, 'sine', 95);
        this.puff(this.near, at + 0.05, 0.22, 0.05, 700);
        return this.puff(this.near, at + 0.42, 0.16, 0.03, 1800, 'bandpass');
      case 'lock':
        for (const [t, f] of [[0, 330], [0.36, 240]] as const) {
          this.note(this.near, f, at + t, 0.09, 0.06, 'triangle', f * 0.7);
          this.puff(this.near, at + t, 0.04, 0.07, 2200, 'bandpass');
        }
        return;
      case 'pour':
        // The pump hums, and thin coffee falls into the cup
        for (const f of [50, 100, 151]) this.note(this.near, f, at, seconds, 0.02, 'triangle');
        rush(at + 0.2, seconds - 0.2, 0.012, 1500, 2300, 'bandpass', 1.6);
        for (let t = 0.1; t < seconds; t += 0.05 + random() * 0.06) this.note(this.near, 520 + 380 * (t / seconds) + random() * 200, at + t, 0.045, 0.007, 'sine', 400 + 300 * (t / seconds));
        return;
      case 'steam':
        rush(at, seconds, 0.05, 5200, 3000, 'bandpass', 0.8);
        rush(at + 0.35, seconds - 0.5, 0.05, 380, 620, 'bandpass', 2.2);
        return this.puff(this.near, at, 0.12, 0.07, 6000, 'highpass');
      case 'milk':
      case 'water':
        rush(at, seconds, what === 'milk' ? 0.016 : 0.022, what === 'milk' ? 620 : 850, what === 'milk' ? 1000 : 1750, 'bandpass', 1.8);
        for (let t = 0; t < seconds; t += 0.035 + random() * 0.05) {
          const f = (what === 'milk' ? 330 : 480) * (1 + 0.9 * (t / seconds)) + random() * 170;
          this.note(this.near, f, at + t, 0.055, 0.008 + random() * 0.007, 'sine', f * 1.3);
        }
        return;
      case 'ice':
        for (let i = 0; i < 6; i++) {
          const t = at + 0.26 + i * 0.24;
          for (const k of [1, 1.48, 2.63]) this.note(this.near, (2300 + random() * 700) * k, t + random() * 0.01, 0.12, 0.026 / k);
          this.puff(this.near, t, 0.03, 0.05, 3000, 'bandpass');
        }
        return;
      case 'leaves':
        for (let i = 0; i < 26; i++) this.puff(this.near, at + (i / 26) * seconds + random() * 0.02, 0.018, 0.012 + random() * 0.014, 4200, 'bandpass');
        return;
      case 'clink': return china(at, 0.03);
      case 'sip':
        rush(at + 1.05, 0.62, 0.02, 1500, 2700, 'bandpass', 3);
        this.note(this.near, 210, at + 1.86, 0.1, 0.018, 'sine', 130);
        return china(at + 2.95, 0.02, 0.9);
      case 'stir':
        for (let t = 0.7; t < seconds - 0.8; t += 0.21 + random() * 0.03) china(at + t, 0.008 + random() * 0.006, 1.3 + random() * 0.2);
        return china(at + seconds - 0.15, 0.016, 1.1);
    }
  }
  /** The chair over the floor, and someone who sits down in it. */
  furniture(what: 'pull' | 'push' | 'sit') {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    if (what === 'sit') {
      this.puff(this.near, at, 0.35, 0.07, 420);
      return this.note(this.near, 92, at + 0.05, 0.14, 0.035, 'triangle', 74);
    }
    for (let i = 0; i < 15; i++) {
      this.puff(this.near, at + i * 0.045 + Math.random() * 0.015, 0.06, 0.024 * Math.sin(((i + 1) / 16) * Math.PI) + 0.004, 330 + Math.random() * 260, 'bandpass');
      if (i % 3 === 0) this.note(this.near, 150 + Math.random() * 30, at + i * 0.045, 0.06, 0.009, 'sawtooth', 135);
    }
  }
  /** A finger on wet glass. */
  squeak() {
    if (!this.on || !this.audio) return;
    const base = 900 + Math.random() * 500;
    this.note(this.near, base, this.audio.currentTime, 0.07, 0.004, 'sine', base * (0.85 + Math.random() * 0.4));
  }
  /** Paper is picked up or put down. */
  rustle() {
    if (!this.on || !this.audio) return;
    for (let i = 0; i < 7; i++) this.puff(this.near, this.audio.currentTime + i * 0.05 + Math.random() * 0.04, 0.07, 0.012 + Math.random() * 0.02, 2600 + Math.random() * 2600, 'bandpass');
  }
  /** The cup trembles on its saucer while a train goes by. */
  tremble() {
    if (!this.on || !this.audio) return;
    for (let i = 0; i < 10; i++) this.note(this.near, 2100 + Math.random() * 500, this.audio.currentTime + i * 0.085 + Math.random() * 0.02, 0.05, 0.0035);
  }

  /** The bell on its counter. */
  counterBell() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    for (const [k, loud, length] of [[1, 0.05, 1.9], [2.76, 0.022, 1.1], [5.4, 0.01, 0.5]] as const) this.note(this.near, 1480 * k, at, length, loud);
  }

  /** A receipt comes out of the till, line by line. */
  receipt(seconds: number) {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    for (let i = 0; i < seconds * 11; i++) this.puff(this.near, at + i / 11, 0.05, 0.03, 2600, 'bandpass');
  }

  /** The printing press gets up to speed, runs and slows down again. */
  press(seconds: number) {
    if (!this.on || !this.audio) return;
    this.rumble(seconds, 0.05);
    const at = this.audio.currentTime;
    for (let t = 0, i = 0; t < seconds; i++) {
      const pace = Math.min(1, t / 1.6, (seconds - t) / 1.2);
      this.puff(this.near, at + t, 0.045, 0.02 + 0.05 * pace, i % 2 ? 900 : 1500, 'bandpass');
      if (i % 4 === 0) this.note(this.near, 74, at + t, 0.09, 0.05 * pace, 'triangle', 52);
      t += 0.24 - 0.14 * Math.max(0, pace);
    }
  }

  /** One small bell for each stroke of the pen. */
  twinkle(i: number) {
    if (!this.on || !this.audio) return;
    const scale = [84, 88, 91, 93, 96, 100, 103];
    this.note(this.near, hertz(scale[(i * 3 + (i >> 2)) % scale.length]!), this.audio.currentTime + Math.random() * 0.03, 0.7, 0.014);
  }

  /** A song from its beginning, for a wish. */
  serenade() {
    this.waiting = false;
    if (this.on) this.jingle(CAROLS[2]);
    this.level();
  }

  /** "Happy Birthday" once on the bells, all year round. The answer stops it. */
  birthday() {
    if (!this.on || !this.audio) return () => {};
    const to = new GainNode(this.audio, { gain: 1.5 });
    to.connect(this.near);
    const from = this.audio.currentTime + 0.1;
    for (const beat of HAPPY_BIRTHDAY.beats) for (const [key, length, loud] of beat.notes) this.note(to, hertz(key), from + beat.at * HAPPY_BIRTHDAY.eighth, length, loud);
    return () => to.disconnect();
  }

  /** Quiet for the countdown and the clock. */
  hush(waiting: boolean) {
    if (waiting) this.quieten();
    this.waiting = waiting;
    this.level();
  }

  /** The right song from the right place, when the words light up in the sky. */
  chorus(newYear = false) {
    this.waiting = false;
    const song = newYear ? AULD_LANG_SYNE : CAROLS[0]!;
    if (this.on) this.jingle(song, song.chorus);
    this.level();
  }

  /** One shake of the sleigh bells. */
  bell(loud: number) {
    if (!this.on || !this.audio || loud < 0.02) return;
    const at = this.audio.currentTime + Math.random() * 0.03;
    for (const pitch of [2637, 3136, 3951, 5274]) this.note(this.near, pitch * (0.99 + Math.random() * 0.02), at + Math.random() * 0.02, 0.16 + Math.random() * 0.1, 0.007 * loud);
    this.puff(this.near, at, 0.05, 0.014 * loud, 7000, 'highpass');
  }

  hoHoHo() {
    if (!this.on || !this.audio) return;
    const start = this.audio.currentTime + 0.05;
    for (const [i, pitch] of [196, 175, 156].entries()) for (const [k, loud] of [[1, 0.1], [2, 0.05], [3, 0.03], [4.1, 0.012]] as const) this.note(this.near, pitch * k, start + i * 0.42, 0.34, loud, 'triangle', pitch * k * 0.8);
  }

  /** The clock tower, once. */
  strike() {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    for (const [k, loud, length] of [[0.5, 0.05, 5], [1, 0.09, 4.2], [1.19, 0.05, 3], [1.5, 0.035, 2.4], [2, 0.04, 2], [2.52, 0.02, 1.2], [4.1, 0.012, 0.6]] as const) this.note(this.near, 233 * k, at, length, loud);
  }

  whistle() {
    if (!this.on || !this.audio) return;
    const pitch = 700 + Math.random() * 500;
    this.note(this.near, pitch, this.audio.currentTime, 1.1, 0.008, 'sine', pitch * 2.1);
  }

  boom(large: boolean) {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    this.puff(this.near, at, large ? 1.5 : 0.9, large ? 0.42 : 0.26, large ? 260 : 380);
    this.note(this.near, 85, at, 0.6, large ? 0.2 : 0.12, 'sine', 34);
    // Then it crackles
    for (let i = 0; i < 14; i++) this.puff(this.near, at + 0.45 + Math.random() * 1.1, 0.03, 0.018, 4200, 'highpass');
  }

  /** The Sentinel's guns, what they hit, and its flares. */
  gun(what: 'gun' | 'splash' | 'hit' | 'flare' | 'burst', loud: number) {
    if (!this.on || !this.audio) return;
    const at = this.audio.currentTime;
    if (what === 'gun') {
      this.puff(this.near, at, 1.3, 0.5 * loud, 420);
      this.puff(this.near, at, 0.12, 0.3 * loud, 2400);
      this.note(this.near, 74, at, 0.7, 0.26 * loud, 'sine', 30);
    } else if (what === 'splash') {
      this.puff(this.near, at, 1.4, 0.16 * loud, 1500);
      this.puff(this.near, at + 0.7, 1.2, 0.08 * loud, 2600);
    } else if (what === 'hit') {
      this.puff(this.near, at, 0.9, 0.34 * loud, 620);
      this.note(this.near, 120, at, 0.5, 0.14 * loud, 'triangle', 40);
    } else if (what === 'flare') this.puff(this.near, at, 1.1, 0.12 * loud, 1900, 'bandpass');
    else {
      this.puff(this.near, at, 0.7, 0.2 * loud, 700);
      for (let i = 0; i < 9; i++) this.puff(this.near, at + 0.25 + Math.random() * 1.2, 0.03, 0.02 * loud, 4600, 'highpass');
    }
  }

  /** On the basketball court: what the ball hits, and the people who watch. `loud` goes from 0 to 1. */
  court(what: 'throw' | 'floor' | 'ring' | 'glass' | 'net' | 'cheer' | 'horn', loud: number) {
    if (!this.on || !this.audio || loud < 0.03) return;
    const at = this.audio.currentTime;
    if (what === 'throw') this.puff(this.near, at, 0.16, 0.05 * loud, 900, 'bandpass');
    else if (what === 'floor') {
      this.note(this.near, 152, at, 0.12, 0.3 * loud, 'sine', 76);
      this.puff(this.near, at, 0.05, 0.26 * loud, 560);
    } else if (what === 'ring') {
      for (const [k, part] of [[1, 0.09], [2.76, 0.05], [5.4, 0.025]] as const) this.note(this.near, 412 * k, at, 0.42 / k ** 0.4, part * loud, 'triangle');
      this.puff(this.near, at, 0.04, 0.2 * loud, 1500);
    } else if (what === 'glass') {
      this.note(this.near, 118, at, 0.2, 0.24 * loud, 'triangle', 84);
      this.puff(this.near, at, 0.07, 0.2 * loud, 900);
    } else if (what === 'net') {
      this.puff(this.near, at, 0.2, 0.17 * loud, 3300, 'bandpass');
      this.puff(this.near, at + 0.07, 0.17, 0.1 * loud, 5200, 'highpass');
    } else if (what === 'horn') for (const k of [1, 1.26, 1.5]) this.note(this.near, 233 * k, at, 0.85, 0.045 * loud, 'sawtooth');
    else for (let i = 0; i < 46; i++) {
      // Clapping hands, and a few voices
      this.puff(this.near, at + 0.06 + Math.random() * 1.5 * (0.5 + 0.5 * Math.random()), 0.03, 0.055 * loud, 1300 + Math.random() * 900, 'bandpass');
      if (i % 9 === 0) this.note(this.near, 330 + Math.random() * 160, at + Math.random() * 0.2, 0.5, 0.012 * loud, 'triangle', 520 + Math.random() * 140);
    }
  }

  /** "Silent Night" on a music box. It was written in 1818 and belongs to everyone. */
  carol(on: boolean, ended?: () => void) {
    clearTimeout(this.timers.carol);
    this.box?.gain.setTargetAtTime(0, this.audio!.currentTime, 0.15);
    this.box = null;
    this.singing = on;
    this.sung = on ? ended : undefined;
    this.level();
    if (!on) {
      if (!this.on && !this.playing) setTimeout(() => !this.on && !this.playing && !this.singing && void this.audio?.suspend(), 900);
      return;
    }
    this.ready();
    const audio = this.audio!;
    const box = (this.box = new GainNode(audio, { gain: 0.9 }));
    box.connect(audio.destination);
    const hz = (key: number) => 440 * 2 ** ((key - 69) / 12);
    const EIGHTH = 0.31;
    // Key and length, in eighths of a bar of six
    const tune = [[67, 3], [69, 1], [67, 2], [64, 6], [67, 3], [69, 1], [67, 2], [64, 6], [74, 4], [74, 2], [71, 6], [72, 4], [72, 2], [67, 6],
      [69, 4], [69, 2], [72, 3], [71, 1], [69, 2], [67, 3], [69, 1], [67, 2], [64, 6], [69, 4], [69, 2], [72, 3], [71, 1], [69, 2], [67, 3], [69, 1], [67, 2], [64, 6],
      [74, 4], [74, 2], [77, 3], [74, 1], [71, 2], [72, 6], [76, 6], [72, 3], [67, 1], [64, 2], [67, 3], [65, 1], [62, 2], [60, 6]] as const;
    const C = [48, 55, 60, 64];
    const [G, F] = [[43, 55, 59, 65], [41, 53, 57, 60]];
    const bars = [C, C, C, C, G, G, C, C, F, F, C, C, F, F, C, C, G, G, C, C, C, G, C];
    let at = audio.currentTime + 0.15;
    const from = at;
    for (const [key, length] of tune) {
      this.note(box, hz(key + 12), at, 1.9, 0.085);
      this.note(box, hz(key + 24), at, 0.7, 0.022);
      at += length * EIGHTH;
    }
    bars.forEach((chord, bar) => [0, 1, 2, 3, 2, 1].forEach((n, i) => this.note(box, hz(chord[n]! + 12), from + (bar * 6 + i) * EIGHTH, 1.3, i ? 0.02 : 0.034)));
    this.timers.carol = setTimeout(() => {
      this.carol(false);
      ended?.();
    }, (at - from + 1.6) * 1000);
  }
  singing = false;
  private sung?: () => void;
  private box: GainNode | null = null;

  bubble(on: boolean) {
    this.boil?.stop();
    this.boil = null;
    if (!on || !this.on || !this.audio) return;
    const steam = new AudioBufferSourceNode(this.audio, { buffer: this.hiss, loop: true });
    const volume = new GainNode(this.audio, { gain: 0 });
    volume.gain.linearRampToValueAtTime(0.02, this.audio.currentTime + 3);
    steam.connect(new BiquadFilterNode(this.audio, { type: 'bandpass', frequency: 1300, Q: 0.7 })).connect(volume).connect(this.near);
    steam.start();
    this.boil = { stop: () => steam.stop() };
  }

  /** A slow tune of its own, so the radio never needs anyone's recording. */
  play(on: boolean) {
    this.playing = on;
    if (on) this.ready();
    clearInterval(this.timers.radio);
    this.level();
    if (!on) {
      if (!this.on) setTimeout(() => !this.on && !this.playing && !this.singing && void this.audio?.suspend(), 900);
      return;
    }
    this.nextBeat = this.audio!.currentTime + 0.1;
    const tick = () => {
      // After a pause, carry on from now instead of rushing through what was missed
      if (this.nextBeat < this.audio!.currentTime) this.nextBeat = this.audio!.currentTime + 0.05;
      while (this.nextBeat < this.audio!.currentTime + 0.5) this.bar();
    };
    tick();
    this.timers.radio = setInterval(tick, 180);
  }

  private bar() {
    const chords = [[50, 57, 61, 66], [47, 54, 57, 62], [43, 55, 59, 66], [45, 55, 59, 64]];
    const tune = [74, 76, 78, 81, 83, 81, 78, 76];
    const hz = (key: number) => 440 * 2 ** ((key - 69) / 12);
    const { beat, nextBeat: at } = this;
    const chord = chords[Math.floor(beat / 8) % 4]!;
    const spot = beat % 8;
    if (spot === 0 || spot === 5) this.note(this.radio, hz(chord[0]!), at, 1.1, 0.2, 'triangle');
    if (spot === 0 || spot === 3) for (const key of chord.slice(1)) this.note(this.radio, hz(key), at + Math.random() * 0.012, 1.6, 0.075, 'triangle');
    if (spot % 4 === 2) this.puff(this.radio, at, 0.13, 0.06, 1900, 'highpass');
    if (spot % 2 === 0 ? Math.random() < 0.55 : Math.random() < 0.25) this.note(this.radio, hz(tune[Math.floor(Math.random() * tune.length)]!), at, 0.9, 0.1, 'sine');
    this.beat++;
    this.nextBeat += spot % 2 ? 0.36 : 0.44;
  }
}
