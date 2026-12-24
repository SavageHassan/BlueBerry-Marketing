import { notFound } from "next/navigation";
import AuditBand from "@/components/audit-band";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import Icon from "@/components/icon";
import { Reveal } from "@/components/motion";
import Platform from "@/components/platform";
import Shapes from "@/components/shapes";
import Steps from "@/components/steps";
import { SERVICES } from "@/lib/services";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return s ? pageMeta(s.name, s.summary, `/services/${slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((x) => x.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="mint-fade relative isolate overflow-hidden">
        <Shapes />
        <div className="wrap py-14 lg:py-20">
          <span className="grid size-16 place-items-center rounded-lg bg-green text-white">
            <Icon name={service.icon} className="size-8" />
          </span>
          <h1 className="h1 mt-6 max-w-[16ch]">{service.name}</h1>
          <p className="mt-5 max-w-[52ch] text-lg text-[#56605e] lg:text-xl lg:leading-relaxed">{service.summary}</p>
          <CtaLink location={`service_hero_${slug}`} className="mt-8 text-lg" />
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="h2">{service.problemTitle}</h2>
          <div className="grid content-start gap-4 text-lg">
            {service.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
      </section>

      <section className="section mint-fade">
        <Reveal className="wrap">
          <h2 className="h2">What is included</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {service.included.map((i) => (
              <li key={i.title} className="flex gap-4">
                <Icon name="check" className="mt-0.5 size-6 text-green" />
                <div>
                  <h3 className="h3">{i.title}</h3>
                  <p className="mt-1 max-w-[52ch]">{i.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Steps title="How it works" steps={service.process} />
      <Platform text={service.platform} />
      <Faq items={service.faq} />
      <AuditBand location={`service_band_${slug}`} />
    </>
  );
}
