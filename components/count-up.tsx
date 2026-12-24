"use client";

import { useEffect, useRef } from "react";

const format = (n: number) => n.toLocaleString("en-US");

/** Counts up once when it scrolls into view. The real number is in the HTML, and always what screen readers get. */
export default function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1400);
        el.textContent = format(Math.round(to * (1 - (1 - t) ** 4))) + suffix;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, suffix]);

  const text = format(to) + suffix;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden className="inline-block text-right tabular-nums" style={{ minWidth: `${text.length * 0.6}em` }}>{text}</span>
    </>
  );
}
