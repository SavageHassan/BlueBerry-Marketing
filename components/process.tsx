"use client";

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { Reveal } from "./motion";

/** Timeline whose line follows the scroll, lighting each number as it arrives. Vertical on phones. */
export default function Process({ title, steps }: { title: string; steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  useMotionValueEvent(line, "change", (v) => setReached(Math.floor(v * steps.length + 0.6)));

  return (
    <section id="process" className="section wrap">
      <Reveal><h2 className="h2 max-w-[16ch]">{title}</h2></Reveal>
      <ol ref={ref} className="relative mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
        <span aria-hidden className="absolute bottom-0 left-7 top-0 w-0.5 bg-line md:bottom-auto md:left-0 md:right-0 md:top-7 md:h-0.5 md:w-auto" />
        <m.span aria-hidden style={{ scaleY: line }} className="absolute bottom-0 left-7 top-0 w-0.5 origin-top bg-bright motion-reduce:transform-none! md:hidden" />
        <m.span aria-hidden style={{ scaleX: line }} className="absolute left-0 right-0 top-7 hidden h-0.5 origin-left bg-bright motion-reduce:transform-none! md:block" />
        {steps.map((s, i) => {
          const lit = i < reached;
          return (
            <li key={s.title} className="relative flex gap-6 md:block">
              <span
                aria-hidden
                className={`grid size-14 shrink-0 place-items-center rounded-full border-2 text-xl font-extrabold transition-[background-color,color,border-color,box-shadow,scale] duration-500 ease-spring ${lit ? "scale-100 border-green bg-green text-white shadow-[0_0_0_7px_var(--color-mint),0_0_34px_4px_rgb(63_163_127/0.45)]" : "scale-90 border-line bg-white text-body"}`}
              >
                {i + 1}
              </span>
              <Reveal delay={i * 0.1} className="md:mt-7">
                <h3 className="text-2xl font-extrabold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-[38ch]">{s.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
