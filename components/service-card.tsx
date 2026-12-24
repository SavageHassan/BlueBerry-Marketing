import Link from "next/link";
import Icon from "./icon";
import type { Service } from "@/lib/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green hover:shadow-[0_22px_44px_-24px_rgb(18_36_40/0.45)] lg:p-8">
      <span className="grid size-14 place-items-center rounded-lg bg-mint text-green transition-colors group-hover:bg-green group-hover:text-white">
        <Icon name={service.icon} className="size-7" />
      </span>
      <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
          {service.name}
        </Link>
      </h3>
      <p className="mt-3">{service.summary}</p>
      <ul className="mb-7 mt-5 grid gap-2.5 text-teal">
        {service.points.map((p) => (
          <li key={p} className="flex gap-2.5">
            <Icon name="check" className="mt-0.5 size-5 text-green" />
            {p}
          </li>
        ))}
      </ul>
      <span aria-hidden className="mt-auto flex items-center gap-2 font-semibold text-green">
        See how it works
        <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  );
}
