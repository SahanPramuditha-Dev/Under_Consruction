/** The sounds of the cinema, made on the spot like every other sound in the city. */
export class Voice {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0.8 });
  private noise: AudioBuffer;
  private reel: GainNode;

  constructor() {
    const a = this.audio;
    this.out.connect(new DynamicsCompressorNode(a)).connect(a.destination);
    this.noise = new AudioBuffer({ length: a.sampleRate * 2, sampleRate: a.sampleRate });
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    // The projector behind the wall: film running through the gate 24 times a second
    this.reel = new GainNode(a, { gain: 0 });
    this.reel.connect(this.out);
    const chop = new GainNode(a, { gain: 0.5 });
    const gate = new OscillatorNode(a, { type: 'square', frequency: 24 });
    gate.connect(new GainNode(a, { gain: 0.5 })).connect(chop.gain);
    const air = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    air.connect(new BiquadFilterNode(a, { type: 'bandpass', frequency: 1500, Q: 0.7 })).connect(chop).connect(new GainNode(a, { gain: 0.1 })).connect(this.reel);
    [gate, air].forEach((n) => n.start());
  }

  private puff(late: number, long: number, loud: number, frequency: number, type: BiquadFilterType = 'bandpass', swell = 0) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(swell ? 0.0001 : loud, t);
    if (swell) g.gain.linearRampToValueAtTime(loud, t + swell);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    n.connect(new BiquadFilterNode(a, { type, frequency })).connect(g).connect(this.out);
    n.start(t, Math.random());
    n.stop(t + long);
  }
  private tone(pitch: number, to: number, late: number, long: number, loud: number, type: OscillatorType = 'sine') {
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

  /** The ticket comes out line by line. */
  print() {
    for (let i = 0; i < 9; i++) this.puff(1.3 + i * 0.12, 0.07, 0.16, 2300 + (i % 2) * 400);
  }
  tear() {
    for (let i = 0; i < 9; i++) this.puff(i * 0.022, 0.05, 0.22, 3200 + i * 260, 'highpass');
  }
  /** A row of lamps goes out or comes on. */
  dim() {
    this.puff(0, 0.05, 0.14, 700);
    this.tone(120, 70, 0, 0.14, 0.12);
  }
  sit() {
    this.puff(0, 0.3, 0.14, 420, 'lowpass', 0.05);
  }
  curtain() {
    this.puff(0, 3.1, 0.085, 900, 'bandpass', 0.9);
    this.tone(58, 64, 0, 3, 0.05, 'triangle');
  }
  /** One for each number of the leader. */
  count(last: boolean) {
    this.tone(last ? 1000 : 660, last ? 1000 : 660, 0, 0.12, 0.07);
  }
  run(on: boolean, loud = 0.55) {
    this.reel.gain.setTargetAtTime(on ? loud : 0, this.audio.currentTime, 0.35);
  }
  wake() {
    void this.audio.resume();
  }
  close() {
    this.out.gain.setTargetAtTime(0, this.audio.currentTime, 0.15);
    setTimeout(() => void this.audio.close(), 900);
  }
}
