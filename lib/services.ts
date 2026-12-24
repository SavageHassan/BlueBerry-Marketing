export type Service = {
  slug: string;
  name: string;
  summary: string;
  /** Appears in the client's old plans, but was not sold as its own service. */
  unconfirmed?: true;
  /** Services without detail render the same template with marked placeholders. */
  detail?: {
    problemTitle: string;
    problem: string[];
    included: { title: string; text: string }[];
    process: { title: string; text: string }[];
    platform: string;
    faq: { q: string; a: string }[];
  };
};

export const SERVICES: Service[] = [
  {
    slug: "linkedin-lead-generation",
    name: "LinkedIn Lead Generation",
    summary:
      "Ghostwriting and video working together to speak directly to your target audience and bring high-quality leads to you.",
    detail: {
      problemTitle: "Your buyers are on LinkedIn. Getting them to talk to you is the hard part.",
      problem: [
        "Posting when you find the time rarely builds an audience. Cold messages from an unfinished profile rarely get a reply. And every hour spent on either is an hour away from running the business.",
        "Our approach uses the combined force of ghostwriting and video content to cut through the noise and speak directly to the people you want to reach. It can be completely done for you.",
      ],
      included: [
        { title: "Ghostwritten posts", text: "Persuasive content in your brand's voice, written to prompt your potential leads to take action." },
        { title: "Video content", text: "Informative videos that highlight your unique selling proposition." },
        { title: "Profile optimization", text: "Your LinkedIn profile reworked so visitors see why they should talk to you." },
        { title: "Qualified prospect list", text: "Ideal decision makers identified and gathered into a list for outreach." },
        { title: "Nurture campaigns", text: "Message sequences for new and past connections, with A/B testing." },
        { title: "Metrics and strategy calls", text: "A client dashboard, campaign metrics and ongoing calls to agree what changes next." },
      ],
      process: [
        { title: "Strategy formulation", text: "We assess your current LinkedIn strategy and define your business objectives. That becomes the plan." },
        { title: "Content creation", text: "Our ghostwriters and videographers create content tailored to your brand and your audience." },
        { title: "Analysis and optimization", text: "We monitor performance and make the adjustments needed to keep lead generation on track." },
      ],
      platform:
        "Posts and videos are planned in one calendar, previewed before they go live, and published to LinkedIn at the time slots set for your account.",
      faq: [
        { q: "Do I have to write anything myself?", a: "No. Our ghostwriters draft the content in your brand's voice, and the service can be completely done for you." },
        { q: "Do I need to appear on video?", a: "[Client to confirm how video is produced and what they need from the customer]" },
        { q: "How many posts and videos are included?", a: "It depends on the plan. [Client to confirm current plans and pricing]" },
        { q: "Can it connect to the CRM I already use?", a: "Earlier plans listed CRM integration through Zapier. [Client to confirm this is still offered]" },
      ],
    },
  },
  {
    slug: "ghostwriting",
    name: "Ghostwriting Services",
    summary:
      "Ghostwriters who understand your target audience, crafting engaging content that reflects your brand's voice.",
  },
  {
    slug: "video-production",
    name: "Video Production",
    summary:
      "Captivating, informative videos that highlight your unique selling proposition and engage your audience on a deeper level.",
  },
  {
    slug: "linkedin-outreach",
    name: "LinkedIn Outreach",
    summary: "Done-for-you campaigns: decision makers identified, prospect lists built and message sequences tested.",
    unconfirmed: true,
  },
  {
    slug: "linkedin-profile-optimization",
    name: "LinkedIn Profile Optimization",
    summary: "A LinkedIn profile that shows prospects who you help, and why they should start a conversation.",
    unconfirmed: true,
  },
  {
    slug: "content-scheduling",
    name: "Content Scheduling",
    summary: "Posts and videos planned ahead and published for you, so your presence stays consistent.",
    unconfirmed: true,
  },
];
