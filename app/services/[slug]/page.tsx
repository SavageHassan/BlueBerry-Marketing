import { notFound } from "next/navigation";
import AuditBand from "@/components/audit-band";
import Copy from "@/components/copy";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import Platform from "@/components/platform";
import Steps from "@/components/steps";
import { SERVICES, type Service } from "@/lib/services";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? pageMeta(s.name, s.summary, `/services/${slug}`) : {};
}

const TODO = "[Client copy here]";
const PLACEHOLDER: NonNullable<Service["detail"]> = {
  problemTitle: "The problem this service solves",
  problem: [TODO],
  included: [1, 2, 3].map((n) => ({ title: `Included item ${n}`, text: TODO })),
  process: [],
  platform: "This service runs on the same platform we use across all our client work.",
  faq: [1, 2, 3].map((n) => ({ q: `Question ${n} about this service`, a: TODO })),
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((x) => x.slug === slug);
  if (!service) notFound();
  const d = service.detail ?? PLACEHOLDER;

  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap py-16 lg:py-24">
          <h1 className="max-w-[16ch] font-display text-[clamp(2.5rem,1.6rem+4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            {service.name}
          </h1>
          <p className="mt-6 max-w-[54ch] text-xl leading-relaxed">{service.summary}</p>
          <CtaLink location={`service_hero_${slug}`} look="lime" className="mt-9 px-7 py-4 text-lg" />
        </div>
      </section>

      <section className="section wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
        <h2 className="h2">{d.problemTitle}</h2>
        <div className="grid content-start gap-5 text-lg text-slate">
          {d.problem.map((p) => (
            <p key={p}><Copy>{p}</Copy></p>
          ))}
        </div>
      </section>

      <section className="wrap pb-18 lg:pb-28">
        <h2 className="h2">What is included</h2>
        <ul className="mt-10 grid gap-x-10 border-t border-line md:grid-cols-2">
          {d.included.map((i) => (
            <li key={i.title} className="border-b border-line py-6">
              <h3 className="font-display text-xl font-bold">{i.title}</h3>
              <p className="mt-1.5 max-w-[52ch] text-slate"><Copy>{i.text}</Copy></p>
            </li>
          ))}
        </ul>
      </section>

      {d.process.length > 0 ? (
        <Steps title="How it works" steps={d.process} />
      ) : (
        <section id="process" className="section bg-mist">
          <div className="wrap">
            <h2 className="h2">How it works</h2>
            <p className="mt-6"><Copy>[Client process for this service here]</Copy></p>
          </div>
        </section>
      )}
      <Platform text={d.platform} />
      <Faq items={d.faq} />
      <AuditBand location={`service_band_${slug}`} />
    </>
  );
}
