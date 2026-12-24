"use client";

/* Small effects that follow the mouse. Each only sets CSS variables, and touch pointers are ignored. */

type Props = { children: React.ReactNode; className?: string; id?: string };

const inside = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
};

/** Dark section whose green light drifts part of the way towards the cursor. */
export function GlowSection({ children, className = "", id }: Props) {
  return (
    <section
      id={id}
      className={`glow-section ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const { x, y } = inside(e);
        e.currentTarget.style.setProperty("--glow-x", `${30 + x * 40}%`);
        e.currentTarget.style.setProperty("--glow-y", `${15 + y * 55}%`);
      }}
    >
      {children}
    </section>
  );
}

/** Leans a card slightly towards the cursor. */
export function Tilt({ children, className = "" }: Props) {
  return (
    <div
      className={`transition-transform duration-300 ease-out ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const { x, y } = inside(e);
        e.currentTarget.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      {children}
    </div>
  );
}

/** Pulls its button a few pixels towards the cursor. */
export function Magnetic({ children, className = "" }: Props) {
  return (
    <div
      className={`inline-block p-5 -m-5 ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const { x, y } = inside(e);
        (e.currentTarget.firstElementChild as HTMLElement).style.transform = `translate(${(x - 0.5) * 22}px, ${(y - 0.5) * 16}px)`;
      }}
      onPointerLeave={(e) => ((e.currentTarget.firstElementChild as HTMLElement).style.transform = "")}
    >
      <div className="transition-transform duration-300 ease-out">{children}</div>
    </div>
  );
}
