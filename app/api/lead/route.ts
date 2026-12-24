import { buildPayload, leadSchema } from "@/lib/lead";

export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { ok: false, fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0] ?? "form")))] },
      { status: 400 },
    );
  }

  const payload = buildPayload(parsed.data);
  const url = process.env.AIML_WEBHOOK_URL;

  // shortcut: no rate limit or bot check, add one before AIML_WEBHOOK_URL points at a real CRM.
  if (!url) {
    console.log("[lead] AIML_WEBHOOK_URL not set, payload:", JSON.stringify(payload));
  } else {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`webhook answered ${res.status}`);
    } catch (err) {
      // Tell the visitor it failed so they can retry; a silent success would lose the lead.
      console.error("[lead] forward failed:", err);
      return Response.json({ ok: false }, { status: 502 });
    }
  }

  return Response.json({ ok: true, tier: payload.lead?.tier ?? null });
}
