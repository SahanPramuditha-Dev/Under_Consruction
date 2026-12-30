/** The sound of the deep, made on the spot like every other sound in the city. */
export class Deep {
  private audio = new AudioContext();
  private out = new GainNode(this.audio, { gain: 0 });
  private echo = new GainNode(this.audio, { gain: 0.5 });
  private wash: GainNode;
  private next = { bubble: 0, whale: 0, crackle: 0 };

  constructor() {
    const a = this.audio;
    const even = a.createDynamicsCompressor();
    this.out.connect(even).connect(a.destination);
    // A long, dull echo, as sound has in water
    const late = new DelayNode(a, { delayTime: 0.62, maxDelayTime: 1 });
    const again = new GainNode(a, { gain: 0.52 });
    const dull = new BiquadFilterNode(a, { type: 'lowpass', frequency: 900 });
    this.echo.connect(late).connect(dull).connect(again).connect(late);
    dull.connect(this.out);
    this.echo.connect(this.out);

    const noise = new AudioBuffer({ length: a.sampleRate * 4, sampleRate: a.sampleRate });
    const data = noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) data[i] = last = (last + 0.03 * (Math.random() * 2 - 1)) / 1.015;
    // The ends are blended, so it does not click where it starts again
    for (let i = 0; i < 4000; i++) data[i] = data[i]! * (i / 4000) + data[data.length - 4000 + i]! * (1 - i / 4000);
    const water = new AudioBufferSourceNode(a, { buffer: noise, loop: true, loopEnd: 4 - 4000 / a.sampleRate });
    this.wash = new GainNode(a, { gain: 0.9 });
    water.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 420 })).connect(this.wash).connect(this.out);
    water.start();
  }

  /** Fades in or out. */
  level(loud: number, seconds = 1.6) {
    void this.audio.resume();
    this.out.gain.cancelScheduledValues(this.audio.currentTime);
    this.out.gain.setTargetAtTime(loud, this.audio.currentTime, seconds / 3);
  }

  private tone(from: number, to: number, long: number, loud: number, type: OscillatorType = 'sine', wobble = 0) {
    const a = this.audio;
    const t = a.currentTime + 0.02;
    const o = new OscillatorNode(a, { type, frequency: from });
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + long);
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + long * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    if (wobble) {
      const v = new OscillatorNode(a, { frequency: 4.4 });
      v.connect(new GainNode(a, { gain: wobble })).connect(o.frequency);
      v.start(t);
      v.stop(t + long);
    }
    o.connect(g).connect(this.echo);
    o.start(t);
    o.stop(t + long + 0.05);
  }

  ping() {
    this.tone(1180, 1120, 1.5, 0.12);
  }

  /** A small round sound for the bubbles that cover the picture. */
  bubbles(count = 9) {
    for (let i = 0; i < count; i++) setTimeout(() => this.audio.state === 'running' && this.tone(260 + Math.random() * 500, 700 + Math.random() * 900, 0.07 + Math.random() * 0.06, 0.05), i * 60 + Math.random() * 70);
  }

  /** What can be heard at this moment of the tour. */
  at(t: number, depth: number) {
    const now = this.audio.currentTime;
    this.wash.gain.setTargetAtTime(depth < 200 ? 0.9 : 0.35, now, 1.5);
    if (now > this.next.bubble) {
      this.next.bubble = now + 2 + Math.random() * 5;
      this.bubbles(2 + Math.floor(Math.random() * 3));
    }
    // Shrimps crackle on a reef
    if (t > 17 && t < 46 && now > this.next.crackle) {
      this.next.crackle = now + 0.08 + Math.random() * 0.35;
      this.tone(3200 + Math.random() * 1800, 2400, 0.012, 0.012, 'square');
    }
    if (t > 54 && t < 84 && now > this.next.whale) {
      this.next.whale = now + 6.5 + Math.random() * 4;
      const base = 105 + Math.random() * 70;
      this.tone(base, base * (Math.random() < 0.5 ? 1.7 : 0.62), 3.4, 0.2, 'triangle', 5);
      if (Math.random() < 0.6) setTimeout(() => this.tone(base * 2.1, base * 1.3, 2.2, 0.08, 'sine', 9), 2700);
    }
  }

  close() {
    this.level(0, 0.8);
    setTimeout(() => void this.audio.close(), 1500);
  }
}
