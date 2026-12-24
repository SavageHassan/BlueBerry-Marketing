import Link from "next/link";
import CtaLink from "@/components/cta-link";
import PageHeader from "@/components/page-header";
import SuccessMark from "@/components/success-mark";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Thank you", "Your details have been received.", "/thank-you");

export default function ThankYouPage() {
  return (
    <>
      <PageHeader overlap>
        <SuccessMark />
        <h1 className="h1 mt-6 max-w-[16ch] text-white">Thank you. We have your details.</h1>
      </PageHeader>
      <div className="wrap relative -mt-40 pb-20 lg:pb-28">
        <div className="card grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <p className="lede">
            If you sent a message, we will reply by email. If you joined the newsletter, look out for the next issue.
          </p>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Have you had your free audit yet?</h2>
            <p className="mt-2">It takes seven short steps.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
              <CtaLink location="thank_you" className="max-sm:w-full" />
              <Link href="/" className="underline-grow py-2 font-bold text-green">Back to the homepage</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
