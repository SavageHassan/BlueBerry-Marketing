"use client";

import Image from "next/image";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import dashboard from "@/public/platform/dashboard.webp";

/** Tilted product shot. It floats gently and straightens up as the page scrolls. */
export default function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -70]);
  const rotateX = useTransform(scrollYProgress, [0, 0.75], [30, 4]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.75], [-5, 0]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-5xl animate-up perspective-[1400px]" style={{ animationDelay: "0.75s" }}>
      <m.div style={{ y, rotateX, rotateZ }} className="motion-reduce:transform-none!">
        <div className="animate-float rounded-2xl border border-white/50 bg-white/25 p-1.5 shadow-[0_60px_110px_-40px_rgb(18_36_40/0.65)] md:p-2.5">
          <Image
            src={dashboard}
            alt="The AI Marketing Labs dashboard, showing upcoming posts and connected social accounts"
            sizes="(min-width: 1100px) 1000px, 92vw"
            placeholder="blur"
            className="h-auto w-full rounded-xl"
          />
        </div>
      </m.div>
    </div>
  );
}
