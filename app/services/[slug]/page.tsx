import { notFound } from "next/navigation";
import AuditBand from "@/components/audit-band";
import CtaLink from "@/components/cta-link";
import Faq from "@/components/faq";
import Icon from "@/components/icon";
import { Reveal } from "@/components/motion";
import PageHeader from "@/components/page-header";
import Platform from "@/components/platform";
import Process from "@/components/process";
import StickyAudit from "@/components/sticky-audit";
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
      <PageHeader>
        <Icon name={service.icon} className="size-12 animate-up text-mint-deep" />
        <h1 className="display mt-6 max-w-[13ch] text-white">{service.name}</h1>
        <p className="lede mt-6 max-w-[50ch] text-white/90">{service.summary}</p>
        <CtaLink location={`service_hero_${slug}`} look="btn-mint" className="mt-8 text-lg max-sm:w-full" />
      </PageHeader>

      <section className="wrap pb-20 pt-6 lg:pb-28">
        <Reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <h2 className="h2">{service.problemTitle}</h2>
          <div className="lede grid content-start gap-5">
            {service.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
      </section>

      <section className="section bg-mint">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal><h2 className="h2 lg:sticky lg:top-28">What is included</h2></Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {service.included.map((i, n) => (
              <li key={i.title} className="bg-white p-7 sm:p-8">
                <Reveal delay={(n % 2) * 0.08}>
                  <Icon name="check" className="size-6 text-bright" />
                  <h3 className="h3 mt-4">{i.title}</h3>
                  <p className="mt-2">{i.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process title="How it works" steps={service.process} />
      <Platform text={service.platform} />
      <Faq items={service.faq} />
      <AuditBand location={`service_band_${slug}`} />
      <StickyAudit />
    </>
  );
}
