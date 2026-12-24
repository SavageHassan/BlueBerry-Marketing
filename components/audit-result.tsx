"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Icon from "./icon";
import NewsletterForm from "./newsletter-form";
import PageHeader from "./page-header";
import SuccessMark from "./success-mark";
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
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div data-tier={tier}>
      <PageHeader overlap>
        <SuccessMark />
        <h1 ref={heading} tabIndex={-1} className="h1 mt-6 max-w-[18ch] break-words text-white outline-none">
          Thank you, {name}. Your answers are in.
        </h1>
      </PageHeader>

      <div className="wrap relative -mt-40 grid items-start gap-5 pb-20 lg:grid-cols-[1fr_1.35fr] lg:pb-28">
        <section className="card animate-up p-7 sm:p-9" style={{ animationDelay: "0.2s" }}>
          <h2 className="h3">What happens next</h2>
          <ol className="mt-6 grid gap-6">
            {NEXT[tier].map((t, i) => (
              <li key={t} className="flex animate-up gap-4" style={{ animationDelay: `${0.35 + i * 0.1}s` }}>
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-mint font-extrabold text-green">{i + 1}</span>
                <span className="pt-1">{t}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="animate-up" style={{ animationDelay: "0.3s" }}>
          {tier === "hot" && (
            <section className="card overflow-hidden">
              <div className="p-7 sm:p-9">
                <h2 className="text-3xl font-extrabold tracking-tight">Book your audit call</h2>
              </div>
              {/* Replace this panel with the AI Marketing Labs calendar embed. */}
              <div className="grid border-t border-line md:grid-cols-2">
                <div className="bg-teal p-7 text-white sm:p-9">
                  <Icon name="calendar" className="size-9 text-mint-deep" />
                  <h3 className="h3 mt-4 text-white">AI Marketing Labs booking calendar</h3>
                  <p className="mt-2 text-white/85">Available times will open here, so you can choose one that suits you.</p>
                </div>
                <div aria-hidden className="grid grid-cols-7 content-center gap-2 p-7 sm:p-9">
                  {Array.from({ length: 28 }, (_, i) => (
                    <span key={i} className={`aspect-square rounded-md ${i % 7 > 4 ? "bg-mint" : "bg-line"}`} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {tier === "warm" && (
            <section className="card p-7 sm:p-9">
              <h2 className="text-3xl font-extrabold tracking-tight">While you wait</h2>
              <p className="lede mt-3">See how we use ghostwriting and video to bring in leads on LinkedIn.</p>
              <Link href="/services/linkedin-lead-generation" className="btn lift btn-green mt-7">See LinkedIn Lead Generation</Link>
            </section>
          )}

          {tier === "nurture" && (
            <section className="rounded-2xl bg-green p-7 text-white shadow-[0_30px_70px_-45px_rgb(18_36_40/0.8)] sm:p-9">
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Keep learning in the meantime</h2>
              <p className="lede mb-7 mt-3">Get marketing ideas for founders and small teams by email.</p>
              <NewsletterForm defaultEmail={email} />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
