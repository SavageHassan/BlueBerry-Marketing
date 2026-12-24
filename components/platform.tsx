import Image, { type StaticImageData } from "next/image";
import CountUp from "./count-up";
import Icon, { type IconName } from "./icon";
import { Reveal } from "./motion";
import PlatformMarquee from "./platform-marquee";
import { GlowSection } from "./pointer";
import calendar from "@/public/platform/calendar.webp";
import captions from "@/public/platform/captions.webp";
import publish from "@/public/platform/publish.webp";
import queue from "@/public/platform/queue.webp";
import { AIML_URL } from "@/lib/site";

const FEATURES: { icon: IconName; title: string; text: string; image: StaticImageData; alt: string; wide?: true }[] = [
  { icon: "calendar", title: "One content calendar", text: "See and rearrange everything that is going live, by drag and drop.", image: calendar, alt: "Month view with scheduled posts on each day", wide: true },
  { icon: "captions", title: "AI-powered captions", text: "Captions drafted for each platform in your own brand voice.", image: captions, alt: "Caption generator with a version of the post for each network" },
  { icon: "clock", title: "Smart scheduling", text: "Set time slots for each account and queued posts publish on their own.", image: queue, alt: "Weekly queue with morning, afternoon and evening slots" },
  { icon: "send", title: "Publish everywhere", text: "One post goes out to LinkedIn, Instagram, TikTok, X and more.", image: publish, alt: "One post being sent to several social accounts at once", wide: true },
];

export default function Platform({ text }: { text: string }) {
  return (
    <GlowSection id="platform" className="section overflow-hidden">
      <div className="wrap">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="h1 text-white">
            <span className="text-mint-deep">AI Marketing Labs</span> is the engine behind the work
          </h2>
          <p className="lede mx-auto mt-6 max-w-[58ch] text-white/85">{text}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 flex flex-wrap justify-center gap-3">
          {[
            { to: 1000, label: "lifelike avatars" },
            { to: 50, label: "languages supported" },
          ].map((s) => (
            <p key={s.label} className="flex items-baseline gap-2.5 rounded-xl border border-white/15 bg-white/6 px-5 py-3 text-white/85">
              <strong className="text-2xl font-extrabold tracking-tight text-white"><CountUp to={s.to} suffix="+" /></strong>
              {s.label}
            </p>
          ))}
        </Reveal>

        <ul className="mt-12 grid gap-5 lg:grid-cols-12">
          {FEATURES.map((f, i) => (
            <li key={f.title} className={f.wide ? "lg:col-span-7" : "lg:col-span-5"}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <div className="group glow-border flex h-full flex-col rounded-2xl border border-white/12 bg-[#1a3034]">
                  <div className="p-6 sm:p-8 sm:pb-7">
                    <h3 className="h3 flex items-center gap-3 text-white">
                      <Icon name={f.icon} className="size-6 text-mint-deep" />
                      {f.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-white/80">{f.text}</p>
                  </div>
                  <div className="mt-auto h-56 overflow-hidden rounded-b-2xl pl-6 sm:h-72 sm:pl-8">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, 92vw"
                      className="h-full w-full rounded-tl-xl object-cover object-left-top transition-transform duration-700 ease-out-soft group-hover:-translate-x-1.5 group-hover:-translate-y-1.5"
                    />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Reveal className="mt-14"><PlatformMarquee /></Reveal>
      <Reveal className="mt-10 text-center">
        <a href={AIML_URL} className="underline-grow inline-flex items-center gap-2 py-2 text-lg font-bold text-white">
          Visit AI Marketing Labs <Icon name="arrow" className="size-5" />
        </a>
      </Reveal>
    </GlowSection>
  );
}
