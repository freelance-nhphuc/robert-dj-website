export function createWave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const { width, height } = canvas;
  const colors = ctx.createLinearGradient(0, 0, width, 0);
  colors.addColorStop(0, "#ff162400");
  colors.addColorStop(0.16, "#f51633");
  colors.addColorStop(0.37, "#ff7418");
  colors.addColorStop(0.5, "#ffe28c");
  colors.addColorStop(0.63, "#ff7418");
  colors.addColorStop(0.84, "#f51633");
  colors.addColorStop(1, "#ff162400");

  // The cross-origin Spotify player exposes timing only. Animate the ribbons
  // from its playback clock and the visitor's scratch gestures.
  function levelAt(t: number) {
    return 0.5 + 0.3 * Math.sin(t * 5) + 0.2 * Math.sin(t * 13);
  }

  return function draw(time: number, scratch: number) {
    const energy = levelAt(time);
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = colors;
    const points = 180;
    const paths = Array.from({ length: 19 }, () => new Path2D());
    for (let i = 0; i <= points; i++) {
      const x = i / points;
      const distance = x - 0.5;
      const level = levelAt(time + distance * 2);
      const strength =
        (0.18 + 0.48 * level + 0.26 * energy + 0.2 * scratch) *
        Math.sin(Math.PI * x);
      const twist = Math.sin(x * 14 - time * 3.4);
      const ripple = Math.sin(x * 62 + time * 7) * (0.09 + scratch * 0.14);
      paths.forEach((path, layer) => {
        const strand = (layer - 9) / 9;
        const phase = x * 23 - time * 5 + strand * 2.5 * twist;
        const shape = Math.sin(phase) * 0.72 + strand * 0.28 + ripple;
        path.lineTo(x * width, height * (0.5 + 0.43 * strength * shape));
      });
    }
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 16;
    ctx.stroke(paths[9]);
    paths.forEach((path, index) => {
      ctx.lineWidth = index === 9 ? 3.6 : 1.25;
      ctx.globalAlpha = index === 9 ? 1 : 0.45;
      ctx.stroke(path);
    });
    ctx.globalAlpha = 1;
    return energy;
  };
}
