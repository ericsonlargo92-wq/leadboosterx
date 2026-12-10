/**
 * Copy for the "Hire me" half of the Services page (/services#hire; /hire-gohighlevel-freelancer redirects there).
 * Facts only from the rest of the site: no rates, no availability promises beyond "hours that overlap your business day".
 */
export const SERVICES_PATH = "/services";
/** Where the hiring options live (kept for links and structured data). */
export const HIRE_PATH = "/services#hire";

export const WORK_TYPES = [
  {
    name: "Part-Time GoHighLevel VA",
    tagline: "Ongoing monthly support, month-to-month.",
    who: "For businesses that want someone to keep GoHighLevel running and improving.",
    items: [
      "Workflow and automation upkeep",
      "New funnels, forms and campaigns as needed",
      "Pipeline and reporting tune-ups",
      "Plain-English monthly report",
    ],
  },
  {
    name: "Dedicated GoHighLevel VA",
    tagline: "A dedicated GoHighLevel admin for your business or agency.",
    who: "For businesses and agencies that need one person who knows their account inside out.",
    items: [
      "Day-to-day GoHighLevel account management",
      "Builds inside agency client accounts: workflows, funnels, pipelines and snapshots",
      "Documented hand-offs",
      "Hours that overlap your business day",
    ],
  },
  {
    name: "Project-Based GoHighLevel Freelancer",
    tagline: "One-time builds, fixes and migrations.",
    who: "For a defined job with a clear finish line.",
    items: [
      "The Complete System: Capture → Nurture → Close",
      "A fix of the stage that's leaking most",
      "Contacts and pipelines moved from another CRM",
      "A single funnel, pipeline or follow-up automation",
    ],
  },
];

export const SKILLS = [
  "Funnels & websites (incl. AI Studio)",
  "Forms & surveys",
  "Workflows & automations",
  "Pipelines & opportunities",
  "SMS & email follow-up",
  "Calendars & booking",
  "No-show recovery",
  "Payment links & failed-payment recovery",
  "Review requests",
  "Missed-call text-back & chat widget",
  "CRM migration to GoHighLevel",
  "Agency client accounts & snapshots",
  "AI chat & voice assistants",
];

export const REASONS = [
  { title: "HighLevel Certified Admin", text: "Certified by HighLevel University, with a credential you can verify.", link: "/certification" },
  { title: "10+ years in sales, support and revenue", text: "Including 5 years at Intuit, from customer support to closing deals." },
  { title: "Built in your own account", text: "You own every funnel, workflow and contact." },
  { title: "Tested before launch", text: "Every form, workflow, calendar and reminder is tested end to end." },
  { title: "Remote, with hours that overlap yours", text: "Based in the Philippines, working with clients in the US and elsewhere." },
  { title: "No long-term contract", text: "Builds are one-time projects; ongoing support is month-to-month." },
];

export const HIRE_FAQS = [
  {
    q: "Can I hire you as a GoHighLevel virtual assistant (VA)?",
    a: "Yes. You can hire me as a part-time GoHighLevel VA for ongoing monthly support, or as a dedicated GoHighLevel VA for your business or agency. Ongoing work is month-to-month, with no long-term contract.",
  },
  {
    q: "Do you take one-off GoHighLevel projects as a freelancer?",
    a: "Yes. I take one-time builds — like a funnel, a pipeline, a follow-up automation or a full Capture → Nurture → Close system — as well as fixes of existing accounts and migrations from another CRM.",
  },
  {
    q: "Do you work with clients in the US and other time zones?",
    a: "Yes. I'm based in the Philippines and work remotely with clients in the US and elsewhere. I adjust my hours to overlap with your business day.",
  },
  {
    q: "Can you work inside my agency's client accounts?",
    a: "Yes. I build inside agency client accounts — workflows, funnels, pipelines and snapshots — and hand them back documented.",
  },
  {
    q: "What does it cost to hire you?",
    a: "It depends on the work — the type of support, the size of the build and which package fits. I'll scope it on a free call and send a clear quote before any work starts.",
  },
  {
    q: "How do I hire you?",
    a: "Book a free 30-minute call. We'll look at your GoHighLevel setup and what you need, and agree on the right way to work together. You can also reach me through my Upwork, OnlineJobs.ph or LinkedIn profiles.",
  },
];
