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
        <Link href="/" onClick={() => setOpen(false)} className="text-xl font-bold tracking-tight text-green">
          BlueBerry <span className="font-medium text-teal">Marketing</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="font-medium text-teal decoration-2 underline-offset-8 hover:text-green-light hover:underline">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CtaLink location="header" className="py-2.5">
              Free growth audit
            </CtaLink>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
            className="rounded border border-edge px-4 py-2 font-semibold text-teal transition-colors hover:bg-mint lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="wrap py-3" onClick={() => setOpen(false)}>
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block py-3 text-lg font-medium text-teal">
                {n.label}
              </Link>
            </li>
          ))}
          <li className="py-3 sm:hidden">
            <CtaLink location="mobile_menu" className="w-full" />
          </li>
        </ul>
      </nav>
    </header>
  );
}
