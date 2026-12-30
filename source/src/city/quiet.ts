/**
 * The quiet air of a room, or of space, for as long as somebody is there.
 * There is no note in it on purpose: a steady low one is soon heard as a hum, and nothing else.
 */
export function quietAir(audio: AudioContext, noise: AudioBuffer, loud: number, into: AudioNode) {
  const n = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
  n.connect(new BiquadFilterNode(audio, { type: 'highpass', frequency: 140, Q: 0.3 }))
    .connect(new BiquadFilterNode(audio, { type: 'lowpass', frequency: 420, Q: 0.3 }))
    .connect(new GainNode(audio, { gain: loud }))
    .connect(into);
  n.start(0, Math.random());
}
