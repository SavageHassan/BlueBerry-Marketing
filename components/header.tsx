"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CtaLink from "./cta-link";
import Icon from "./icon";
import { NAV } from "@/lib/nav";

/** Sits over each page's striped top, then turns solid once the page scrolls. */
export default function Header() {
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => menu.current?.close();
  const logo = (
    <>
      BlueBerry <span className="font-medium">Marketing</span>
    </>
  );

  return (
    <header
      className={`sticky top-0 z-40 h-18 border-b transition-[background-color,color,border-color] duration-300 ${solid ? "border-line bg-white/95 text-teal backdrop-blur-lg" : "border-transparent text-white"}`}
    >
      <div className="wrap flex h-full items-center justify-between gap-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight">{logo}</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="underline-grow py-1.5 text-base font-semibold">{n.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <CtaLink location="header" look={solid ? "btn-green" : "btn-mint"} className="min-h-11! py-2! text-base">Free growth audit</CtaLink>
        </div>
        <button type="button" aria-haspopup="dialog" aria-label="Open menu" onClick={() => menu.current?.showModal()} className="-mr-2 grid size-12 place-items-center rounded-xl lg:hidden">
          <Icon name="menu" className="size-7" />
        </button>
      </div>

      {/* A native dialog traps focus, closes on Escape and hides the page behind it from screen readers. */}
      <dialog ref={menu} aria-label="Menu" className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-teal text-white">
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-18 shrink-0 items-center justify-between">
            <span className="text-xl font-extrabold tracking-tight">{logo}</span>
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-2 grid size-12 place-items-center rounded-xl">
              <Icon name="close" className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-between gap-8 pb-8 pt-4">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.href} className="animate-up border-b border-white/15" style={{ animationDelay: `${60 + i * 55}ms` }}>
                  <Link href={n.href} onClick={close} className="flex items-center justify-between py-4 text-3xl font-bold tracking-tight">
                    {n.label}
                    <Icon name="arrow" className="size-6 text-mint-deep" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="animate-up" style={{ animationDelay: "360ms" }} onClick={close}>
              <CtaLink location="mobile_menu" look="btn-mint" className="w-full" />
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
