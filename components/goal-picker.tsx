"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { GOALS } from "@/lib/audit-options";
import Icon from "./icon";

/** Hero shortcut: answering here opens the audit with the goal already chosen. */
export default function GoalPicker() {
  return (
    <div className="animate-rise rounded-lg border border-line bg-white p-6 shadow-[0_24px_60px_-28px_rgb(18_36_40/0.4)] sm:p-8">
      <h2 className="text-2xl font-bold leading-tight tracking-tight">What do you want most right now?</h2>
      <p className="mt-2">Pick one to start your audit.</p>
      <ul className="mt-6 grid gap-3">
        {GOALS.map((g) => (
          <li key={g}>
            <Link
              href={`/audit?goal=${encodeURIComponent(g)}`}
              onClick={() => track("cta_click", { location: "hero_goal", goal: g })}
              className="group flex items-center justify-between rounded border-[1.5px] border-edge px-5 py-3.5 text-lg font-semibold text-teal transition-colors hover:border-green hover:bg-green hover:text-white"
            >
              {g === "Other" ? "Something else" : g}
              <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
