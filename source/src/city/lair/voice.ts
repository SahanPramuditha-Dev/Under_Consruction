import { quietAir } from '../quiet';
import { Machines } from '../blackbird/machines';

/** The sounds of the lair, made on the spot like every other sound in the city. */
export class Voice {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  private noise: AudioBuffer;
  /** The hidden lift, and the rack in front of it. */
  readonly machines: Machines;
  private siren: { gain: GainNode; stop(): void } | null = null;

  constructor() {
    const a = this.audio;
    this.out.connect(new DynamicsCompressorNode(a)).connect(a.destination);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    this.machines = new Machines(a, this.noise, this.out);
    quietAir(a, this.noise, 0.022, this.out);
  }

  level(loud: number, seconds = 1.2) {
    void this.audio.resume();
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, seconds / 3);
  }

  private tone(pitch: number, to: number, late: number, long: number, loud: number, type: OscillatorType = 'triangle') {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const o = new OscillatorNode(a, { type, frequency: pitch });
    o.frequency.setValueAtTime(pitch, t);
    o.frequency.exponentialRampToValueAtTime(to, t + long);
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + Math.min(0.012, long / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + long + 0.03);
  }

  private puff(late: number, long: number, loud: number, frequency: number, type: BiquadFilterType = 'bandpass') {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const n = new AudioBufferSourceNode(a, { buffer: this.noise });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(loud, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    n.connect(new BiquadFilterNode(a, { type, frequency })).connect(g).connect(this.out);
    n.start(t, Math.random());
    n.stop(t + long);
  }

  /** A row of lamps comes on. */
  clunk() {
    this.puff(0, 0.09, 0.5, 900);
    this.tone(105, 58, 0, 0.22, 0.32, 'sine');
    this.tone(1900, 1850, 0.03, 0.24, 0.012, 'square');
  }
  land() {
    this.puff(0, 0.16, 0.6, 260, 'lowpass');
    this.tone(80, 45, 0, 0.25, 0.4, 'sine');
  }
  key() {
    this.puff(0, 0.03, 0.12, 2600);
  }
  beep(good = true) {
    this.tone(good ? 740 : 190, good ? 990 : 140, 0, 0.12, 0.09);
  }
  paper() {
    for (let i = 0; i < 5; i++) this.puff(i * 0.13 + Math.random() * 0.05, 0.14, 0.09, 3200 + i * 300);
  }
  spark() {
    for (let i = 0; i < 26; i++) this.puff(Math.random() * 1.5, 0.03, 0.22, 3000 + Math.random() * 3000, 'highpass');
    [523, 659, 784].forEach((p, i) => this.tone(p, p * 1.01, 1.3 + i * 0.12, 0.2, 0.05));
    [659, 523, 392].forEach((p, i) => this.tone(p, p * 0.97, 6.3 + i * 0.16, 0.25, 0.04));
  }
  press() {
    this.puff(0, 0.06, 0.5, 700);
    this.tone(140, 70, 0, 0.2, 0.4, 'sine');
  }
  alarm(on: boolean) {
    const a = this.audio;
    if (!on) {
      this.siren?.gain.gain.setTargetAtTime(0, a.currentTime, 0.15);
      const old = this.siren;
      this.siren = null;
      return void setTimeout(() => old?.stop(), 700);
    }
    if (this.siren) return;
    const gain = new GainNode(a, { gain: 0 });
    gain.gain.linearRampToValueAtTime(0.05, a.currentTime + 0.3);
    const o = new OscillatorNode(a, { type: 'sawtooth', frequency: 420 });
    const sweep = new OscillatorNode(a, { type: 'triangle', frequency: 0.8 });
    sweep.connect(new GainNode(a, { gain: 130 })).connect(o.frequency);
    o.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 1300 })).connect(gain).connect(this.out);
    o.start();
    sweep.start();
    this.siren = { gain, stop: () => (o.stop(), sweep.stop()) };
  }

  close() {
    this.alarm(false);
    this.level(0, 0.6);
    setTimeout(() => void this.audio.close(), 1300);
  }
}
