/*
 * The sounds of what moves under the city: the lift, its doors, the rack in front of it and the roof of the hangar.
 * Each one lasts exactly as long as the movement it belongs to.
 */
export class Machines {
  constructor(private audio: AudioContext, private noise: AudioBuffer, private out: AudioNode) {}

  /** Noise that swells, lasts and fades. `to` is the pitch it glides to in the meantime. */
  private air(late: number, long: number, loud: number, pitch: number, to = pitch, { type = 'bandpass' as BiquadFilterType, rise = 0.2, fall = 0.3, Q = 0.7 } = {}) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    const f = new BiquadFilterNode(a, { type, frequency: pitch, Q });
    f.frequency.setValueAtTime(pitch, t);
    f.frequency.linearRampToValueAtTime(to, t + long);
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + rise);
    g.gain.setValueAtTime(loud, t + Math.max(rise, long - fall));
    g.gain.linearRampToValueAtTime(0, t + long);
    n.connect(f).connect(g).connect(this.out);
    n.start(t, Math.random());
    n.stop(t + long + 0.05);
  }
  private note(late: number, long: number, loud: number, pitch: number, to = pitch, type: OscillatorType = 'sine') {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const o = new OscillatorNode(a, { type, frequency: pitch });
    o.frequency.setValueAtTime(pitch, t);
    o.frequency.exponentialRampToValueAtTime(to, t + long);
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + long);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + long + 0.03);
  }
  /** Something heavy comes to rest. */
  private thud(late: number, loud: number, pitch = 78) {
    this.note(late, 0.36, loud, pitch, pitch * 0.55);
    this.air(late, 0.11, loud * 0.7, 320, 180, { type: 'lowpass', rise: 0.004, fall: 0.1 });
  }
  /** A bolt or a switch. */
  private click(late: number, loud: number, pitch = 1900) {
    this.air(late, 0.04, loud, pitch, pitch * 0.7, { rise: 0.002, fall: 0.036, Q: 1.4 });
    this.note(late, 0.06, loud * 0.4, pitch * 0.32, pitch * 0.2, 'triangle');
  }
  /** An electric motor that whirs softly. Pure notes and no buzz, because that is all anybody would hear of it. */
  private motor(late: number, long: number, loud: number, pitch: number, start = 0.5, end = 0.5) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + start);
    g.gain.setValueAtTime(loud, t + long - end);
    g.gain.linearRampToValueAtTime(0, t + long);
    const all = [[3, 0.3], [6, 0.08]].map(([k, share]) => {
      const o = new OscillatorNode(a, { type: 'sine', frequency: pitch * k! });
      o.frequency.setValueAtTime(pitch * k! * 0.62, t);
      o.frequency.linearRampToValueAtTime(pitch * k!, t + start);
      o.frequency.setValueAtTime(pitch * k!, t + long - end);
      o.frequency.linearRampToValueAtTime(pitch * k! * 0.62, t + long);
      o.connect(new GainNode(a, { gain: share! })).connect(g);
      o.start(t);
      o.stop(t + long + 0.05);
      return o;
    });
    g.connect(this.out);
    return { all, g };
  }

  /** The two leaves of the lift slide apart or meet, in `long` seconds. */
  leaves(open: boolean, late = 0, long = 1.45) {
    this.click(late, 0.28, 1500);
    this.motor(late + 0.04, long - 0.05, 0.06, 92, 0.25, 0.4);
    this.air(late + 0.05, long - 0.08, 0.19, open ? 420 : 640, open ? 640 : 400, { rise: 0.35, fall: 0.45 });
    if (open) this.click(late + long - 0.05, 0.12, 900);
    else this.thud(late + long - 0.12, 0.3, 92), this.click(late + long - 0.02, 0.2, 1200);
  }
  /** The bell when it has arrived. */
  bell(late = 0) {
    for (const [k, loud, long] of [[1, 0.085, 1.5], [2.01, 0.03, 0.9], [2.99, 0.014, 0.5]] as const) this.note(late, long, loud, 784 * k), this.note(late + 0.2, long * 1.2, loud * 0.9, 659 * k);
  }
  /** It passes a level. */
  level() {
    this.note(0, 0.16, 0.045, 988);
    this.click(0, 0.08, 1300);
  }
  /** The cabin moves until the answer is called. */
  travel() {
    const a = this.audio;
    this.thud(0, 0.22, 64);
    const n = new AudioBufferSourceNode(a, { buffer: this.noise, loop: true });
    const g = new GainNode(a, { gain: 0 });
    const t = a.currentTime;
    n.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 210 })).connect(g).connect(this.out);
    // Small speakers have no deep notes, so there is always a middle one too
    n.connect(new BiquadFilterNode(a, { type: 'bandpass', frequency: 520, Q: 0.9 })).connect(new GainNode(a, { gain: 0.5 })).connect(g);
    g.gain.setTargetAtTime(0.24, t, 0.3);
    n.start(t, Math.random());
    const { all, g: hum } = this.motor(0.05, 60, 0.09, 62, 0.7, 0.7);
    // The joints of the rails go by
    const joints = setInterval(() => a.state === 'running' && (this.click(0, 0.06, 620), this.click(0.09, 0.04, 560)), 430);
    let over = false;
    return () => {
      if (over) return;
      over = true;
      clearInterval(joints);
      const now = a.currentTime;
      g.gain.setTargetAtTime(0, now, 0.14);
      hum.gain.cancelScheduledValues(now);
      hum.gain.setTargetAtTime(0, now, 0.14);
      [n, ...all].forEach((x) => x.stop(now + 0.9));
      all.forEach((o) => (o.frequency.cancelScheduledValues(now), o.frequency.setTargetAtTime(110, now, 0.3)));
      this.thud(0.12, 0.26, 70);
    };
  }

  /** The rack in the lair: its bolts draw back, it rolls from `from` to `to` seconds, and the doors behind it open until `end`. */
  rack(from: number, to: number, end: number) {
    this.click(0, 0.5, 1300);
    this.click(0.13, 0.42, 1100);
    this.thud(0.14, 0.34, 84);
    this.air(0.18, 0.7, 0.1, 5200, 3000, { type: 'highpass', rise: 0.03, fall: 0.6 });
    // Loudest in the middle, where it is fastest
    const long = to - from;
    this.air(from, long, 0.8, 150, 210, { type: 'lowpass', rise: long * 0.45, fall: long * 0.45 });
    this.air(from, long, 0.26, 560, 820, { rise: long * 0.45, fall: long * 0.45, Q: 1.6 });
    this.motor(from, long, 0.1, 58, long * 0.4, long * 0.4);
    // Its wheels pass the joints of the rail, evenly along the way and so not evenly in time
    for (let i = 1; i < 9; i++) {
      const k = 0.5 - Math.sin(Math.asin(1 - (2 * i) / 9) / 3);
      this.click(from + long * k, 0.3, 760 + (i % 3) * 90);
      this.click(from + long * k + 0.07, 0.18, 700);
    }
    this.thud(to - 0.12, 0.42, 72);
    this.click(to - 0.1, 0.2, 1000);
    this.bell(to + 0.05);
    this.leaves(true, to + 0.1, end - to - 0.1);
  }

  /** The roof slides open between two moments, and then the platform goes up. */
  roof([from, to]: readonly [number, number], [up, top]: readonly [number, number]) {
    // Two calls of a horn, far away in the hall
    for (const late of [0, 0.62]) for (const [pitch, loud] of [[311, 0.05], [370, 0.04]] as const) this.horn(late, 0.42, loud, pitch);
    this.thud(from - 0.12, 0.5, 66);
    const long = to - from;
    this.motor(from, long, 0.09, 46, 1, 1);
    this.air(from, long, 0.42, 120, 180, { type: 'lowpass', rise: long * 0.35, fall: long * 0.4 });
    this.air(from, long, 0.17, 800, 520, { rise: long * 0.35, fall: long * 0.4, Q: 2 });
    this.thud(to - 0.1, 0.5, 58);
    // The night air comes in
    this.air(from + long * 0.45, 7, 0.1, 420, 760, { rise: 2.4, fall: 3 });
    this.thud(up, 0.4, 74);
    this.air(up + 0.05, 1.1, 0.07, 2400, 1500, { rise: 0.05, fall: 0.9 });
    this.motor(up + 0.1, top - up, 0.08, 72, 1.6, 1.4);
  }
  private horn(late: number, long: number, loud: number, pitch: number) {
    const a = this.audio;
    const t = a.currentTime + 0.01 + late;
    const o = new OscillatorNode(a, { type: 'sawtooth', frequency: pitch });
    const g = new GainNode(a, { gain: 0 });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + 0.05);
    g.gain.setValueAtTime(loud, t + long - 0.12);
    g.gain.linearRampToValueAtTime(0, t + long);
    o.connect(new BiquadFilterNode(a, { type: 'lowpass', frequency: 1100 })).connect(g).connect(this.out);
    o.start(t);
    o.stop(t + long + 0.02);
  }
}
