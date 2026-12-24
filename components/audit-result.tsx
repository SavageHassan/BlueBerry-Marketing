"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Icon from "./icon";
import NewsletterForm from "./newsletter-form";
import type { Tier } from "@/lib/audit-options";

const NEXT: Record<Tier, string[]> = {
  hot: ["Pick a time for your audit call below.", "We review your answers before we speak.", "On the call, we walk you through what we found and what to do first."],
  warm: ["We review your answers and your current marketing.", "We email you the audit with recommended next steps.", "If it looks like a fit, we suggest a time to talk it through."],
  nurture: ["We review your answers and your current marketing.", "We email you the audit with ideas you can use right away.", "When you are ready to start, reply to that email and we will pick it up from there."],
};

export default function AuditResult({ tier, name, email }: { tier: Tier; name: string; email: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mint-fade" data-tier={tier}>
     <div className="wrap max-w-4xl py-10 md:py-16">
      <span className="mb-6 grid size-14 place-items-center rounded-full bg-green text-white">
        <Icon name="check" className="size-7" />
      </span>
      <h1 ref={heading} tabIndex={-1} className="h2 break-words outline-none">
        Thank you, {name}. Your answers are in.
      </h1>
      <h2 className="h3 mt-8">What happens next</h2>
      <ol className="mt-4 grid list-decimal gap-2 pl-6 text-lg marker:font-semibold marker:text-green">
        {NEXT[tier].map((t) => <li key={t}>{t}</li>)}
      </ol>

      {tier === "hot" && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight">Book your audit call</h2>
          {/* Replace this panel with the AI Marketing Labs calendar embed. */}
          <div className="mt-5 grid overflow-hidden rounded-lg border border-line bg-white shadow-[0_24px_60px_-34px_rgb(18_36_40/0.4)] md:grid-cols-[1fr_1.3fr]">
            <div className="bg-teal p-7 text-white">
              <Icon name="calendar" className="size-9 text-mint-deep" />
              <h3 className="h3 mt-4 text-white">AI Marketing Labs booking calendar</h3>
              <p className="mt-2 text-white/85">Available times will open here, so you can choose one that suits you.</p>
            </div>
            <div aria-hidden className="grid grid-cols-7 content-center gap-2 p-7">
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className={`aspect-square rounded ${i % 7 > 4 ? "bg-mint/60" : "bg-line"}`} />
              ))}
            </div>
          </div>
        </section>
      )}

      {tier === "warm" && (
        <section className="mt-10 rounded-lg border border-line bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold tracking-tight">While you wait</h2>
          <p className="mt-2 text-lg">See how we use ghostwriting and video to bring in leads on LinkedIn.</p>
          <Link href="/services/linkedin-lead-generation" className="btn btn-green mt-6">
            See LinkedIn Lead Generation
          </Link>
        </section>
      )}

      {tier === "nurture" && (
        <section className="mt-10 rounded-lg bg-green p-7 text-white md:p-9">
          <h2 className="text-2xl font-bold tracking-tight text-white">Keep learning in the meantime</h2>
          <p className="mb-6 mt-2 text-lg">Get marketing ideas for founders and small teams by email.</p>
          <NewsletterForm defaultEmail={email} />
        </section>
      )}
     </div>
    </div>
  );
}
