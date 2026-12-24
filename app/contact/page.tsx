import ContactForm from "@/components/contact-form";
import Copy from "@/components/copy";
import CtaLink from "@/components/cta-link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contact", "Send BlueBerry Marketing a message, or start with a Free Marketing Growth Audit.", "/contact");

export default function ContactPage() {
  return (
    <div className="section wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="h2">Talk to our team</h1>
        <p className="mt-5 max-w-[48ch] text-lg text-slate">
          Have a question? Send us a message. If you want a review of your marketing, the free audit is the quickest way to start.
        </p>
        <CtaLink location="contact" className="mt-7 px-6 py-3.5" />
        <div className="mt-10 grid gap-3">
          <p><Copy>[Client email here]</Copy></p>
          <p><Copy>[Client phone here]</Copy></p>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
