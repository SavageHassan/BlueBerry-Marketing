"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import * as m from "framer-motion/m";

// Loaded after the page is usable, so animation code does not slow the first view.
const features = () => import("./motion-features").then((x) => x.default);

/** With reduced motion turned on, Framer skips the movement and only fades. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Fades content up once as it scrolls into view. Keep it below the first screen. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
