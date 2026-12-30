import { quietAir } from '../quiet';

/** The sounds of the Nightjar, made on the spot. There is no steady low note in them, because that is only heard as a hum. */
export class Voice {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  private hall = new GainNode(this.audio, { gain: 0 });
  private chop = new GainNode(this.audio, { gain: 0 });
  private beat = new GainNode(this.audio, { gain: 0.5 });
  private pulse = new OscillatorNode(this.audio, { type: 'sine', frequency: 3 });
  private air = new GainNode(this.audio, { gain: 0 });
  private noise: AudioBuffer;
  private closed = false;

  constructor() {
    const a = this.audio;
    this.out.connect(new DynamicsCompressorNode(a)).connect(a.destination);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    quietAir(a, this.noise, 0.03, this.hall);
    this.hall.connect(this.out);
    const loop = (type: BiquadFilterType, frequency: number, Q: number, into: AudioNode) => {
      const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
      n.connect(new BiquadFilterNode(a, { type, frequency, Q })).connect(into);
      n.start(0, Math.random());
    };
    // Each blade that passes is a soft swish
    loop('bandpass', 420, 0.6, this.beat);
    this.pulse.connect(new GainNode(a, { gain: 0.5 })).connect(this.beat.gain);
    this.pulse.start();
    this.beat.connect(this.chop).connect(this.out);
    loop('bandpass', 1500, 0.5, this.air);
    this.air.connect(this.out);
    document.addEventListener('visibilitychange', this.seen);
  }
  private seen = () => void (document.hidden ? this.audio.suspend() : this.audio.resume());

  level(loud: number, seconds = 0.6) {
    if (this.closed) return;
    if (loud) void this.audio.resume();
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, seconds / 3);
  }
  room(loud: number) {
    this.hall.gain.setTargetAtTime(loud, this.audio.currentTime, 0.4);
  }
  /** How fast the rotor turns and how fast it flies, both from 0 to 1. */
  rotor(power: number, speed: number) {
    const now = this.audio.currentTime;
    this.chop.gain.setTargetAtTime(power ** 2 * 0.3, now, 0.12);
    this.pulse.frequency.setTargetAtTime(2 + power * 10.5, now, 0.12);
    this.air.gain.setTargetAtTime(power * 0.018 + speed * 0.035, now, 0.2);
  }
  private burst(at: number, long: number, loud: number, frequency: number, type: BiquadFilterType = 'lowpass') {
    const n = new AudioBufferSourceNode(this.audio, { buffer: this.noise });
    const g = new GainNode(this.audio, { gain: 0 });
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(loud, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, at + long);
    n.connect(new BiquadFilterNode(this.audio, { type, frequency })).connect(g).connect(this.out);
    n.start(at, Math.random());
    n.stop(at + long + 0.05);
  }
  /** A switch or a relay. */
  click() {
    this.burst(this.audio.currentTime, 0.05, 0.16, 2600, 'bandpass');
  }
  /** Heavy doors that slide, and stop with a thud. */
  doors(seconds: number) {
    const now = this.audio.currentTime;
    this.burst(now, 0.4, 0.4, 260);
    for (let t = 0.1; t < seconds; t += 0.17) this.burst(now + t, 0.12, 0.07, 700, 'bandpass');
    this.burst(now + seconds, 0.5, 0.45, 220);
  }
  /* The target range */
  round() {
    this.burst(this.audio.currentTime, 0.07, 0.14, 1900);
  }
  launch() {
    this.burst(this.audio.currentTime, 0.9, 0.3, 900);
    this.burst(this.audio.currentTime + 0.04, 0.5, 0.12, 2400, 'bandpass');
  }
  /** `near` goes from 0, far away, to 1. */
  boom(near: number) {
    const later = this.audio.currentTime + (1 - near) * 0.3;
    this.burst(later, 1.5, 0.25 + near * 0.5, 240 + near * 260);
    this.burst(later, 0.3, 0.2 * near, 1400);
  }
  tone(high = 1) {
    const now = this.audio.currentTime;
    const o = new OscillatorNode(this.audio, { type: 'sine', frequency: 760 * high });
    const g = new GainNode(this.audio, { gain: 0 });
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.07, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);
    o.connect(g).connect(this.out);
    o.start(now);
    o.stop(now + 0.2);
  }
  close() {
    this.closed = true;
    document.removeEventListener('visibilitychange', this.seen);
    void this.audio.close();
  }
}
