import Link from "next/link";
import CtaLink from "@/components/cta-link";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Thank you", "Your details have been received.", "/thank-you");

export default function ThankYouPage() {
  return (
    <div className="mint-fade">
      <div className="section wrap max-w-3xl">
        <span className="grid size-14 place-items-center rounded-full bg-green text-white">
          <Icon name="check" className="size-7" />
        </span>
        <h1 className="h2 mt-6">Thank you. We have your details.</h1>
        <p className="mt-4 text-lg">
          If you sent a message, we will reply by email. If you joined the newsletter, look out for the next issue.
        </p>
        <p className="mt-3 text-lg">Have you had your free audit yet? It takes seven short steps.</p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <CtaLink location="thank_you" />
          <Link href="/" className="font-semibold text-green underline underline-offset-4 hover:text-green-light">Back to the homepage</Link>
        </div>
      </div>
    </div>
  );
}
