import Image from "next/image";
import dashboard from "@/public/ai-marketing-labs-dashboard.png";
import { AIML_URL } from "@/lib/site";

const FEATURES = [
  { title: "One content calendar", text: "See and rearrange everything that is going live, by drag and drop." },
  { title: "AI-powered captions", text: "Captions drafted for each platform in your own brand voice." },
  { title: "Smart scheduling", text: "Set time slots for each account and queued posts publish on their own." },
  { title: "Publish everywhere", text: "One post goes out to LinkedIn, Instagram, TikTok, X and more." },
];

export default function Platform({ text }: { text: string }) {
  return (
    <section id="platform" className="section bg-coal text-white">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="h2">
            <span className="text-ember">AI Marketing Labs</span> is the engine behind the work
          </h2>
          <p className="max-w-[56ch] text-lg text-white/85">{text}</p>
        </div>
        <figure className="mt-12">
          <Image
            src={dashboard}
            alt="AI Marketing Labs dashboard with upcoming scheduled posts and connected social platforms"
            sizes="(min-width: 1216px) 1136px, 92vw"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-3 text-base text-white/75">
            Product image from aimarketinglabs.com. The figures shown are sample data.
          </figcaption>
        </figure>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title}>
              <h3 className="font-display text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-white/80">{f.text}</p>
            </li>
          ))}
        </ul>
        <a href={AIML_URL} className="mt-12 inline-block rounded-full bg-ember px-6 py-3.5 font-semibold text-coal transition-colors hover:bg-white">
          Visit AI Marketing Labs
        </a>
      </div>
    </section>
  );
}
