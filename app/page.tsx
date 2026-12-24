import { Suspense } from "react";
import AuditBand from "@/components/audit-band";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import GoalPicker from "@/components/goal-picker";
import HeroDashboard from "@/components/hero-dashboard";
import Icon, { type IconName } from "@/components/icon";
import { Reveal } from "@/components/motion";
import Platform from "@/components/platform";
import { GlowSection, Tilt } from "@/components/pointer";
import Process from "@/components/process";
import ServiceCard from "@/components/service-card";
import StickyAudit from "@/components/sticky-audit";
import Stripes from "@/components/stripes";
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

const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "pen", title: "Writing and video, together", text: "Each does a different job. Posts build your authority week by week, and video lets buyers get to know you." },
  { icon: "search", title: "Decision makers first", text: "We work out who can say yes, then shape the content around what matters to them." },
  { icon: "handshake", title: "A partner for the long term", text: "We go the extra mile to understand your business, and we stay involved after the first campaign." },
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

const HEADLINE = "AI-powered marketing that brings in qualified leads";

export default function Home() {
  return (
    <>
      <section data-hero className="relative isolate -mt-18 text-white">
        <Stripes light="[--light:22rem] lg:[--light:46rem]" />
        <div className="wrap grid items-center gap-10 pt-30 lg:grid-cols-[1.55fr_1fr] lg:gap-14 lg:pt-32">
          <div>
            <h1 className="display text-white">
              {HEADLINE.split(" ").map((w, i) => (
                <span key={i}>
                  <span className="inline-block animate-word" style={{ animationDelay: `${i * 60}ms` }}>{w}</span>{" "}
                </span>
              ))}
            </h1>
            <p className="lede mt-6 max-w-[46ch] animate-up text-white/90" style={{ animationDelay: "0.35s" }}>
              We use ghostwriting, video and our own AI platform to make you the authority in your space, so the right
              buyers come to you.
            </p>
            <div className="mt-8 animate-up" style={{ animationDelay: "0.55s" }}>
              <CtaLink location="hero" look="btn-mint" className="text-lg max-sm:w-full lg:px-8" />
            </div>
          </div>
          <GoalPicker />
        </div>
        <div className="overflow-x-clip px-4 pt-12 lg:pt-10">
          <div className="relative -mb-24 lg:-mb-44"><HeroDashboard /></div>
        </div>
      </section>

      {/* Each boundary lets React start that section on its own, so a long page never blocks a tap. */}
      <Suspense>
        <section className="mint-fade">
          <div className="wrap grid gap-10 pb-20 pt-44 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:pb-28 lg:pt-72">
            <Reveal>
              <h2 className="h2 max-w-[11ch] lg:sticky lg:top-28">More than a marketing agency</h2>
            </Reveal>
            <ul className="grid">
              {HELP.map((h, i) => (
                <li key={h.title} className="border-t border-line first:border-t-0">
                  <Reveal delay={i * 0.08} className={`flex gap-5 py-8 sm:gap-8 ${i === 0 ? "lg:pt-0" : ""}`}>
                    <Icon name={h.icon} className="mt-0.5 size-8 text-indigo" />
                    <div>
                      <h3 className="text-2xl font-extrabold leading-tight tracking-tight">{h.title}</h3>
                      <p className="mt-2 max-w-[46ch]">{h.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Suspense>

      <Suspense>
        <section id="services" className="wrap scroll-mt-20 pb-20 lg:pb-30">
          <Reveal>
            <h2 className="h2 max-w-[18ch]">Services built around winning the conversation</h2>
          </Reveal>
          {/* The first service gets the large card. Any added after the third line up in pairs below. */}
          <ul className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className={i === 0 ? "lg:col-span-7 lg:row-span-2" : i < 3 ? "lg:col-span-5" : "lg:col-span-6"}>
                <Reveal delay={Math.min(i, 2) * 0.1} className="h-full"><ServiceCard service={s} feature={i === 0} /></Reveal>
              </li>
            ))}
          </ul>
        </section>
      </Suspense>

      <Suspense>
        <Platform text="BlueBerry's own platform keeps strategy, creation and publishing in one place. It handles the scheduling and repetition, so our team can spend its time on ideas, scripts and your buyers." />
      </Suspense>

      <Suspense>
        <Process title="From first answer to steady growth" steps={PROCESS} />
      </Suspense>

      <Suspense>
        <GlowSection className="section overflow-hidden">
          <div className="wrap">
            <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
              <h2 className="h1 text-white">Why BlueBerry</h2>
              <p className="lede max-w-[46ch] text-white/85">
                We believe every entrepreneur, small business owner and founder deserves marketing that moves the business
                forward.
              </p>
            </Reveal>
            <ul className="mt-12 grid gap-5 md:grid-cols-6 lg:mt-16">
              {WHY.map((w, i) => (
                <li key={w.title} className={i === 0 ? "md:col-span-6 lg:col-span-6" : "md:col-span-3"}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <Tilt className="h-full">
                      <div className={`flex h-full flex-col gap-10 rounded-2xl p-7 sm:p-9 ${i === 0 ? "bg-mint-deep text-teal lg:flex-row lg:items-end lg:justify-between lg:p-12" : "border border-white/12 bg-[#1a3034] text-white/85"}`}>
                        <Icon name={w.icon} className={i === 0 ? "size-12 lg:order-2 lg:size-28" : "size-10 text-mint-deep"} />
                        <div className="mt-auto">
                          <h3 className={`font-extrabold leading-tight tracking-tight ${i === 0 ? "text-3xl lg:text-4xl" : "text-2xl text-white"}`}>{w.title}</h3>
                          <p className={`mt-3 max-w-[48ch] ${i === 0 ? "lede" : ""}`}>{w.text}</p>
                        </div>
                      </div>
                    </Tilt>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </GlowSection>
      </Suspense>

      <Suspense>
        <Faq items={FAQ} />
      </Suspense>
      <Suspense>
        <AuditBand location="home_band" />
      </Suspense>
      <StickyAudit />
    </>
  );
}
