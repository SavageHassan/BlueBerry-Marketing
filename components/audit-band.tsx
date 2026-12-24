import CtaLink from "./cta-link";

export default function AuditBand({ location }: { location: string }) {
  return (
    <section className="bg-blue text-white">
      <div className="wrap section flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="h2 max-w-[18ch]">Find out what is holding your growth back</h2>
          <p className="mt-4 max-w-[52ch] text-lg">
            Answer a few questions about your business and we will review where your marketing stands and what to do next.
          </p>
        </div>
        <CtaLink location={location} look="lime" className="px-7 py-4 text-lg" />
      </div>
    </section>
  );
}
