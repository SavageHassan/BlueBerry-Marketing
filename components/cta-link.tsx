"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { AUDIT_CTA } from "@/lib/site";

const looks = {
  lime: "bg-lime text-ink hover:bg-white",
  blue: "bg-blue text-white hover:bg-blue-deep",
};

/** The audit button. `location` tells GA4 which one was clicked. */
export default function CtaLink({
  location,
  look = "blue",
  children = AUDIT_CTA,
  className = "px-6 py-3.5",
}: {
  location: string;
  look?: keyof typeof looks;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href="/audit"
      onClick={() => track("cta_click", { location })}
      className={`inline-block rounded-full text-center font-semibold leading-snug transition-colors ${looks[look]} ${className}`}
    >
      {children}
    </Link>
  );
}
