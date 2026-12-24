import { z } from "zod";
import { BUDGETS, CHANNELS, COMPANY_SIZES, GOALS, TIMELINES, scoreLead } from "./audit-options.ts";

const text = (max: number) => z.string().trim().min(1).max(max);
const keys = <T extends string>(o: Record<T, number>) => Object.keys(o) as [T, ...T[]];
const email = z.string().trim().max(254).pipe(z.email());
const sourcePage = z.string().max(200).startsWith("/");

const audit = z.object({
  form: z.literal("audit"),
  sourcePage,
  companyName: text(120),
  // People type "example.com"; the CRM gets a full URL.
  website: text(300)
    .transform((v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`))
    .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain })),
  industry: text(120),
  companySize: z.enum(keys(COMPANY_SIZES)),
  budget: z.enum(keys(BUDGETS)),
  goal: z.enum(GOALS),
  channels: z.array(z.enum(CHANNELS)).min(1).max(CHANNELS.length),
  challenge: text(1000),
  timeline: z.enum(keys(TIMELINES)),
  name: text(120),
  email,
  phone: z.string().trim().max(40).regex(/^[\d\s()+.-]*$/),
  consent: z.boolean(),
});

const newsletter = z.object({ form: z.literal("newsletter"), sourcePage, email });

const contact = z.object({
  form: z.literal("contact"),
  sourcePage,
  name: text(120),
  email,
  message: text(3000),
});

export const leadSchema = z.discriminatedUnion("form", [audit, newsletter, contact]);

export function buildPayload(input: z.infer<typeof leadSchema>, now = new Date()) {
  const { form, sourcePage, ...fields } = input;
  const lead = input.form === "audit" ? scoreLead(input) : null;
  return {
    form,
    sourcePage,
    submittedAt: now.toISOString(),
    lead,
    tags: ["source:website", `form:${form}`, ...(lead ? [`lead:${lead.tier}`] : [])],
    fields,
  };
}
