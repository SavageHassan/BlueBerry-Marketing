/** Renders text, highlighting any [bracketed] part so missing client content is easy to spot. */
export default function Copy({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i} className="rounded bg-lime px-1 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
