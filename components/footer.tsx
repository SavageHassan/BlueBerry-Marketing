import Link from "next/link";
import Copy from "./copy";
import NewsletterForm from "./newsletter-form";
import { NAV } from "@/lib/nav";
import { AIML_URL, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
        <nav aria-label="Footer">
          <h2 className="font-display text-xl font-bold">{SITE_NAME}</h2>
          <ul className="mt-4">
            {[...NAV, { href: "/audit", label: "Free growth audit" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={AIML_URL} className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                AI Marketing Labs
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl font-bold">Contact</h2>
          <address className="mt-4 grid gap-3 not-italic">
            <p><Copy>[Client email here]</Copy></p>
            <p><Copy>[Client phone here]</Copy></p>
            <p><Copy>[Client address here]</Copy></p>
            <p><Copy>[Client social links here]</Copy></p>
          </address>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold">Newsletter</h2>
          <p className="mb-5 mt-4 max-w-[44ch]">Marketing ideas for founders and small teams, by email.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 py-6 text-base">
          <p>© 2026 {SITE_NAME}</p>
          <p><Copy>[Client privacy policy and terms links here]</Copy></p>
        </div>
      </div>
    </footer>
  );
}
