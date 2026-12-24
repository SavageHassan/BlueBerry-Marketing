import AuditFunnel from "@/components/audit-funnel";
import { GOALS } from "@/lib/audit-options";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Free Marketing Growth Audit",
  "Answer a few questions about your business and get a free review of your marketing with recommended next steps.",
  "/audit",
);

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ goal?: string | string[] }> }) {
  const { goal } = await searchParams;
  return <AuditFunnel goal={GOALS.find((g) => g === goal)} />;
}
