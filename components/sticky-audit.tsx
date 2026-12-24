"use client";

import { useEffect, useState } from "react";
import CtaLink from "./cta-link";

/** Phone-only audit button. Shows between the end of the hero and the closing band. */
export default function StickyAudit() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    const closing = document.querySelector("[data-closing]");
    const update = () =>
      setShow(!!hero && !!closing && hero.getBoundingClientRect().bottom < 0 && closing.getBoundingClientRect().top > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/90 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg transition-transform duration-500 ease-out-soft lg:hidden ${show ? "" : "translate-y-full"}`}
    >
      <CtaLink location="sticky_mobile" className="w-full">Get my free audit</CtaLink>
    </div>
  );
}
