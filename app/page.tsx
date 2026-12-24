import Link from "next/link";
import AuditBand from "@/components/audit-band";
import Copy from "@/components/copy";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import GoalPicker from "@/components/goal-picker";
import Platform from "@/components/platform";
import Steps from "@/components/steps";
import { SERVICES } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI-powered marketing and LinkedIn lead generation",
  "Ghostwriting, video and AI-powered scheduling that bring in qualified leads. Start with a Free Marketing Growth Audit.",
  "/",
);

const HELP = [
  { title: "We make you the authority", text: "Ghostwritten posts and video that show your audience what you know, in your own voice." },
  { title: "We reach the right people", text: "Content and outreach aimed at the decision makers you want to work with." },
  { title: "We work as part of your team", text: "We learn how your business runs, so our services line up with your goals." },
];

const PROCESS = [
  { title: "Audit", text: "You answer a short questionnaire. We review your goals, channels and current marketing." },
  { title: "Strategy", text: "We define the objectives with you and set out the content and outreach plan to reach them." },
  { title: "Growth", text: "We create, publish and measure, then keep adjusting as we learn what brings in leads." },
];

const FAQ = [
  { q: "What is the Free Marketing Growth Audit?", a: "A review of where your marketing stands today, based on your answers about your business, goals, channels and biggest challenge. It ends with recommended next steps." },
  { q: "Is it really free?", a: "Yes. The audit costs nothing and you do not have to buy anything afterwards." },
  { q: "What happens after I submit my answers?", a: "We review what you sent and follow up by email. If you look ready to start soon, you can also pick a time for a call straight away. [Client to confirm how quickly audits are returned]" },
  { q: "Who do you work with?", a: "Entrepreneurs, small business owners and founders who want a steady way to turn their expertise into leads." },
  { q: "How much do your services cost?", a: "It depends on how much content and outreach you need, and the audit helps us recommend a fit. [Client to confirm current plans and pricing]" },
];

export default function Home() {
  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="font-display text-[clamp(2.5rem,1.6rem+4.2vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance">
              AI-powered marketing that brings in qualified leads
            </h1>
            <p className="mt-6 max-w-[46ch] text-xl leading-relaxed">
              We use ghostwriting, video and our own AI platform to make you the authority in your space, so the right
              buyers come to you.
            </p>
            <CtaLink location="hero" look="lime" className="mt-9 px-7 py-4 text-lg" />
          </div>
          <GoalPicker />
        </div>
      </section>

      <section className="section wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="h2">More than a marketing agency</h2>
        <dl className="grid gap-8">
          {HELP.map((h) => (
            <div key={h.title} className="grid gap-2 border-b border-line pb-8 last:border-0 last:pb-0 md:grid-cols-2 md:gap-8">
              <dt className="font-display text-2xl font-bold leading-tight">{h.title}</dt>
              <dd className="text-slate">{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="services" className="section bg-mist">
        <div className="wrap">
          <h2 className="h2 max-w-[22ch]">Services built around winning the conversation</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug} className="relative flex flex-col rounded-2xl bg-white p-7 transition-shadow hover:shadow-[0_10px_30px_-12px_rgb(4_69_175/0.35)]">
                <h3 className="font-display text-2xl font-bold leading-tight">
                  <Link href={`/services/${s.slug}`} className="text-blue after:absolute after:inset-0 after:rounded-2xl hover:underline hover:underline-offset-4">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-3 text-slate">{s.summary}</p>
                {s.unconfirmed && (
                  <p className="mt-4 text-base">
                    <Copy>[Client to confirm as a standalone service]</Copy>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Platform text="BlueBerry's own platform keeps strategy, creation and publishing in one place. It handles the scheduling and repetition, so our team can spend its time on ideas, scripts and your buyers." />

      <Steps title="From first answer to steady growth" steps={PROCESS} />

      <section className="section wrap">
        <h2 className="h2">What clients say</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="grid min-h-56 place-items-center rounded-2xl border-2 border-dashed border-[#7787ad] p-8 text-center text-lg lg:col-span-2">
            Client testimonials go here
          </div>
          <div className="grid min-h-40 place-items-center rounded-2xl border-2 border-dashed border-[#7787ad] p-8 text-center text-lg">
            Client logos go here
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <Faq items={FAQ} />
      </div>
      <AuditBand location="home_band" />
    </>
  );
}
