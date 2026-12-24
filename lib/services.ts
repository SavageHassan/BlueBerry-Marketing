import type { IconName } from "@/components/icon";

export type Service = {
  slug: string;
  name: string;
  icon: IconName;
  summary: string;
  /** Short list on the homepage card. */
  points: string[];
  problemTitle: string;
  problem: string[];
  included: { title: string; text: string }[];
  process: { title: string; text: string }[];
  platform: string;
  faq: { q: string; a: string }[];
};

/** Add an entry here and its homepage card, page and sitemap link all appear. */
export const SERVICES: Service[] = [
  {
    slug: "linkedin-lead-generation",
    name: "LinkedIn Lead Generation",
    icon: "target",
    summary:
      "Ghostwriting and video working together to speak directly to your target audience and bring high-quality leads to you.",
    points: ["Ideal decision makers identified", "Posts and video in your voice", "Campaigns tested and improved"],
    problemTitle: "Your buyers are on LinkedIn. Getting them to talk to you is the hard part.",
    problem: [
      "Posting when you find the time rarely builds an audience. Cold messages from an unfinished profile rarely get a reply. And every hour spent on either is an hour away from running the business.",
      "Our approach uses the combined force of ghostwriting and video content to cut through the noise and speak directly to the people you want to reach. It can be completely done for you.",
    ],
    included: [
      { title: "Ghostwritten posts", text: "Persuasive content in your brand's voice, written to prompt your potential leads to take action." },
      { title: "Video content", text: "Informative videos that highlight your unique selling proposition." },
      { title: "Profile improvements", text: "Your LinkedIn profile reworked so visitors see why they should talk to you." },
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
      { q: "Who is this for?", a: "Entrepreneurs, small business owners and founders whose buyers spend time on LinkedIn." },
      { q: "How do you decide who to reach?", a: "We start with your business objectives, then identify the decision makers who match and build a prospect list around them." },
      { q: "How do I get started?", a: "Take the free growth audit. Your answers show us where you are today and what to work on first." },
    ],
  },
  {
    slug: "ghostwriting",
    name: "Ghostwriting Services",
    icon: "pen",
    summary:
      "Ghostwriters who understand your target audience, crafting engaging content that reflects your brand's voice.",
    points: ["Written in your brand's voice", "Built around your audience", "Made to prompt a response"],
    problemTitle: "You have the expertise. Finding time to write about it is another matter.",
    problem: [
      "Most founders know exactly what their buyers need to hear. Turning that into regular posts, in words that sound like you, is the part that keeps slipping down the list.",
      "Our ghostwriters take that on. They learn how you speak and who you want to reach, then craft content that makes you an authority in your space.",
    ],
    included: [
      { title: "Voice and audience", text: "We learn how your brand sounds and what your target audience cares about." },
      { title: "Ghostwritten posts", text: "Engaging content that reflects your voice and resonates with potential leads." },
      { title: "A clear next step", text: "Every piece is written to prompt readers to take action." },
      { title: "Planned publishing", text: "Posts are scheduled ahead, so your presence stays consistent." },
    ],
    process: [
      { title: "Learn your voice", text: "We talk through your business, your objectives and the people you want to reach." },
      { title: "Write", text: "Our ghostwriters craft content tailored to your brand and your audience." },
      { title: "Refine", text: "We look at how each post performs and use that to shape the next ones." },
    ],
    platform:
      "Finished posts go into one content calendar, where you can see what is coming up, preview it and know it will publish on time.",
    faq: [
      { q: "Will it sound like me?", a: "That is the aim. The work starts with understanding your voice, so the content reflects your brand." },
      { q: "What do you need from me?", a: "Your knowledge of the business and of your buyers. We turn that into finished content." },
      { q: "Can I combine this with video?", a: "Yes. Ghostwriting and video work together in our LinkedIn Lead Generation service." },
    ],
  },
  {
    slug: "video-production",
    name: "Video Production",
    icon: "video",
    summary:
      "Captivating, informative videos that highlight your unique selling proposition and engage your audience on a deeper level.",
    points: ["Shows what sets you apart", "Informative and easy to follow", "Ready for social and ads"],
    problemTitle: "People buy from people they feel they know. Video gets you there sooner.",
    problem: [
      "A written post can explain what you do. Video lets buyers see how you think, which is hard to get across in text alone.",
      "We create informative videos that highlight your unique selling proposition and give your audience a reason to start a conversation.",
    ],
    included: [
      { title: "A clear message", text: "We pin down the unique selling proposition each video needs to get across." },
      { title: "Video production", text: "Our videographers create content tailored to your brand." },
      { title: "Made for your channels", text: "Use your videos on LinkedIn, or in your Facebook and Google ads." },
      { title: "Planned publishing", text: "Videos are scheduled alongside your posts, so everything works together." },
    ],
    process: [
      { title: "Plan", text: "We agree your objectives, your audience and what each video should say." },
      { title: "Create", text: "Our team produces captivating, informative videos that fit your brand." },
      { title: "Improve", text: "We review how the videos perform and adjust what comes next." },
    ],
    platform:
      "Videos sit in the same calendar as your written posts and publish to each of your channels from one place.",
    faq: [
      { q: "Where can I use the videos?", a: "On LinkedIn and your other social channels, and in Facebook and Google ads." },
      { q: "What makes a good topic?", a: "Something your buyers ask about that also shows what sets you apart. We help you choose." },
      { q: "Can I combine this with ghostwriting?", a: "Yes. The two work together in our LinkedIn Lead Generation service." },
    ],
  },
];
