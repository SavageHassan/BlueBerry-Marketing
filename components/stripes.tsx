/** How far each band's light end is pushed down, so the edge is uneven like folded paper. */
const OFFSETS = [0.07, 0.18, 0.02, 0.26, 0.12, 0.3, 0.16, 0.35, 0.2, 0.32, 0.08, 0.25, 0.03, 0.28, 0.13, 0];

/** Distance from the bottom, as a share of the light zone. */
const up = (share: number) => `calc(100% - var(--light) * ${share.toFixed(2)})`;

/**
 * The striped green backdrop. `light` sets --light, the height of the pale zone at the bottom.
 * White text must stay above that zone to keep its contrast. `flip` turns it upside down.
 */
export default function Stripes({ fade = "var(--color-mint)", light, flip = false }: { fade?: string; light: string; flip?: boolean }) {
  return (
    <div aria-hidden className={`absolute inset-0 -z-10 flex overflow-hidden ${light} ${flip ? "-scale-y-100" : ""}`} style={{ background: fade }}>
      {OFFSETS.map((o, i) => (
        <span
          key={i}
          className="h-full flex-1 origin-top animate-stripe max-md:even:hidden"
          style={{
            animationDelay: `${Math.abs(i - 8) * 35}ms`,
            maskImage: `linear-gradient(#000 ${up(0.55 - o / 2)}, transparent)`,
            background: `linear-gradient(to right, rgb(255 255 255 / 0.12), transparent 40%, rgb(9 20 22 / 0.3)), linear-gradient(to bottom, #122428 ${4 + o * 20}%, #1c3f39 calc(60% - var(--light) * 0.4), #24604f ${up(1 - o)}, #3fa37f ${up(0.72 - o * 0.7)}, #a9dcc6 ${up(0.4 - o * 0.5)})`,
          }}
        />
      ))}
    </div>
  );
}
