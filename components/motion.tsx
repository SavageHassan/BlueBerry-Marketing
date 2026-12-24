"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";

const WAKE = ["scroll", "pointerdown", "pointermove", "touchstart", "keydown"];

/**
 * Nothing on the first screen needs the animation engine, so it loads on the first scroll, tap or key press,
 * or after a short pause so a slow connection never leaves a section waiting.
 * If a section that fades in is already on screen, it loads straight away.
 */
const features = async () => {
  const waiting = [...document.querySelectorAll("[data-reveal]")].some((e) => e.getBoundingClientRect().top < window.innerHeight);
  if (!waiting && window.scrollY === 0) {
    await new Promise<void>((resolve) => {
      const wake = () => {
        clearTimeout(timer);
        WAKE.forEach((e) => window.removeEventListener(e, wake));
        resolve();
      };
      const timer = setTimeout(wake, 5000);
      WAKE.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    });
  }
  return (await import("./motion-features")).default;
};

/** With reduced motion turned on, Motion skips the movement and only fades. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Fades content up once as it scrolls into view. Stagger siblings with `delay`. Keep it below the first screen. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
