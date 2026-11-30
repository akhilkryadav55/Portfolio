export type Project = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  summary: string;
  problem: string;
  approach: string;
  role: string;
  status: string;
  year: string;
  stack: string[];
  highlights: string[];
  outcome: string;
  boundary?: string;
  repo?: string;
  image?: string;
  tone: "mint" | "violet" | "amber" | "blue" | "rose" | "silver";
};

export const projects: Project[] = [
  {
    slug: "voxshield",
    name: "VoxShield AI",
    shortName: "VoxShield",
    eyebrow: "VOICE SECURITY · HACKATHON PROTOTYPE",
    summary:
      "A voice-security concept that helps financial workflows recognize suspicious voice-clone impersonation and pause high-risk actions for stronger verification.",
    problem:
      "A convincing cloned voice can pressure someone into approving a payment or sharing sensitive information. A simple real-or-fake label does not explain the risk or help a person choose a safer next step.",
    approach:
      "VoxShield combines layered voice and conversation signals with a changing trust budget. When risk rises, the prototype can surface an active challenge or hold action so a sensitive decision is not trusted on voice alone.",
    role: "Project lead · Data analysis and research",
    status: "Hackathon prototype",
    year: "2026",
    stack: ["TypeScript", "Node.js", "Vite", "Machine Learning concepts"],
    highlights: [
      "Voice, speaker, call, and conversation integrity are shown as separate signals.",
      "Trust-budget scoring explains why high-impact actions need more evidence.",
      "Scenario simulations, live transcript, challenge, and hold flows bring the response into one interface.",
      "Designed for Indian accents, Hinglish, telephony audio, and noisy channels as project goals.",
    ],
    outcome:
      "Presented as Team Rudra's Smart India Hackathon 2026 concept. LinkedIn reports a fifth-place finish in the college internal hackathon.",
    boundary:
      "This is a prototype and integration roadmap, not a production voice-authentication service. The public repository does not report validated detection accuracy or a live financial integration.",
    repo: "https://github.com/akhilkryadav55/AI-Voice-Detection-VoxShield",
    image: "/images/projects/voxshield-dashboard.png",
    tone: "mint",
  },
  {
    slug: "legacylens",
    name: "LegacyLens",
    shortName: "LegacyLens",
    eyebrow: "LEGACY MODERNIZATION · MULTI-AGENT AI",
    summary:
      "An AI-assisted workbench for turning undocumented COBOL and RPG code into an onboarding packet, risk map, and step-by-step modernization plan.",
    problem:
      "Teams often inherit legacy systems without the people or documentation that explain their business rules. Changing that code before understanding it can create avoidable risk.",
    approach:
      "The prototype accepts a small legacy-code snapshot and supporting manuals, sanitizes the evidence, and coordinates three specialist analyses: Logic Tracer, Risk Analyst, and Documentation and Modernization Analyst.",
    role: "Project lead · Frontend, database administration, and research",
    status: "Hackathon prototype",
    year: "2026",
    stack: ["Python", "Streamlit", "IBM watsonx.ai", "IBM Granite", "IBM Bob"],
    highlights: [
      "Analyses business flow, program dependencies, and risk areas as separate workstreams.",
      "Combines the evidence into an onboarding packet and incremental roadmap.",
      "Exports Markdown and JSON reports for a human review workflow.",
      "Treats source as text; the core MVP does not require a COBOL compiler.",
    ],
    outcome:
      "Built for the IBM TechXchange 2026 Pre-conference Dev Day Hackathon, with a focus on understanding a system before modernizing it.",
    boundary:
      "The prototype supports small snapshots and available manuals. Its findings are decision support for engineers, not a substitute for code review or domain-owner verification.",
    repo: "https://github.com/akhilkryadav55/LegacyLens_IBM_Dev_Day_Hackathon",
    tone: "violet",
  },
  {
    slug: "marginlens",
    name: "MarginLens",
    shortName: "MarginLens",
    eyebrow: "AI SAAS · UNIT ECONOMICS",
    summary:
      "A local-first dashboard that joins model-usage costs to customer revenue so AI product teams can inspect gross margin by account, model, and feature.",
    problem:
      "Token counts and provider bills are often disconnected from subscription revenue. An account or feature can quietly consume the margin that a plan is meant to earn.",
    approach:
      "The app normalizes CSV or JSON usage events, estimates or accepts inference cost, joins the cost to customer revenue, and surfaces accounts below a configurable margin floor.",
    role: "Project lead · Product and full-stack development",
    status: "Local-first MVP",
    year: "2026",
    stack: ["React", "TypeScript", "Node.js", "Vite", "Three.js"],
    highlights: [
      "Overview, usage explorer, customer economics, and evidence-backed recommendations.",
      "CSV and JSON import with validation and customer-level margin calculations.",
      "Interactive spend-versus-revenue charts and a 3D margin constellation.",
      "Review queue records a simulated approval; it does not change customer billing or production model settings.",
    ],
    outcome:
      "A self-contained product MVP with seeded sample data that can be explored without model-provider credentials.",
    boundary:
      "The current recommendation engine is deterministic and the workspace is local. The MVP does not call an LLM or connect to live billing providers.",
    repo: "https://github.com/akhilkryadav55/MarginLens",
    tone: "amber",
  },
  {
    slug: "trusttap",
    name: "TrustTap AI",
    shortName: "TrustTap AI",
    eyebrow: "DIGITAL SAFETY · PRIVACY-FIRST PWA",
    summary:
      "An installable assistant for pausing to check suspicious messages, screenshots, and links before acting on them.",
    problem:
      "Scam messages use urgency, impersonation, OTP requests, and suspicious links to push people into quick decisions. Many people need a plain-language explanation of warning signs and safer next steps.",
    approach:
      "The default experience uses a deterministic rule-based engine, with optional AI interpretation, reputation lookup, and cloud storage when configured. It is built for English and Hindi and keeps raw submissions local by default.",
    role: "Project lead · AI and product workflow",
    status: "Progressive web app prototype",
    year: "2026",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA"],
    highlights: [
      "Checks pasted messages, screenshots, and URLs through separate flows.",
      "Explains observed warning signs and suggests practical next steps.",
      "Supports local OCR for screenshots and optional provider integrations.",
      "Uses careful language: a low-risk result is not presented as a guarantee of safety.",
    ],
    outcome:
      "An offline-friendly safety workflow with a rule-only mode that runs without API credentials.",
    boundary:
      "It is an educational prototype, not a bank, government service, or professional investigation tool. Optional services only run when configured.",
    repo: "https://github.com/akhilkryadav55/Trust-Tap-AI",
    tone: "blue",
  },
  {
    slug: "rudra-traffic",
    name: "RUDRA · Adaptive Traffic Signals",
    shortName: "RUDRA Traffic AI",
    eyebrow: "SMART CITIES · SIMULATION",
    summary:
      "A live traffic simulation that explores how adaptive signal timing could respond to mixed Indian traffic and changing demand across nearby junctions.",
    problem:
      "A fixed signal timer cannot adapt to every queue, arrival pattern, or emergency. Congestion at one junction can also affect traffic approaching its neighbors.",
    approach:
      "The prototype simulates bikes, autos, cars, buses, trucks, and pedestrians; forecasts short-term demand; and explains its green-time decisions. An emergency mode demonstrates a coordinated green corridor.",
    role: "Project lead · AI, data, and system design",
    status: "Simulation prototype",
    year: "2026",
    stack: ["Python", "Streamlit", "Machine Learning", "SUMO adapter"],
    highlights: [
      "Real-time and five-minute predictive simulation modes.",
      "Queue, density, waiting time, throughput, stops, and estimated emissions in the dashboard.",
      "Emergency vehicle injection with route and corridor visualization.",
      "Explainable timing decisions with bounded control and a deterministic fail-safe plan.",
    ],
    outcome:
      "A laptop-first Smart India Hackathon-style demonstration for comparing adaptive control with a fixed-time baseline.",
    boundary:
      "Signal commands are simulation-only. The repository does not directly control a roadside signal; real deployments require certified hardware, safety validation, and approvals.",
    repo: "https://github.com/akhilkryadav55/Smart-Traffic-Managment",
    tone: "rose",
  },
  {
    slug: "hpc-backdoor-detection",
    name: "HPC-Based Backdoor Detection",
    shortName: "HPC Backdoor Detection",
    eyebrow: "ML SECURITY · IN DEVELOPMENT",
    summary:
      "An anomaly-detection project exploring whether hardware performance-counter traces can help flag suspicious inference behavior.",
    problem:
      "A compromised model may behave normally on common inputs but show different runtime signals on selected triggers. Detecting those changes is a security challenge.",
    approach:
      "The résumé describes training on 1,000 clean traces and evaluating a detector with accuracy, true-positive rate, false-positive rate, F1, and AUROC.",
    role: "Project lead · Research and model evaluation",
    status: "In development",
    year: "2026",
    stack: ["Python", "Machine Learning", "Anomaly Detection", "Hardware Performance Counters"],
    highlights: [
      "Frames hardware performance counters as a possible side-channel signal for model security.",
      "Uses a clean-trace training set as the starting point for anomaly detection.",
      "Tracks both detection performance and false alarms with standard classification metrics.",
    ],
    outcome:
      "A work in progress associated with the IIT Kharagpur 2026 ML-Security Hackathon.",
    boundary:
      "The linked GitHub account does not currently list a public repository for this project, so this summary uses the résumé description and does not claim measured results.",
    tone: "silver",
  },
  {
    slug: "shadowfox-data-science",
    name: "ShadowFox Data Science Work",
    shortName: "ShadowFox",
    eyebrow: "DATA ANALYSIS · INTERNSHIP TASKS",
    summary:
      "A set of Python tasks covering exploratory analysis, charting, and a scoring-based comparison of cricket fielding events.",
    problem:
      "Raw tables are harder to compare than clear summaries. These exercises practice cleaning data, calculating useful measures, and communicating patterns with charts.",
    approach:
      "The repository includes Matplotlib and Seaborn chart exercises, a Delhi air-quality analysis, and a cricket fielding scorecard that ranks players from recorded event categories.",
    role: "Project lead · Python analysis and visualization",
    status: "Internship task repository",
    year: "2026",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    highlights: [
      "Exploratory air-quality summaries with trend, pollutant comparison, correlation, and seasonal charts.",
      "Fielding analysis that cleans event fields and builds a player performance matrix.",
      "Beginner chart exercises covering histograms, line plots, scatterplots, bars, and pies.",
    ],
    outcome:
      "Completed as part of the one-month virtual Data Science internship at ShadowFox in May 2026.",
    boundary:
      "The scripts refer to local dataset paths that are not included in the public repository, so the original analysis outputs cannot be reproduced from the repo alone.",
    repo: "https://github.com/akhilkryadav55/ShadowFox_Internship",
    tone: "silver",
  },
];

export const featuredProjects = projects;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
