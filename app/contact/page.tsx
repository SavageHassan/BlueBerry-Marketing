import ContactForm from "@/components/contact-form";
import CtaLink from "@/components/cta-link";
import PageHeader from "@/components/page-header";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contact", "Send BlueBerry Marketing a message, or start with a Free Marketing Growth Audit.", "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader overlap>
        <h1 className="display text-white">Talk to our team</h1>
        <p className="lede mt-5 max-w-[46ch] text-white/90">
          Have a question about our services or your marketing? Send us a message and we will reply by email.
        </p>
      </PageHeader>
      <div className="wrap relative -mt-40 grid items-start gap-5 pb-20 lg:grid-cols-[1.6fr_1fr] lg:pb-28">
        <ContactForm />
        <aside className="rounded-2xl bg-green p-7 text-white shadow-[0_30px_70px_-45px_rgb(18_36_40/0.8)] sm:p-9">
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white">Want a review of your marketing?</h2>
          <p className="mt-3 text-white/90">The free audit is the quickest way to start. It takes seven short steps.</p>
          <CtaLink location="contact" look="btn-mint" className="mt-7 w-full">Start the free audit</CtaLink>
        </aside>
      </div>
    </>
  );
}
