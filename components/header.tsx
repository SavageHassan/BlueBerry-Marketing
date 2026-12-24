"use client";

import Link from "next/link";
import { useState } from "react";
import CtaLink from "./cta-link";
import { NAV } from "@/lib/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-xl font-extrabold tracking-tight text-blue">
          BlueBerry <span className="font-medium text-ink">Marketing</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-base hover:text-blue hover:underline hover:underline-offset-4">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CtaLink location="header" className="px-5 py-2.5 text-base">
              Free growth audit
            </CtaLink>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="rounded-full border border-line px-4 py-2.5 text-base font-medium lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="wrap py-3" onClick={() => setOpen(false)}>
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block py-3 text-lg">
                {n.label}
              </Link>
            </li>
          ))}
          <li className="py-3 sm:hidden">
            <CtaLink location="mobile_menu" className="w-full px-6 py-3.5" />
          </li>
        </ul>
      </nav>
    </header>
  );
}
