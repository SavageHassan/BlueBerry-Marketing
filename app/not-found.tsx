import Link from "next/link";
import PageHeader from "@/components/page-header";

export const metadata = { title: "Page not found | BlueBerry Marketing" };

export default function NotFound() {
  return (
    <PageHeader>
      <h1 className="h1 text-white">We could not find that page</h1>
      <Link href="/" className="btn lift btn-mint mt-8">Go to the homepage</Link>
    </PageHeader>
  );
}
