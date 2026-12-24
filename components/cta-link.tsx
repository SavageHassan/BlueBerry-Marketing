"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { AUDIT_CTA } from "@/lib/site";

/** The audit button. `location` tells GA4 which one was clicked. Use `btn-white` on dark backgrounds. */
export default function CtaLink({
  location,
  look = "btn-green",
  children = AUDIT_CTA,
  className = "",
}: {
  location: string;
  look?: "btn-green" | "btn-white";
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href="/audit" onClick={() => track("cta_click", { location })} className={`btn ${look} ${className}`}>
      {children}
    </Link>
  );
}
