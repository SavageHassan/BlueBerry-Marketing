import { Reveal } from "./motion";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="section wrap">
      <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="h2">Questions, answered</h2>
        <div className="border-t border-line">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold text-teal transition-colors hover:text-green-light [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-2xl leading-7 text-green transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
