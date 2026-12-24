import Link from "next/link";
import NewsletterForm from "./newsletter-form";
import { NAV } from "@/lib/nav";
import { AIML_URL, SITE_NAME } from "@/lib/site";

const link = "inline-block py-1.5 text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline";

export default function Footer() {
  return (
    <footer className="bg-teal text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
        <nav aria-label="Footer">
          <h2 className="h3 text-white">{SITE_NAME}</h2>
          <ul className="mt-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>{n.label}</Link>
              </li>
            ))}
            <li>
              <a href={AIML_URL} className={link}>AI Marketing Labs</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="h3 text-white">Get in touch</h2>
          <ul className="mt-3">
            <li><Link href="/audit" className={link}>Start your free audit</Link></li>
            <li><Link href="/contact" className={link}>Send us a message</Link></li>
          </ul>
        </div>
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="h3 text-white">Newsletter</h2>
          <p className="mb-4 mt-3 max-w-[44ch] text-white/85">Marketing ideas for founders and small teams, by email.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/20 py-6 text-sm text-white/85">© 2026 {SITE_NAME}</p>
      </div>
    </footer>
  );
}
