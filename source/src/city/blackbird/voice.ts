import { quietAir } from '../quiet';
import { Machines } from './machines';

/** Every line of the radio, spoken once and kept as a small file. Its name is the line itself. The voices are made by a computer (Kokoro, Apache 2.0). */
const LINES = import.meta.glob<string>('./radio/*.mp3', { eager: true, query: '?url', import: 'default' });
const fileOf = (text: string) => LINES[`./radio/${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.mp3`];
async function bytes(url: string) {
  if (!url.startsWith('data:')) return (await fetch(url)).arrayBuffer();
  return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0)).buffer;
}

/** The sounds of the hangar and of the flight, made on the spot like every other sound in the city. */
export class Voice {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  /** Everything outside the helmet, which gets dull when the visor is shut. */
  private world: BiquadFilterNode;
  /** The same, while somebody talks on the radio. */
  private behind = new GainNode(this.audio, { gain: 1 });
  private hall = new GainNode(this.audio, { gain: 0 });
  private roar = new GainNode(this.audio, { gain: 0 });
  private roarTone: BiquadFilterNode;
  private wind = new GainNode(this.audio, { gain: 0 });
  private air = new GainNode(this.audio, { gain: 0 });
  private noise: AudioBuffer;
  readonly machines: Machines;
  private spoken = new Map<string, Promise<AudioBuffer | null>>();
  /** Ends the line that is on the air now. */
  private cut: (() => void) | null = null;
  private closed = false;
  private breaths: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const a = this.audio;
    this.out.connect(new DynamicsCompressorNode(a)).connect(a.destination);
    this.world = new BiquadFilterNode(a, { type: 'lowpass', frequency: 18000, Q: 0.4 });
    this.world.connect(this.behind).connect(this.out);
    this.air.connect(this.out);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.machines = new Machines(a, this.noise, this.world);
    this.hall.connect(this.world);
    quietAir(a, this.noise, 0.03, this.hall);
    const loop = (type: BiquadFilterType, frequency: number, Q: number, into: AudioNode) => {
      const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
      const f = new BiquadFilterNode(a, { type, frequency, Q });
      n.connect(f).connect(into);
      n.start(0, Math.random());
      return f;
    };
    this.roarTone = loop('lowpass', 160, 0.7, this.roar);
    this.roar.connect(this.world);
    loop('bandpass', 900, 0.4, this.wind);
    this.wind.connect(this.world);
    document.addEventListener('visibilitychange', this.seen);
  }
  private seen = () => void (document.hidden ? this.audio.suspend() : this.audio.resume());

  level(loud: number, seconds = 1) {
    void this.audio.resume();
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, seconds / 3);
  }
  room(loud: number) {
    this.hall.gain.setTargetAtTime(loud, this.audio.currentTime, 0.7);
  }
  /** Engines and air, both from 0 to 1. */
  fly(power: number, wind: number) {
    const t = this.audio.currentTime;
    this.roar.gain.setTargetAtTime(power * 0.55, t, 0.16);
    this.roarTone.frequency.setTargetAtTime(90 + power * 260, t, 0.2);
    this.wind.gain.setTargetAtTime(wind * 0.05, t, 0.2);
  }
  /** How much of the outside gets through: 1 is everything. */
  open(k: number, seconds = 0.5) {
    this.world.frequency.setTargetAtTime(180 * 100 ** k, this.audio.currentTime, seconds / 3);
  }

  private tone(pitch: number, to: number, late: number, long: number, loud: number, type: OscillatorType = 'triangle', into: AudioNode = this.world) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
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
  private puff(late: number, long: number, loud: number, frequency: number, type: BiquadFilterType = 'bandpass', into: AudioNode = this.world, rise = 0) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(rise ? 0.0001 : loud, t);
    if (rise) g.gain.exponentialRampToValueAtTime(loud, t + rise);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    n.connect(new BiquadFilterNode(a, { type, frequency })).connect(g).connect(into);
    n.start(t, Math.random());
    n.stop(t + long + 0.02);
  }

  /** A row of big lamps comes on, and the hall answers. */
  clunk() {
    this.puff(0, 0.12, 0.6, 700);
    this.tone(88, 46, 0, 0.4, 0.42, 'sine');
    this.tone(1700, 1660, 0.04, 0.4, 0.01, 'square');
    for (const [late, loud] of [[0.19, 0.2], [0.37, 0.1], [0.62, 0.05]] as const) this.puff(late, 0.2, loud, 420), this.tone(86, 50, late, 0.35, loud * 0.5, 'sine');
  }
  drip() {
    this.tone(1300, 720, 0, 0.09, 0.03, 'sine');
    this.tone(900, 1500, 0.07, 0.07, 0.016, 'sine');
  }
  tap() {
    this.puff(0, 0.04, 0.14, 2400);
    this.tone(640, 620, 0, 0.07, 0.04);
  }
  visor() {
    this.puff(0, 0.5, 0.1, 1500, 'bandpass', this.out, 0.35);
    this.puff(0.5, 0.05, 0.6, 1700, 'bandpass', this.out);
    this.tone(210, 120, 0.5, 0.12, 0.3, 'sine', this.out);
    this.puff(0.62, 0.9, 0.08, 5200, 'highpass', this.out);
  }
  /** The pilot's own breath, in and out, for as long as the visor is shut. */
  breathe(on: boolean, tell?: () => void) {
    clearTimeout(this.breaths);
    if (!on) return void this.air.gain.setTargetAtTime(0, this.audio.currentTime, 0.4);
    this.air.gain.setTargetAtTime(1, this.audio.currentTime, 0.2);
    const once = () => {
      if (document.hidden) return void (this.breaths = setTimeout(once, 2000));
      this.puff(0, 1.35, 0.055, 1250, 'bandpass', this.air, 0.9);
      this.puff(1.55, 1.7, 0.075, 620, 'bandpass', this.air, 0.35);
      if (tell) setTimeout(tell, 1550);
      this.breaths = setTimeout(once, 4100 + Math.random() * 500);
    };
    once();
  }
  /** Fetches the lines before somebody has to say them. */
  learn(lines: readonly string[]) {
    lines.forEach((line) => void this.line(line));
  }
  private line(text: string) {
    const known = this.spoken.get(text);
    if (known) return known;
    const url = fileOf(text);
    const line = url ? bytes(url).then((b) => this.audio.decodeAudioData(b)).catch(() => null) : Promise.resolve(null);
    this.spoken.set(text, line);
    return line;
  }
  /** Somebody on the radio: the channel opens, the line is spoken, and it closes again. While they talk the engines step back a little. */
  async radio(text: string) {
    const asked = performance.now();
    const line = await this.line(text);
    // A line that comes much too late would answer something else
    if (this.closed || !line || performance.now() - asked > 1500) return;
    this.cut?.();
    const a = this.audio;
    const t = a.currentTime + 0.02;
    const to = new GainNode(a, { gain: 1 });
    to.connect(this.out);
    const from = t + 0.13;
    const end = from + line.duration;
    const voice = new AudioBufferSourceNode(a, { buffer: line });
    voice.connect(new GainNode(a, { gain: 1.15 })).connect(to);
    voice.start(from);
    // The open channel hisses softly under the voice
    const hiss = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    const open = new GainNode(a, { gain: 0 });
    hiss.connect(new BiquadFilterNode(a, { type: 'bandpass', frequency: 1900, Q: 0.6 })).connect(open).connect(to);
    open.gain.setValueAtTime(0, t);
    open.gain.linearRampToValueAtTime(0.13, t + 0.012);
    open.gain.setTargetAtTime(0.018, t + 0.06, 0.02);
    open.gain.setValueAtTime(0.018, end + 0.05);
    open.gain.linearRampToValueAtTime(0.12, end + 0.07);
    open.gain.setValueAtTime(0.12, end + 0.15);
    open.gain.linearRampToValueAtTime(0, end + 0.2);
    hiss.start(t, Math.random());
    hiss.stop(end + 0.25);
    this.puff(0.01, 0.03, 0.12, 2600, 'bandpass', to);
    this.behind.gain.setTargetAtTime(0.5, t, 0.08);
    this.behind.gain.setTargetAtTime(1, end + 0.1, 0.25);
    this.cut = () => {
      to.gain.setTargetAtTime(0, a.currentTime, 0.03);
      this.behind.gain.cancelScheduledValues(a.currentTime);
      voice.stop(a.currentTime + 0.2);
      hiss.stop(a.currentTime + 0.2);
      this.cut = null;
    };
    const mine = this.cut;
    voice.onended = () => this.cut === mine && (this.cut = null);
  }
  /** Through the wall of sound. */
  boom() {
    this.puff(0, 2.6, 1.3, 130, 'lowpass', this.out);
    this.puff(0, 0.25, 0.7, 900, 'bandpass', this.out);
    this.tone(64, 24, 0, 1.4, 0.75, 'sine', this.out);
    this.puff(0.16, 1.9, 0.7, 180, 'lowpass', this.out);
    this.tone(52, 22, 0.16, 1.2, 0.4, 'sine', this.out);
  }

  /** The camera of the spy: a mirror, a curtain, and the film moves on. */
  shutter() {
    this.puff(0, 0.05, 0.5, 2600, 'bandpass', this.out);
    this.puff(0.09, 0.06, 0.4, 1700, 'bandpass', this.out);
    this.tone(240, 330, 0.2, 0.42, 0.035, 'sawtooth', this.out);
  }
  /** A stamp on paper. */
  arrive() {
    this.puff(0.1, 0.09, 0.5, 320, 'lowpass', this.out);
    this.tone(120, 70, 0.1, 0.14, 0.3, 'sine', this.out);
  }
  /** One beep of the warning receiver. */
  warn() {
    this.tone(1150, 1150, 0, 0.09, 0.07, 'square', this.out);
    this.tone(880, 880, 0.09, 0.07, 0.05, 'square', this.out);
  }
  /** Metal on metal, and then the fuel runs. */
  contact() {
    this.puff(0, 0.09, 0.6, 900);
    this.tone(170, 90, 0, 0.3, 0.35, 'sine');
    this.puff(0.25, 5.2, 0.12, 520, 'bandpass', this.world, 0.9);
  }

  close() {
    this.closed = true;
    this.breathe(false);
    this.level(0, 0.6);
    document.removeEventListener('visibilitychange', this.seen);
    setTimeout(() => void this.audio.close(), 1300);
  }
}
