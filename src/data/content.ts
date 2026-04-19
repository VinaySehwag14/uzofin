export type NavigationItem = {
  label: string;
  href: string;
};

export type Metric = {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  tone: "violet" | "cyan" | "teal";
};

export type SuiteCard = {
  title: string;
  description: string;
  accent: string;
  stat: string;
  statLabel: string;
};

export type FeatureItem = {
  title: string;
  description: string;
};

export type IndustryCard = {
  title: string;
  description: string;
};

export type FooterColumn = {
  title: string;
  links: string[];
};

export const figmaAssets = {
  heroArc: "/assets/hero-arc.jpg",
  suiteOrb: "/assets/suite-orb.png",
  pillPurple: "/assets/pill-purple.svg",
  pillTeal: "/assets/pill-teal.svg"
};

export const navigation: NavigationItem[] = [
  { label: "AI Banking", href: "#suite" },
  { label: "Payments", href: "#suite" },
  { label: "Payouts", href: "#industry" },
  { label: "Support", href: "#footer" }
];

export const trustLogos = [
  "brave",
  "CIRCLE",
  "discord",
  "Google",
  "jump_",
  "MetaMask",
  "MAGIC EDEN"
];

export const metrics: Metric[] = [
  {
    value: 11.5,
    decimals: 1,
    suffix: "M+",
    label: "Transactions processed monthly",
    tone: "violet"
  },
  {
    value: 99.9,
    decimals: 1,
    suffix: "%",
    label: "Platform uptime and reliability",
    tone: "cyan"
  },
  {
    value: 70,
    suffix: "% Faster",
    label: "Merchant onboarding with automation",
    tone: "teal"
  }
];

export const suiteCards: SuiteCard[] = [
  {
    title: "AI Banking",
    description:
      "Smart, automated digital banking for businesses with real-time account visibility and intelligent controls.",
    accent: "#2dd3ff",
    stat: "3,969",
    statLabel: "Transactions per second"
  },
  {
    title: "Payments",
    description:
      "Fast, secure, and scalable payment infrastructure for collections and disbursements across global markets.",
    accent: "#ffd512",
    stat: "1,675",
    statLabel: "Validator nodes"
  },
  {
    title: "Payouts",
    description:
      "Bulk, automated payouts designed for high-volume businesses with reliable, trackable settlements.",
    accent: "#9945ff",
    stat: "163,077,581,394",
    statLabel: "Total transactions"
  },
  {
    title: "Merchant Onboarding",
    description:
      "Frictionless merchant activation with automated KYC, verification flows, and embedded risk assessments.",
    accent: "#19fb9b",
    stat: "100%",
    statLabel: "On-time merchant onboard"
  }
];

export const whyFeatures: FeatureItem[] = [
  {
    title: "Unified Dashboard",
    description: "Manage banking, payments, and merchants in one place."
  },
  {
    title: "AI-Driven Decisions",
    description: "Automate approvals, verification, and financial operations."
  },
  {
    title: "Developer-Friendly APIs",
    description: "Build, integrate, and launch faster with clear contracts."
  },
  {
    title: "Enterprise-Grade Security",
    description: "Bank-level encryption and compliance-first workflows."
  },
  {
    title: "Scalable Infrastructure",
    description: "Purpose-built for startups, scaleups, and enterprises."
  },
  {
    title: "Merchant Lifecycle Tooling",
    description: "Onboard, monitor, and optimize merchant performance."
  },
  {
    title: "Operational Intelligence",
    description: "Turn transaction data into action with live insights."
  },
  {
    title: "Composable Modules",
    description: "Adopt only the capabilities your team needs today."
  }
];

export const industryCards: IndustryCard[] = [
  {
    title: "Scalability & Integration",
    description:
      "Launch payments and banking modules quickly with APIs that fit seamlessly into existing systems."
  },
  {
    title: "Step-by-step guide",
    description:
      "Clear implementation flows, onboarding checkpoints, and developer-first docs reduce rollout friction."
  },
  {
    title: "SaaS based solution",
    description:
      "A cloud-native stack built for modern teams that need resilient finance operations without extra overhead."
  },
  {
    title: "Monitoring & Reliability",
    description:
      "Track events, payouts, merchant progress, and transaction health through one structured control plane."
  },
  {
    title: "Compliance Ready",
    description:
      "Move faster with policy-aware workflows, auditability, and risk controls designed into the experience."
  }
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Products",
    links: ["AI Banking", "Payment", "Payout", "Merchant Onboarding", "FRM"]
  },
  {
    title: "Company",
    links: ["About Us", "Help Center", "Contact"]
  },
  {
    title: "Legal",
    links: ["Cookie Policy", "Privacy Policy", "Terms of Service"]
  }
];

export const socialLinks = ["LinkedIn", "X / Twitter", "Discord", "YouTube"];
