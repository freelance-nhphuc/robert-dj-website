// A short voiced sound with two resonant bands and a noisy needle attack.
// Changing the sample speed moves both bands together like a vinyl scratch.
function makeSample(context: AudioContext) {
  const buffer = context.createBuffer(
    1,
    context.sampleRate,
    context.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const t = i / context.sampleRate;
    const phase = 2 * Math.PI * 142 * t + 0.5 * Math.sin(37 * t);
    const grit = (Math.random() - 0.5) * (0.24 + 0.7 * Math.exp(-90 * t));
    samples[i] =
      grit +
      0.12 * Math.sin(phase) +
      0.22 * Math.sin(5 * phase) +
      0.18 * Math.sin(6 * phase) +
      0.13 * Math.sin(9 * phase) +
      0.09 * Math.sin(10 * phase);
  }
  return buffer;
}

export function createScratch() {
  const context = new AudioContext({ latencyHint: "interactive" });
  const sample = makeSample(context);
  let lastStroke = -Infinity;
  let direction = 0;

  function stroke(velocity: number) {
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    const nextDirection = Math.sign(velocity);
    const speed = Math.min(1, Math.abs(velocity) / 1.8);
    const interval = direction === nextDirection ? 0.16 - speed * 0.065 : 0.035;
    if (now - lastStroke < interval) return;
    direction = nextDirection;
    lastStroke = now;

    const source = context.createBufferSource();
    source.buffer = sample;
    const gain = context.createGain();
    const rate = source.playbackRate;
    const length = 0.16 - speed * 0.07;
    rate.setValueAtTime(direction > 0 ? 0.45 : 2.1, now);
    rate.exponentialRampToValueAtTime(1.65 + speed, now + length * 0.33);
    rate.exponentialRampToValueAtTime(
      direction > 0 ? 0.85 : 0.32,
      now + length,
    );
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.22 + speed * 0.12, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + length);
    source.connect(gain).connect(context.destination);
    source.start(now);
    source.stop(now + length);
  }

  return { stroke, close: () => context.close() };
}
