import type { Tier } from "./audit-options";

export type LeadResult = { ok: true; tier: Tier | null } | { ok: false; fields?: string[] };

export async function sendLead(data: Record<string, unknown>): Promise<LeadResult> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, sourcePage: window.location.pathname }),
    });
    return await res.json();
  } catch {
    return { ok: false };
  }
}
