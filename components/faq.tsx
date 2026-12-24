"use client";

import { useId, useState } from "react";
import Icon from "./icon";
import { Reveal } from "./motion";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="section wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <Reveal><h2 className="h2 lg:sticky lg:top-28">Questions, answered</h2></Reveal>
      <div className="border-t border-line">
        {items.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.06}><Item {...f} /></Reveal>
        ))}
      </div>
    </section>
  );
}

function Item({ q, a }: { q: string; a: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold tracking-tight text-teal lg:text-xl"
        >
          {q}
          <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-[rotate,background-color,color] duration-500 ease-spring ${open ? "rotate-135 bg-green text-white" : "bg-mint text-green group-hover:bg-mint-deep"}`}>
            <Icon name="plus" className="size-5" />
          </span>
        </button>
      </h3>
      <div id={id} inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-450 ease-out-soft ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden"><p className="max-w-[62ch] pb-7">{a}</p></div>
      </div>
    </div>
  );
}
