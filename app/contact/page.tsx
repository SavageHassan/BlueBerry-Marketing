import ContactForm from "@/components/contact-form";
import CtaLink from "@/components/cta-link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contact", "Send BlueBerry Marketing a message, or start with a Free Marketing Growth Audit.", "/contact");

export default function ContactPage() {
  return (
    <div className="mint-fade">
      <div className="section wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h1 className="h2">Talk to our team</h1>
          <p className="mt-4 max-w-[48ch] text-lg">
            Have a question about our services or your marketing? Send us a message and we will reply by email.
          </p>
          <div className="mt-8 border-l-3 border-green pl-6">
            <h2 className="h3">Want a review of your marketing?</h2>
            <p className="mt-1.5 max-w-[44ch]">The free audit is the quickest way to start. It takes seven short steps.</p>
            <CtaLink location="contact" className="mt-5">Start the free audit</CtaLink>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
