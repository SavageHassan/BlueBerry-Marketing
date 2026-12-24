import Link from "next/link";

export const metadata = { title: "Page not found | BlueBerry Marketing" };

export default function NotFound() {
  return (
    <div className="section wrap max-w-3xl">
      <h1 className="h2">We could not find that page</h1>
      <Link href="/" className="mt-6 inline-block font-semibold text-green underline underline-offset-4">Go to the homepage</Link>
    </div>
  );
}
