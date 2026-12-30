import { quietAir } from '../quiet';

/**
 * The sounds of the spy mission and of the satellite: machines, beeps, an alarm, and a beat of its own that gets
 * more urgent. Everything is made on the spot, like every other sound in the city.
 */
const BEAT = 60 / 112;
/** The bass line, in half steps above a low E. A gap is a rest. */
const BASS = [0, null, 0, 7, null, 0, null, 3, 0, null, 0, 8, null, 7, null, 2] as const;
const LOW = 41.2;

export class Voice {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  private band = new GainNode(this.audio, { gain: 0 });
  private room = new GainNode(this.audio, { gain: 0 });
  private rush = new GainNode(this.audio, { gain: 0 });
  private rushTone: BiquadFilterNode;
  private noise: AudioBuffer;
  private siren: { gain: GainNode; stop(): void } | null = null;
  private timer: ReturnType<typeof setInterval> | undefined;
  private next = 0;
  private step = 0;
  /** From 0, no music, to 1, everything plays. */
  private heat = 0;

  constructor() {
    const a = this.audio;
    const press = new DynamicsCompressorNode(a);
    this.out.connect(press).connect(a.destination);
    this.band.connect(this.out);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    // Computers and air
    this.room.connect(this.out);
    quietAir(a, this.noise, 0.05, this.room);
    this.rushTone = new BiquadFilterNode(a, { type: 'bandpass', frequency: 300, Q: 0.5 });
    const air = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    air.connect(this.rushTone).connect(this.rush).connect(this.out);
    air.start();
    document.addEventListener('visibilitychange', this.seen);
  }

  private seen = () => void (document.hidden ? this.audio.suspend() : this.audio.resume());

