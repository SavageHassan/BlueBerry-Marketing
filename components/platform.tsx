import Image from "next/image";
import Icon, { type IconName } from "./icon";
import { Reveal } from "./motion";
import dashboard from "@/public/ai-marketing-labs-dashboard.png";
import { AIML_URL } from "@/lib/site";

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "One content calendar", text: "See and rearrange everything that is going live, by drag and drop." },
  { icon: "sparkle", title: "AI-powered captions", text: "Captions drafted for each platform in your own brand voice." },
  { icon: "clock", title: "Smart scheduling", text: "Set time slots for each account and queued posts publish on their own." },
  { icon: "share", title: "Publish everywhere", text: "One post goes out to LinkedIn, Instagram, TikTok, X and more." },
];

export default function Platform({ text }: { text: string }) {
  return (
    <section id="platform" className="section bg-teal text-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal>
          <h2 className="h2 text-white">
            <span className="text-mint-deep">AI Marketing Labs</span> is the engine behind the work
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg text-white/85">{text}</p>
          <a href={AIML_URL} className="btn btn-white mt-7">Visit AI Marketing Labs</a>
        </Reveal>
        <Reveal delay={0.1}>
          <Image
            src={dashboard}
            alt="AI Marketing Labs dashboard with upcoming scheduled posts and connected social platforms"
            sizes="(min-width: 1216px) 630px, (min-width: 1024px) 53vw, 92vw"
            className="h-auto w-full rounded-lg ring-6 ring-white/10"
          />
        </Reveal>
      </div>
      <ul className="wrap mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <li key={f.title}>
            <Reveal delay={i * 0.08}>
              <Icon name={f.icon} className="size-7 text-mint-deep" />
              <h3 className="h3 mt-3 text-white">{f.title}</h3>
              <p className="mt-1.5 text-white/80">{f.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
