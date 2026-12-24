import AuditBand from "@/components/audit-band";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import GoalPicker from "@/components/goal-picker";
import Icon, { type IconName } from "@/components/icon";
import { Reveal } from "@/components/motion";
import Platform from "@/components/platform";
import ServiceCard from "@/components/service-card";
import Shapes from "@/components/shapes";
import Steps from "@/components/steps";
import { SERVICES } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI-powered marketing and LinkedIn lead generation",
  "Ghostwriting, video and AI-powered scheduling that bring in qualified leads. Start with a Free Marketing Growth Audit.",
  "/",
);

const HELP: { icon: IconName; title: string; text: string }[] = [
  { icon: "megaphone", title: "We make you the authority", text: "Ghostwritten posts and video that show your audience what you know, in your own voice." },
  { icon: "target", title: "We reach the right people", text: "Content and outreach aimed at the decision makers you want to work with." },
  { icon: "team", title: "We work as part of your team", text: "We learn how your business runs, so our services line up with your goals." },
];

const WHY = [
  { title: "Writing and video, together", text: "Each does a different job. Posts build your authority week by week, and video lets buyers get to know you." },
  { title: "Decision makers first", text: "We work out who can say yes, then shape the content around what matters to them." },
  { title: "A partner for the long term", text: "We go the extra mile to understand your business, and we stay involved after the first campaign." },
];

const PROCESS = [
  { title: "Audit", text: "You answer a short questionnaire. We review your goals, channels and current marketing." },
  { title: "Strategy", text: "We define the objectives with you and set out the content and outreach plan to reach them." },
  { title: "Growth", text: "We create, publish and measure, then keep adjusting as we learn what brings in leads." },
];

const FAQ = [
  { q: "What is the Free Marketing Growth Audit?", a: "A review of where your marketing stands today, based on your answers about your business, goals, channels and biggest challenge. It ends with recommended next steps." },
  { q: "Is it really free?", a: "Yes. The audit costs nothing and you do not have to buy anything afterwards." },
  { q: "What happens after I submit my answers?", a: "We review what you sent and follow up by email. If you look ready to start soon, you can also pick a time for a call straight away." },
  { q: "Who do you work with?", a: "Entrepreneurs, small business owners and founders who want a steady way to turn their expertise into leads." },
  { q: "How much do your services cost?", a: "It depends on how much content and outreach you need, and the audit helps us recommend a fit." },
];

export default function Home() {
  return (
    <>
      <section className="mint-fade relative isolate overflow-hidden">
        <Shapes />
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1">AI-powered marketing that brings in qualified leads</h1>
            <p className="mt-5 max-w-[48ch] text-lg text-[#56605e] lg:text-xl lg:leading-relaxed">
              We use ghostwriting, video and our own AI platform to make you the authority in your space, so the right
              buyers come to you.
            </p>
            <CtaLink location="hero" className="mt-8 text-lg" />
          </div>
          <GoalPicker />
        </div>
      </section>

      <section className="section wrap">
        <Reveal>
          <h2 className="h2">More than a marketing agency</h2>
        </Reveal>
        <ul className="mt-9 grid gap-8 md:grid-cols-3">
          {HELP.map((h, i) => (
            <li key={h.title}>
              <Reveal delay={i * 0.1}>
                <Icon name={h.icon} className="size-9 text-indigo" />
                <h3 className="h3 mt-4">{h.title}</h3>
                <p className="mt-2 max-w-[42ch]">{h.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="section mint-fade">
        <div className="wrap">
          <Reveal>
            <h2 className="h2 max-w-[22ch]">Services built around winning the conversation</h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="md:max-lg:last:odd:col-span-2">
                <Reveal delay={(i % 3) * 0.1} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Platform text="BlueBerry's own platform keeps strategy, creation and publishing in one place. It handles the scheduling and repetition, so our team can spend its time on ideas, scripts and your buyers." />

      <Steps title="From first answer to steady growth" steps={PROCESS} />

      <section className="section mint-fade">
        <Reveal className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="h2">Why BlueBerry</h2>
            <p className="mt-4 max-w-[44ch] text-lg text-[#56605e]">
              We believe every entrepreneur, small business owner and founder deserves marketing that moves the business
              forward.
            </p>
            <CtaLink location="why" className="mt-7">Start with a free audit</CtaLink>
          </div>
          <dl className="grid gap-6">
            {WHY.map((w) => (
              <div key={w.title} className="border-l-3 border-green pl-6">
                <dt className="h3 text-teal">{w.title}</dt>
                <dd className="mt-1.5">{w.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <Faq items={FAQ} />
      <AuditBand location="home_band" />
    </>
  );
}
