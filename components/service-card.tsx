import Link from "next/link";
import Icon from "./icon";
import { SERVICE_VISUALS } from "./service-visuals";
import type { Service } from "@/lib/services";

/** `feature` is the large dark card. The others share one lighter layout. */
export default function ServiceCard({ service, feature = false }: { service: Service; feature?: boolean }) {
  const visual = SERVICE_VISUALS[service.slug];
  return (
    <div
      className={`group glow-border lift flex h-full flex-col rounded-2xl p-6 sm:p-8 ${feature ? "bg-green text-white/85 lg:p-10" : "border border-line bg-white"} hover:shadow-[0_34px_70px_-38px_rgb(18_36_40/0.6)]`}
    >
      <Icon
        name={service.icon}
        className={`transition-transform duration-500 ease-spring group-hover:-rotate-8 group-hover:scale-115 ${feature ? "size-11 text-mint-deep" : "size-9 text-indigo"}`}
      />
      <h3 className={`mt-5 font-extrabold leading-tight tracking-tight ${feature ? "text-3xl text-white lg:text-4xl" : "text-2xl"}`}>
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{service.name}</Link>
      </h3>
      <p className={`mt-3 ${feature ? "lede max-w-[50ch]" : ""}`}>{service.summary}</p>
      {feature ? (
        <div className="mt-8 grid flex-1 gap-8 xl:grid-cols-[1fr_1.15fr]">
          <Points service={service} light />
          {visual}
        </div>
      ) : (
        <div className="mt-6">{visual ?? <Points service={service} />}</div>
      )}
      <span aria-hidden className={`mt-auto flex items-center gap-2 pt-7 font-bold ${feature ? "text-white" : "text-green"}`}>
        See how it works
        <Icon name="arrow" className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
      </span>
    </div>
  );
}

function Points({ service, light = false }: { service: Service; light?: boolean }) {
  return (
    <ul className={`grid content-start gap-3 font-medium ${light ? "text-white" : "text-teal"}`}>
      {service.points.map((p) => (
        <li key={p} className="flex gap-3">
          <Icon name="check" className={`mt-1 size-5 ${light ? "text-mint-deep" : "text-green"}`} />
          {p}
        </li>
      ))}
    </ul>
  );
}