  level(loud: number, seconds = 1) {
    void this.audio.resume();
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, seconds / 3);
  }
  machines(loud: number) {
    this.room.gain.setTargetAtTime(loud, this.audio.currentTime, 0.6);
  }
  /** Wind and speed, from 0 to 1. */
  wind(speed: number) {
    const t = this.audio.currentTime;
    this.rush.gain.setTargetAtTime(speed * 0.24, t, 0.12);
    this.rushTone.frequency.setTargetAtTime(220 + speed * 900, t, 0.15);
  }

  private tone(pitch: number, to: number, late: number, long: number, loud: number, type: OscillatorType = 'triangle', into: AudioNode = this.out, at = this.audio.currentTime + 0.01) {
    const a = this.audio;
    const t = at + late;
    const o = new OscillatorNode(a, { type, frequency: pitch });
    o.frequency.setValueAtTime(pitch, t);
    o.frequency.exponentialRampToValueAtTime(to, t + long);
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + Math.min(0.012, long / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    o.connect(g).connect(into);
    o.start(t);
    o.stop(t + long + 0.03);
  }
  private puff(late: number, long: number, loud: number, frequency: number, type: BiquadFilterType = 'bandpass', into: AudioNode = this.out, at = this.audio.currentTime + 0.01) {
    const a = this.audio;
    const t = at + late;
    const n = new AudioBufferSourceNode(a, { buffer: this.noise });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(loud, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    n.connect(new BiquadFilterNode(a, { type, frequency })).connect(g).connect(into);
    n.start(t, Math.random());
    n.stop(t + long);
  }

  /** The beat. More of it joins in as `heat` goes up, and at 0 it fades away. */
  beat(heat: number) {
    this.heat = heat;
    this.band.gain.setTargetAtTime(heat ? 0.35 + heat * 0.65 : 0, this.audio.currentTime, heat ? 0.4 : 0.9);
    if (heat && !this.timer) {
      this.next = this.audio.currentTime + 0.05;
      this.step = 0;
      this.timer = setInterval(() => this.write(), 60);
    } else if (!heat && this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }
  private write() {
    const { band, heat } = this;
    // After a pause it carries on from now, instead of catching up all at once
    if (this.next < this.audio.currentTime - 0.3) this.next = this.audio.currentTime + 0.05;
    while (this.next < this.audio.currentTime + 0.2) {
      const [i, t] = [this.step % 16, this.next];
      const note = BASS[i];
      if (note !== null && note !== undefined) {
        const f = LOW * 2 ** (note / 12);
        this.tone(f, f, 0, 0.24, 0.2, 'triangle', band, t);
        this.tone(f * 2, f * 2, 0, 0.14, 0.035 + heat * 0.03, 'square', band, t);
      }
      if (heat > 0.3 && i % 4 === 0) this.tone(120, 44, 0, 0.2, 0.42 * heat, 'sine', band, t);
      if (heat > 0.45 && i % 8 === 4) this.puff(0, 0.13, 0.17 * heat, 1900, 'bandpass', band, t);
      if (heat > 0.2) this.puff(0, i % 2 ? 0.03 : 0.05, (i % 2 ? 0.03 : 0.055) * heat, 7000, 'highpass', band, t);
      if (heat > 0.7 && [0, 3, 6, 10, 12].includes(i)) {
        const f = LOW * 8 * 2 ** ([0, 3, 7, 8, 7][[0, 3, 6, 10, 12].indexOf(i)]! / 12);
        this.tone(f, f, 0, 0.3, 0.03, 'sawtooth', band, t);
      }
      this.next += BEAT / 4;
      this.step++;
    }
  }

  key() {
    this.puff(0, 0.025, 0.07, 2900);
  }
  beep(good = true) {
    this.tone(good ? 880 : 200, good ? 1180 : 150, 0, good ? 0.11 : 0.26, 0.08, good ? 'triangle' : 'square');
  }
  tick(urgent = false) {
    this.tone(urgent ? 1500 : 1000, urgent ? 1500 : 1000, 0, 0.05, 0.05, 'square');
  }
  /** Brackets snap on: three quick ones, then a long one. */
  lock() {
    [0, 0.09, 0.18].forEach((t) => this.tone(1320, 1320, t, 0.05, 0.07, 'square'));
    this.tone(1760, 1760, 0.29, 0.28, 0.07, 'square');
    this.puff(0, 0.06, 0.3, 700);
  }
  scan(seconds: number) {
    this.tone(320, 1300, 0, seconds, 0.03, 'sawtooth');
    for (let i = 0; i < seconds * 9; i++) this.tone(1900 + (i % 5) * 170, 1900, i / 9, 0.03, 0.018, 'square');
  }
  shutter() {
    this.puff(0, 0.03, 0.5, 3200);
    this.puff(0.07, 0.05, 0.4, 1800);
  }
  thud() {
    this.puff(0, 0.2, 0.5, 220, 'lowpass');
    this.tone(90, 38, 0, 0.5, 0.45, 'sine');
  }
  good() {
    [523, 659, 784, 1047].forEach((p, i) => this.tone(p, p, i * 0.09, 0.4, 0.06));
  }
  thruster() {
    this.puff(0, 0.22, 0.16, 900, 'lowpass');
  }
  /** The solar panels fold out. */
  motor(seconds: number) {
    this.tone(110, 190, 0, seconds, 0.05, 'sawtooth');
    for (let i = 0; i < seconds * 6; i++) this.puff(i / 6, 0.05, 0.08, 1400);
  }
  sonar(late = 0) {
    this.tone(1150, 1120, late, 1.6, 0.09, 'sine');
    this.tone(1150, 1120, late + 0.55, 1.2, 0.03, 'sine');
  }
  static(seconds: number) {
    this.puff(0, seconds, 0.12, 2400, 'bandpass');
  }
  alarm(on: boolean) {
    const a = this.audio;
    if (!on) {
      const old = this.siren;
      old?.gain.gain.setTargetAtTime(0, a.currentTime, 0.2);
      this.siren = null;
      return void setTimeout(() => old?.stop(), 900);
    }
    if (this.siren) return;
    const gain = new GainNode(a, { gain: 0 });
    gain.gain.linearRampToValueAtTime(0.028, a.currentTime + 0.4);
    const o = new OscillatorNode(a, { type: 'sawtooth', frequency: 330 });
    const sweep = new OscillatorNode(a, { type: 'square', frequency: 0.75 });
    sweep.connect(new GainNode(a, { gain: 55 })).connect(o.frequency);
    o.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 1000 })).connect(gain).connect(this.out);
    o.start();
    sweep.start();
    this.siren = { gain, stop: () => (o.stop(), sweep.stop()) };
  }

  close() {
    this.beat(0);
    this.alarm(false);
    this.level(0, 0.6);
    document.removeEventListener('visibilitychange', this.seen);
    setTimeout(() => void this.audio.close(), 1500);
  }
}
