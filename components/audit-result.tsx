"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Copy from "./copy";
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
    <div className="wrap max-w-4xl py-12 md:py-20" data-tier={tier}>
      <h1 ref={heading} tabIndex={-1} className="h2 break-words outline-none">
        Thank you, {name}. Your answers are in.
      </h1>
      <h2 className="mt-10 font-display text-2xl font-bold">What happens next</h2>
      <ol className="mt-4 grid list-decimal gap-2 pl-6 text-lg text-slate marker:font-semibold marker:text-blue">
        {NEXT[tier].map((t) => <li key={t}>{t}</li>)}
      </ol>
      <p className="mt-4 text-lg text-slate">
        <Copy>[Client to confirm how quickly audits are returned]</Copy>
      </p>

      {tier === "hot" && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Book your audit call</h2>
          <div className="mt-5 grid min-h-80 place-items-center rounded-2xl border-2 border-dashed border-[#7787ad] bg-mist p-8 text-center text-xl font-semibold">
            AI Marketing Labs booking calendar
          </div>
        </section>
      )}

      {tier === "warm" && (
        <section className="mt-12 rounded-2xl bg-mist p-7 md:p-9">
          <h2 className="font-display text-2xl font-bold">While you wait</h2>
          <p className="mt-2 text-lg text-slate">See how we use ghostwriting and video to bring in leads on LinkedIn.</p>
          <Link href="/services/linkedin-lead-generation" className="mt-6 inline-block rounded-full bg-blue px-6 py-3.5 font-semibold text-white transition-colors hover:bg-blue-deep">
            See LinkedIn Lead Generation
          </Link>
        </section>
      )}

      {tier === "nurture" && (
        <section className="mt-12 rounded-2xl bg-blue p-7 text-white md:p-9">
          <h2 className="font-display text-2xl font-bold">Keep learning in the meantime</h2>
          <p className="mb-6 mt-2 text-lg">Get marketing ideas for founders and small teams by email.</p>
          <NewsletterForm defaultEmail={email} />
          <p className="mt-4"><Copy>[Client guides and resources links here]</Copy></p>
        </section>
      )}
    </div>
  );
}
