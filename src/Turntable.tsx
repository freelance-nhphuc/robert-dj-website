import { useEffect, useRef } from "react";

import { createScratch } from "./scratch";
import { createWave } from "./wave";
import { translations, type Language } from "./i18n";

type TurntableProps = {
  playing: boolean;
  elapsed: number;
  language: Language;
};

export default function Turntable({
  playing,
  elapsed,
  language,
}: TurntableProps) {
  const copy = translations[language].music;
  const clock = useRef({ elapsed, updated: 0 });
  useEffect(() => {
    clock.current = { elapsed, updated: performance.now() };
  }, [elapsed, playing]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const record = useRef<HTMLButtonElement>(null);
  const sound = useRef<ReturnType<typeof createScratch> | null>(null);
  const drag = useRef<{ x: number; y: number; time: number } | null>(null);
  const rotation = useRef(0);
  const lastScratch = useRef(-Infinity);
  const refreshFrame = useRef(() => {});

  useEffect(
    () => () => {
      void sound.current?.close();
      sound.current = null;
    },
    [],
  );

  useEffect(() => {
    const vinyl = record.current!;
    const paint = createWave(canvas.current!);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let previous = performance.now();

    function draw() {
      const now = performance.now();
      const pulse = reduced.matches
        ? 0
        : Math.max(0, 1 - (now - lastScratch.current) / 260);
      const running =
        visible && !reduced.matches && !document.hidden && playing;
      if (running && !drag.current)
        rotation.current += Math.min(now - previous, 50) * 0.09;
      previous = now;
      vinyl.style.setProperty("--spin", rotation.current + "deg");
      const seconds =
        clock.current.elapsed +
        (playing ? (now - clock.current.updated) / 1000 : 0);
      const energy = paint(reduced.matches ? 0 : seconds, pulse);
      vinyl.style.setProperty(
        "--glow",
        45 + (running ? energy * 60 : 0) + pulse * 65 + "px",
      );
      if (running || pulse > 0) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      draw();
    }
    refreshFrame.current = refresh;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(vinyl);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    refresh();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [playing]);

  function scratch(delta: number, milliseconds: number) {
    rotation.current += delta;
    lastScratch.current = performance.now();
    refreshFrame.current();
    if (typeof AudioContext === "undefined") return;
    sound.current ??= createScratch();
    sound.current.stroke(delta / Math.max(8, milliseconds));
  }

  return (
    <div className="deck">
      <canvas
        ref={canvas}
        id="wave"
        width="960"
        height="260"
        aria-hidden="true"
      />
      <button
        ref={record}
        id="record"
        type="button"
        aria-label={copy.scratch}
        aria-describedby="scratch-tip"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            time: event.timeStamp,
          };
          scratch(10, 12);
        }}
        onPointerMove={(event) => {
          const from = drag.current;
          if (!event.isPrimary || !from) return;
          const dx = event.clientX - from.x;
          const dy = event.clientY - from.y;
          if (Math.hypot(dx, dy) < 2) return;
          const box = event.currentTarget.getBoundingClientRect();
          const x = from.x - box.left - box.width / 2;
          const y = from.y - box.top - box.height / 2;
          // Project movement onto the groove, allowing straight swipes across the label.
          const radius = Math.hypot(x, y);
          const tangent =
            radius > box.width * 0.12 ? (x * dy - y * dx) / radius : 0;
          const distance =
            Math.abs(tangent) > 1
              ? tangent
              : Math.abs(dx) > Math.abs(dy)
                ? dx
                : dy;
          scratch((distance * 230) / box.width, event.timeStamp - from.time);
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            time: event.timeStamp,
          };
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onClick={(event) => {
          if (event.detail === 0) scratch(30, 20);
        }}
        onKeyDown={(event) => {
          if (
            !["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(
              event.key,
            )
          )
            return;
          event.preventDefault();
          scratch(
            event.key === "ArrowLeft" || event.key === "ArrowDown" ? -24 : 24,
            18,
          );
        }}
      >
        <span className="label" />
      </button>
      <p id="scratch-tip" className="credit">
        {copy.scratchTip}
      </p>
    </div>
  );
}
