import { useRef, useEffect } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export default function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvas);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(
    scrollY,
    (value) => Math.min(value, globalThis.innerHeight ?? 0) * 0.13,
  );

  useEffect(() => {
    const surface = canvas.current!;
    const brush = surface.getContext("2d");
    if (!brush || reduced || !visible) return;
    const resize = new ResizeObserver(() => {
      surface.width = surface.clientWidth;
      surface.height = surface.clientHeight;
    });
    resize.observe(surface);
    const sparks = Array.from({ length: 105 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.035 + Math.random() * 0.11,
      size: 0.5 + Math.random() * 1.5,
    }));
    let frame: number;
    const paint = (time: number) => {
      const seconds = time / 1000;
      brush.clearRect(0, 0, surface.width, surface.height);
      brush.fillStyle = "#ffd17a";
      for (const spark of sparks) {
        const x =
          spark.x * surface.width + Math.sin(seconds + spark.y * 12) * 24;
        const y =
          (1 - ((spark.y + seconds * spark.speed) % 1)) * surface.height;
        brush.globalAlpha =
          (0.5 + 0.35 * Math.sin(seconds * 2 + spark.x * 20)) *
          Math.min(1, Math.abs(spark.x - 0.5) * 4);
        brush.fillRect(x, y, spark.size, spark.size * 1.8);
      }
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      brush.clearRect(0, 0, surface.width, surface.height);
    };
  }, [visible, reduced]);

  return (
    <motion.div
      className="backdrop"
      aria-hidden="true"
      style={{ y: reduced ? 0 : y }}
    >
      <div className="portrait" />
      <div className="beam" />
      <div className="beam right" />
      <canvas id="embers" ref={canvas} />
    </motion.div>
  );
}
