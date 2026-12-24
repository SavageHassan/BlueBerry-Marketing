"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { GOALS } from "@/lib/audit-options";

/** Hero shortcut: answering here opens the audit with the goal already chosen. */
export default function GoalPicker() {
  return (
    <div className="rounded-3xl bg-white p-6 text-ink sm:p-8">
      <h2 className="font-display text-2xl font-bold leading-tight">What do you want most right now?</h2>
      <p className="mt-2 text-slate">Pick one to start your audit.</p>
      <ul className="mt-6 grid gap-3">
        {GOALS.map((g) => (
          <li key={g}>
            <Link
              href={`/audit?goal=${encodeURIComponent(g)}`}
              onClick={() => track("cta_click", { location: "hero_goal", goal: g })}
              className="flex items-center justify-between rounded-xl border-[1.5px] border-[#7787ad] px-5 py-3.5 text-lg font-medium transition-colors hover:border-blue hover:bg-blue hover:text-white"
            >
              {g === "Other" ? "Something else" : g}
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9h12M10 4l5 5-5 5" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
