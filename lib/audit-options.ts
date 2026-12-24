// Shared by the browser funnel and the API. Points feed the lead score (max 100).
export const COMPANY_SIZES = {
  "Just me": 5,
  "2 to 10 people": 10,
  "11 to 50 people": 15,
  "51 to 200 people": 20,
  "More than 200 people": 20,
} as const;

export const BUDGETS = {
  "Under $500": 0,
  "$500 to $1,499": 20,
  "$1,500 to $4,999": 35,
  "$5,000 or more": 50,
  "Not sure yet": 10,
} as const;

export const TIMELINES = {
  "As soon as possible": 30,
  "Within a month": 25,
  "In 1 to 3 months": 15,
  "Just exploring for now": 0,
} as const;

export const GOALS = ["More leads", "More sales calls", "Brand awareness", "Other"] as const;

export const CHANNELS = [
  "LinkedIn",
  "Instagram or Facebook",
  "TikTok or YouTube",
  "Email",
  "Paid ads",
  "SEO or blog",
  "Referrals",
  "None yet",
] as const;

export type Tier = "hot" | "warm" | "nurture";

export function scoreLead(a: {
  budget: keyof typeof BUDGETS;
  companySize: keyof typeof COMPANY_SIZES;
  timeline: keyof typeof TIMELINES;
}): { score: number; tier: Tier } {
  const score = BUDGETS[a.budget] + COMPANY_SIZES[a.companySize] + TIMELINES[a.timeline];
  return { score, tier: score >= 70 ? "hot" : score >= 40 ? "warm" : "nurture" };
}
