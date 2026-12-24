/** Soft overlapping circles behind the hero. Decorative only. */
export default function Shapes() {
  return (
    <svg aria-hidden viewBox="0 0 640 560" className="pointer-events-none absolute -right-40 -top-10 -z-10 h-[38rem] max-w-none lg:-right-10">
      <circle cx="430" cy="190" r="180" fill="#cfeadf" fillOpacity="0.75" />
      <circle cx="250" cy="370" r="130" fill="#a9dcc6" fillOpacity="0.4" />
      <circle cx="520" cy="430" r="86" fill="none" stroke="#1c3f39" strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="70" cy="478" r="12" fill="#343352" className="max-lg:hidden" />
      <circle cx="104" cy="506" r="6" fill="#1c3f39" className="max-lg:hidden" />
    </svg>
  );
}
