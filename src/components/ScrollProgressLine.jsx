import React, { useEffect, useRef, useState } from "react";

/**
 * Slow self-scroll for a horizontal strip, plus its scroll progress.
 * Runs only below the breakpoint and stops for good once the visitor touches it.
 */
export function useHorizontalAutoScroll({
  speed = 1,
  interval = 70,
  breakpoint = 1024,
} = {}) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia(`(min-width: ${breakpoint}px)`).matches) return;

    const id = window.setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (el.scrollLeft >= max - 1) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollLeft += speed;
      }
    }, interval);

    return () => window.clearInterval(id);
  }, [auto, speed, interval, breakpoint]);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const stop = () => setAuto(false);

  return { ref, progress, onScroll, stop };
}

export default function ScrollProgressLine({ progress = 0, className = "" }) {
  return (
    <div className={`h-px w-full bg-white/15 ${className}`}>
      <div
        className="h-px bg-white transition-[width] duration-150 ease-out"
        style={{ width: `${12 + progress * 88}%` }}
      />
    </div>
  );
}
