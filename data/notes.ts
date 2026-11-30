export type Note = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  paragraphs: string[];
};

export const notes: Note[] = [
  {
    slug: "trust-is-a-workflow",
    category: "AI SAFETY · VOXSHIELD",
    title: "Trust is a workflow, not a single score",
    excerpt:
      "For sensitive actions, a risk signal is useful only when it helps a person decide what to verify next.",
    readTime: "4 min read",
    paragraphs: [
      "A voice-clone detector can return a probability, but a probability alone leaves a person with the hardest question: what should happen now? In a payment or account-recovery flow, the product has to connect evidence to a safer decision.",
      "VoxShield explores that idea through separate integrity signals and a trust budget. A challenge or hold is not a verdict about a person. It is a pause that asks for stronger, independent evidence before a high-impact action continues.",
      "The prototype still needs measured evaluation on representative voices, accents, telephony codecs, noise, and adversarial attempts. The useful lesson so far is about interface design: explain the reason for a warning, show the next step, and make the system's limits visible.",
    ],
  },
  {
    slug: "understand-before-modernizing",
    category: "AGENTIC AI · LEGACYLENS",
    title: "Understand a legacy system before changing it",
    excerpt:
      "Documentation, risk analysis, and modernization planning work better when they share the same evidence.",
    readTime: "4 min read",
    paragraphs: [
      "Legacy code is difficult for more than its age. The business knowledge around it can be scattered across source files, manuals, and the memories of a few people. A modernization plan built without that context can miss the rules the system still protects.",
      "LegacyLens separates the work into specialist passes: trace the logic, review risks, then turn those findings into onboarding and modernization guidance. Bringing the reports back together makes it easier to see what is evidence, what is a risk, and what remains unknown.",
      "The right goal for an AI-assisted workbench is not to make every decision automatically. It is to make the first review more legible and give engineers a better starting point for verification with domain owners.",
    ],
  },
  {
    slug: "llm-costs-customer-margins",
    category: "AI PRODUCT ECONOMICS · MARGINLENS",
    title: "Model usage becomes useful when it meets revenue",
    excerpt:
      "Token counts show activity. Customer-level cost and revenue show whether a feature can sustain its price.",
    readTime: "3 min read",
    paragraphs: [
      "An AI product can have a healthy-looking provider bill and still lose money on a particular customer or feature. The missing link is often the relationship between inference events and the subscription revenue they support.",
      "MarginLens treats that relationship as a product question. It normalizes usage, joins cost to customer revenue, and surfaces accounts that fall below a configurable margin floor. Every recommendation remains reviewable and the current approval flow is a simulation.",
      "Accurate unit economics depend on good inputs: consistent customer IDs, reliable cost or token data, and a clear definition of the revenue window. A dashboard can make those assumptions visible, but it cannot fix missing or inconsistent source data by itself.",
    ],
  },
];

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}
