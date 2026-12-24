import Stripes from "./stripes";

/** Striped top for inner pages. `overlap` leaves room for a card to slide up over it. */
export default function PageHeader({ children, overlap = false }: { children: React.ReactNode; overlap?: boolean }) {
  return (
    <section data-hero className="relative isolate -mt-18 text-white">
      <Stripes fade="white" light={overlap ? "[--light:16rem]" : "[--light:10rem] lg:[--light:13rem]"} />
      <div className={`wrap pt-32 lg:pt-40 ${overlap ? "pb-64" : "pb-40 lg:pb-52"}`}>{children}</div>
    </section>
  );
}
