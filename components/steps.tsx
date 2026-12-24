export default function Steps({ title, steps }: { title: string; steps: { title: string; text: string }[] }) {
  return (
    <section id="process" className="section bg-mist">
      <div className="wrap">
        <h2 className="h2 max-w-[20ch]">{title}</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-blue pt-5">
              <h3 className="font-display text-2xl font-bold">
                <span className="text-blue">{i + 1}.</span> {s.title}
              </h3>
              <p className="mt-3 max-w-[40ch] text-slate">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
