"use client";

import Link from "next/link";
import Icon from "./icon";
import { track } from "@/lib/analytics";
import { GOALS } from "@/lib/audit-options";

/** Hero shortcut: answering here opens the audit with the goal already chosen. */
export default function GoalPicker() {
  return (
    <div className="animate-up rounded-2xl border border-white/20 bg-[#0c191c]/55 p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] backdrop-blur-xl sm:p-7" style={{ animationDelay: "0.45s" }}>
      <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white">What do you want most right now?</h2>
      <p className="mt-1.5 text-white/85">Pick one to start your audit.</p>
      <ul className="mt-5 grid gap-2.5">
        {GOALS.map((g, i) => (
          <li key={g} className="animate-up" style={{ animationDelay: `${0.6 + i * 0.08}s` }}>
            <Link
              href={`/audit?goal=${encodeURIComponent(g)}`}
              onClick={() => track("cta_click", { location: "hero_goal", goal: g })}
              className="lift group flex min-h-14 items-center justify-between rounded-xl border border-white/20 bg-white/10 px-5 text-lg font-bold text-white hover:border-white hover:bg-white hover:text-teal"
            >
              {g === "Other" ? "Something else" : g}
              <Icon name="arrow" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
