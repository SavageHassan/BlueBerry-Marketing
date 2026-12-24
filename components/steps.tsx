import { Reveal } from "./motion";

export default function Steps({ title, steps }: { title: string; steps: { title: string; text: string }[] }) {
  return (
    <section id="process" className="section wrap">
      <Reveal>
        <h2 className="h2 max-w-[20ch]">{title}</h2>
      </Reveal>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 0.1}>
              <div aria-hidden className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full bg-green text-lg font-bold text-white">{i + 1}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <h3 className="h3 mt-5">{s.title}</h3>
              <p className="mt-2 max-w-[42ch]">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
