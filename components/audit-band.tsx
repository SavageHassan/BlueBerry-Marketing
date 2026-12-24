import CtaLink from "./cta-link";
import { Reveal } from "./motion";
import { Magnetic } from "./pointer";
import Stripes from "./stripes";

export default function AuditBand({ location }: { location: string }) {
  return (
    <section data-closing className="relative isolate text-white">
      <Stripes fade="white" light="[--light:14rem] lg:[--light:20rem]" flip />
      <Reveal className="wrap pb-20 pt-56 lg:pb-28 lg:pt-80">
        <h2 className="display max-w-[15ch] text-white">Find out what is holding your growth back</h2>
        <div className="mt-8 flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="lede max-w-[52ch]">
            Answer a few questions about your business and we will review where your marketing stands and what to do next.
          </p>
          <Magnetic><CtaLink location={location} look="btn-mint" className="text-lg lg:px-8" /></Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
