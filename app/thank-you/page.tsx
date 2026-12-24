import Link from "next/link";
import CtaLink from "@/components/cta-link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Thank you", "Your details have been received.", "/thank-you");

export default function ThankYouPage() {
  return (
    <div className="section wrap max-w-3xl">
      <h1 className="h2">Thank you. We have your details.</h1>
      <p className="mt-5 text-lg text-slate">
        If you sent a message, we will reply by email. If you joined the newsletter, look out for the next issue.
      </p>
      <p className="mt-3 text-lg text-slate">Have you had your free audit yet? It takes a few short questions.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <CtaLink location="thank_you" />
        <Link href="/" className="font-semibold text-blue underline underline-offset-4">Back to the homepage</Link>
      </div>
    </div>
  );
}
