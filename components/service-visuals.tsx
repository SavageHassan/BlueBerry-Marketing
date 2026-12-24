import Icon, { type IconName } from "./icon";

const PATH: { icon: IconName; label: string }[] = [
  { icon: "search", label: "Find the decision makers" },
  { icon: "pen", label: "Publish posts and video" },
  { icon: "message", label: "Follow up with messages" },
  { icon: "calendar", label: "Agree what changes next" },
];

/** How the lead generation service fits together, step by step. */
function LeadPath() {
  return (
    <ol className="relative grid auto-rows-fr gap-3">
      <span aria-hidden className="absolute bottom-7 left-8 top-7 w-px bg-white/25" />
      {PATH.map((p, i) => (
        <li key={p.label} className="relative flex items-center gap-4 rounded-xl border border-white/12 bg-[#234a43] p-2 pl-3 pr-5 font-semibold text-white transition-transform duration-500 ease-spring group-hover:translate-x-1.5" style={{ transitionDelay: `${i * 50}ms` }}>
          <span className="grid size-10 place-items-center rounded-lg bg-mint-deep text-teal"><Icon name={p.icon} className="size-5" /></span>
          {p.label}
        </li>
      ))}
    </ol>
  );
}

/** Lines of a draft that finish writing themselves on hover. */
function Draft() {
  return (
    <div aria-hidden className="grid gap-2.5 rounded-xl bg-mint p-5">
      {["w-11/12", "w-full", "w-4/5", "w-2/5"].map((w, i) => (
        <span key={w} className={`h-2 origin-left rounded-full bg-green/25 ${w} ${i === 3 ? "scale-x-50 bg-bright! transition-transform duration-700 ease-out-soft group-hover:scale-x-150" : ""}`} />
      ))}
    </div>
  );
}

/** Player bar with a waveform that moves on hover. */
function Waveform() {
  return (
    <div aria-hidden className="flex items-center gap-4 rounded-xl bg-mint p-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green text-white transition-transform duration-500 ease-spring group-hover:scale-110">
        <Icon name="play" className="ml-0.5 size-5" />
      </span>
      <span className="flex h-9 flex-1 items-center justify-between overflow-hidden">
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-green/35 transition-[height,background-color] duration-500 ease-spring h-(--rest) group-hover:h-(--play) group-hover:bg-bright"
            style={{ "--rest": `${20 + ((i * 37) % 50)}%`, "--play": `${30 + ((i * 53) % 68)}%`, transitionDelay: `${i * 14}ms` } as React.CSSProperties}
          />
        ))}
      </span>
    </div>
  );
}

/** Optional artwork for a service card. A new service works without one. */
export const SERVICE_VISUALS: Record<string, React.ReactNode> = {
  "linkedin-lead-generation": <LeadPath />,
  ghostwriting: <Draft />,
  "video-production": <Waveform />,
};
