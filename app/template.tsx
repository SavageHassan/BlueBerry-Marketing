"use client";

import { useEffect, useState } from "react";

let visited = false;

/**
 * Fades each new route in. Not on the first load, which would delay the headline.
 * Plain CSS rather than <ViewTransition>, because that blocks clicks until it finishes.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={fade ? "[animation:enter_0.45s_ease-out_backwards]" : undefined}>{children}</div>;
}
