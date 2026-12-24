import CtaLink from "./cta-link";
import { Reveal } from "./motion";

export default function AuditBand({ location }: { location: string }) {
  return (
    <section className="bg-green text-white">
      <Reveal className="wrap section flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="h2 max-w-[20ch] text-white">Find out what is holding your growth back</h2>
          <p className="mt-4 max-w-[54ch] text-lg">
            Answer a few questions about your business and we will review where your marketing stands and what to do next.
          </p>
        </div>
        <CtaLink location={location} look="btn-white" className="text-lg" />
      </Reveal>
    </section>
  );
}
