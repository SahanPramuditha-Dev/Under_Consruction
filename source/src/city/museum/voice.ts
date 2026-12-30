import { quietAir } from '../quiet';

/** The sounds inside the Museum, made on the spot like every other sound in the city. */
export class Halls {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  private echo = new GainNode(this.audio, { gain: 0.5 });
  private noise: AudioBuffer;
  private lift: GainNode;
  private motor: { gain: GainNode; stop(): void } | null = null;

  constructor() {
    const a = this.audio;
    this.out.connect(a.createDynamicsCompressor()).connect(a.destination);
    // A large stone room answers a moment later
    const late = new DelayNode(a, { delayTime: 0.19, maxDelayTime: 1 });
    const again = new GainNode(a, { gain: 0.46 });
    late.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 1700 })).connect(again).connect(late);
    this.echo.connect(late);
    this.echo.connect(this.out);
    again.connect(this.out);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const air = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    air.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 190 })).connect(new GainNode(a, { gain: 0.05 })).connect(this.out);
    air.start();
    this.lift = new GainNode(a, { gain: 0 });
    this.lift.connect(this.out);
    quietAir(a, this.noise, 1, this.lift);
  }

  level(loud: number) {
    void this.audio.resume();
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, 0.4);
  }

  /** Air rushes past the lift while it moves. */
  riding(on: boolean) {
    this.lift.gain.setTargetAtTime(on ? 0.06 : 0, this.audio.currentTime, 0.35);
  }

  private hit(frequency: number, long: number, loud: number, type: BiquadFilterType = 'bandpass', q = 1) {
    const a = this.audio;
    const t = a.currentTime + 0.01;
    const s = new AudioBufferSourceNode(a, { buffer: this.noise });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(loud, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    s.connect(new BiquadFilterNode(a, { type, frequency, Q: q })).connect(g).connect(this.echo);
    s.start(t, Math.random());
    s.stop(t + long);
  }

  step() {
    this.hit(150 + Math.random() * 60, 0.09, 0.2, 'lowpass');
    this.hit(1500 + Math.random() * 500, 0.03, 0.025);
  }

  bell() {
    const a = this.audio;
    for (const [frequency, loud] of [[1046, 0.06], [2093, 0.02]] as const) {
      const o = new OscillatorNode(a, { frequency });
      const g = new GainNode(a, { gain: loud });
      g.gain.setTargetAtTime(0, a.currentTime + 0.02, 0.35);
      o.connect(g).connect(this.echo);
      o.start();
      o.stop(a.currentTime + 2);
    }
  }

  /** Old bones creak. */
  creak() {
    for (let i = 0; i < 11; i++) setTimeout(() => this.audio.state === 'running' && this.hit(240 + i * 22 + Math.random() * 90, 0.05, 0.22, 'bandpass', 7), i * 74 + Math.random() * 40);
  }

  /** The Wright engine had four cylinders and no silencer. */
  engine(on: boolean) {
    this.motor?.stop();
    this.motor = null;
    if (!on) return;
    const a = this.audio;
    const gain = new GainNode(a, { gain: 0 });
    gain.connect(this.echo);
    gain.gain.setTargetAtTime(0.13, a.currentTime, 0.5);
    const beat = new OscillatorNode(a, { type: 'sawtooth', frequency: 9 });
    beat.frequency.linearRampToValueAtTime(33, a.currentTime + 2.4);
    const chop = new GainNode(a, { gain: 0.35 });
    beat.connect(new GainNode(a, { gain: 0.5 })).connect(chop.gain);
    const body = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    body.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 430 })).connect(chop).connect(gain);
    beat.start();
    body.start();
    this.motor = {
      gain,
      stop() {
        gain.gain.cancelScheduledValues(a.currentTime);
        gain.gain.setTargetAtTime(0, a.currentTime, 0.4);
        beat.stop(a.currentTime + 2);
        body.stop(a.currentTime + 2);
      },
    };
  }

  private tone(frequency: number, at: number, long: number, loud: number, type: OscillatorType = 'sine') {
    const t = this.audio.currentTime + 0.01 + at;
    const o = new OscillatorNode(this.audio, { frequency, type });
    const g = new GainNode(this.audio, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + 0.008);
    g.gain.setValueAtTime(loud, t + long * 0.7);
    g.gain.linearRampToValueAtTime(0, t + long);
    o.connect(g).connect(this.echo);
    o.start(t);
    o.stop(t + long + 0.02);
  }

  private timer = 0;
  /** What an exhibit sounds like. The ones that keep going stop with `null`. */
  exhibit(id: string | null) {
    clearInterval(this.timer);
    if (!id || this.audio.state !== 'running') return;
    const again = (every: number, one: () => void) => {
      one();
      this.timer = window.setInterval(() => this.audio.state === 'running' && one(), every);
    };
    const click = (loud = 0.12) => this.hit(1900 + Math.random() * 500, 0.035, loud, 'bandpass', 3);
    if (id === 'telephone') again(3000, () => { for (let i = 0; i < 18; i++) this.tone(i % 2 ? 1180 : 1420, i * 0.05, 0.05, 0.035, 'triangle'); });
    else if (id === 'bulb') click(0.2);
    else if (id === 'sputnik') again(620, () => this.tone(1500, 0, 0.3, 0.035));
    else if (id === 'watt') again(1500, () => { this.hit(420, 0.5, 0.09, 'lowpass'); setTimeout(() => this.hit(1500, 0.35, 0.03, 'highpass'), 700); });
    else if (id === 'press') { this.creak(); setTimeout(() => this.hit(120, 0.25, 0.5, 'lowpass'), 1100); }
    else if (id === 'antikythera') again(420, () => click(0.05));
    else if (id === 'bisokotuwa' || id === 'hydro' || id === 'wave') again(900, () => this.hit(id === 'wave' ? 420 : 760, 1.3, 0.07, 'lowpass'));
    else if (id === 'asteroid') setTimeout(() => this.hit(90, 2.4, 0.7, 'lowpass'), 2600);
    else if (id === 'month') { this.tone(880, 0, 0.11, 0.05, 'square'); this.tone(880, 0.2, 0.11, 0.05, 'square'); }
    else if (id === 'creeper') again(1900, () => { for (let i = 0; i < 9; i++) setTimeout(() => click(0.06), i * 55); });
    else if (id === 'morris') again(260, () => this.tone(500 + Math.random() * 700, 0, 0.04, 0.012, 'square'));
    else if (id === 'stamp') this.hit(170, 0.12, 0.55, 'lowpass');
    else if (id === 'key') { click(0.16); this.hit(300, 0.06, 0.12, 'lowpass'); }
    else if (id === 'rocket') again(460, () => { this.hit(620, 0.3, 0.09, 'lowpass'); this.hit(2600, 0.16, 0.016, 'highpass'); });
    else if (id === 'windmill') again(1050, () => { this.hit(330, 0.9, 0.09, 'lowpass'); this.hit(210, 0.06, 0.13, 'bandpass', 8); });
    else if (id === 'loom') again(1111, () => { this.hit(260, 0.09, 0.3, 'lowpass'); setTimeout(() => { click(0.13); this.hit(900, 0.16, 0.05); }, 420); });
    else if (id === 'colossus') again(130, () => { this.hit(1500, 0.05, 0.035); if (Math.random() < 0.2) click(0.09); });
    else if (id === 'screens') { click(0.2); for (let i = 0; i < 9; i++) setTimeout(() => this.audio.state === 'running' && (click(0.1), this.hit(3600, 0.4, 0.018, 'highpass')), 300 + i * 450); }
    else if (id === 'moon') again(2700, () => { this.tone(2525, 0, 0.12, 0.018); setTimeout(() => this.hit(110, 0.2, 0.3, 'lowpass'), 2200); });
    else if (id === 'dig') again(720, () => this.hit(3400, 0.34, 0.03, 'bandpass', 0.6));
    else if (id === 'elasmosaurus' || id === 'triceratops') this.creak();
    else if (id === 'planets') [523, 659, 784, 988].forEach((f, i) => this.tone(f, i * 0.3, 1.1, 0.02));
    else if (id === 'victory' || id === 'oruwa' || id === 'wanderer') again(1600, () => this.hit(520, 1.9, 0.055, 'bandpass', 0.6));
    else if (id === 'mask') again(1013, () => { for (const [at, low] of [[0, 1], [250, 0], [500, 1], [625, 0], [750, 1]] as const) setTimeout(() => this.audio.state === 'running' && this.hit(low ? 130 : 420, 0.13, low ? 0.4 : 0.16, 'bandpass', 4), at); });
    else if (id === 'olabook') again(330, () => this.hit(4200, 0.13, 0.018, 'highpass'));
    else if (id === 'moonstone') [392, 494, 587, 740, 880].forEach((f, i) => this.tone(f, i * 1.8, 1.4, 0.02));
    else click(0.07);
  }

  close() {
    clearInterval(this.timer);
    this.level(0);
    setTimeout(() => void this.audio.close(), 1500);
  }
}
