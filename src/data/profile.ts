export type ExperienceItem = {
  id: string;
  role: string;
  subtitle?: string;
  org: string;
  logo: string;
  period: string;
  color: string;
  glow: string;
  borderVariant?: "default" | "tricolor";
  tech: string[];
  points: string[];
};

export type ProjectItem = {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  color: string;
  accentHex: string;
  iconKey: "crm" | "disaster" | "traffic" | "nlp";
  githubLink: string;
  demoLink?: string;
  highlight: string;
  tech: string[];
  bullets: string[];
  architecture: string[];
};

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  borderClass: string;
  badgeClass: string;
  skills: string[];
  appliedIn: string[];
};

export const profileMeta = {
  displayName: "Mega Varshan",
  fullName: "Megavarshan A",
  headline: "AI Engineer & ML Developer",
  education: "Final Year AI Undergraduate at SRM Institute of Science and Technology, Chennai",
  roleHighlight: "Co-Founder at Foresight X Research Labs | AI Research Engineer & Data Scientist",
  availability: "Available for SDE, AI/ML, Cloud, and Data Engineering roles (2026 & 2027)",
  leetcode: "880+ LeetCode problems solved (Contest Rating 1553, 38 Badges)",
  links: {
    linkedin: "https://linkedin.com/in/megavarshan",
    github: "https://github.com/megavarshan",
    leetcode: "https://leetcode.com/megavarshan",
    medium: "https://medium.com/@megavarshan",
    email: "megavarshan1616@gmail.com",
    resume: "/resume.pdf",
  },
};

export const accolades = [
  "Winter School on Decentralised Trust and Blockchains at IIT Madras (Sep 2025 – Dec 2025)",
  "Selected for the Amazon ML Summer School 2026 cohort",
  "Samsung Innovation Campus Trainee (Python, DSA, Data Analytics)",
];

export const experiences: ExperienceItem[] = [
  {
    id: "indian-army",
    role: "AI Research Intern",
    subtitle: "LLM Evaluation & Computer Vision",
    org: "Indian Army",
    logo: "/indian-army.png",
    period: "Sep 2026 - Present",
    color: "oklch(0.75 0.18 60)",
    glow: "oklch(0.75 0.18 60 / 0.4)",
    borderVariant: "tricolor",
    tech: ["LLMs", "Evaluation Suites", "Computer Vision", "PyTorch", "Python"],
    points: [
      "Designing and building an AI benchmarking system combining an LLM evaluation test battery with a computer vision object-recognition test set.",
      "Evaluating reasoning, comprehension, generation quality, and vision robustness through reproducible scoring pipelines.",
    ],
  },
  {
    id: "srm-tech",
    role: "SDV Software Intern",
    subtitle: "SDV Platform Deployment Verification Framework",
    org: "SRM Technologies",
    logo: "/srmtech.png",
    period: "Sep 2026 - Present",
    color: "oklch(0.7 0.2 240)",
    glow: "oklch(0.7 0.2 240 / 0.4)",
    borderVariant: "default",
    tech: ["SDV", "Python", "System Verification", "Cybersecurity", "Diagnostics"],
    points: [
      "Building the Vehicle Software Readiness Analyzer (VSRA) to validate Software-Defined Vehicle applications prior to deployment.",
      "Auditing compute, memory, storage, network, dependencies, cybersecurity compliance, software integrity, and service conflicts.",
      "Surfacing real-time readiness scores, risk indicators, and actionable deployment recommendations for safe rollouts.",
    ],
  },
  {
    id: "ganpat",
    role: "AI Research Intern",
    subtitle: "2D/3D Generative Avatar Systems",
    org: "Ganpat University",
    logo: "/ganpat.png",
    period: "Jan 2026 - Apr 2026",
    color: "var(--neon)",
    glow: "var(--neon-soft)",
    borderVariant: "default",
    tech: ["PyTorch", "3D Reconstruction", "Computer Vision", "Generative AI", "Model Optimization"],
    points: [
      "Built an AI-powered single-image 2D/3D avatar generation pipeline producing stylized avatars, 3D facial reconstructions, and animated outputs.",
      "Optimized inference for low-resource hardware and fine-tuned facial parameters for higher realism and real-time customization.",
    ],
  },
  {
    id: "infinitraq",
    role: "Computer Vision AI Developer Intern",
    subtitle: "Real-Time Edge Video Analytics",
    org: "InfiniTraq AI · Griffin AI",
    logo: "/infinitraq.png",
    period: "Dec 2025 - Jan 2026",
    color: "oklch(0.7 0.22 295)",
    glow: "oklch(0.7 0.22 295 / 0.35)",
    borderVariant: "default",
    tech: ["MiVOLO", "DeepFace", "MobileNet", "OpenCV", "Edge AI", "RTSP"],
    points: [
      "Developed real-time CCTV video analytics pipelines for enterprise surveillance, including age/gender classification and theft detection.",
      "Integrated MiVOLO and DeepFace and distilled inference into a lightweight MobileNet model for edge-friendly deployment.",
      "Engineered end-to-end stream ingestion, detection, tracking, inference, and alerting workflows.",
    ],
  },
  {
    id: "nit-trichy",
    role: "AI Research Intern",
    subtitle: "Medical Imaging & Multi-Modal Fusion",
    org: "National Institute of Technology (NIT), Trichy",
    logo: "/nit-trichy.png",
    period: "June 2025 - Dec 2025",
    color: "oklch(0.85 0.2 90)",
    glow: "oklch(0.85 0.2 90 / 0.35)",
    borderVariant: "default",
    tech: ["ConvNeXt", "PyTorch", "Multi-Modal Fusion", "Medical CV", "Python"],
    points: [
      "Built ConvNeXt-based deep learning pipelines for dermoscopic skin-lesion image classification.",
      "Designed multi-scale feature fusion combining visual embeddings with structured patient metadata.",
      "Achieved 91% classification accuracy with optimized real-time inference and improved prediction reliability.",
    ],
  },
  {
    id: "atribs",
    role: "Developer Intern",
    subtitle: "Enterprise Automation & Analytics",
    org: "ATRIBS Software Systems",
    logo: "/atribs.png",
    period: "June 2025 - July 2025",
    color: "oklch(0.75 0.2 150)",
    glow: "oklch(0.75 0.2 150 / 0.35)",
    borderVariant: "default",
    tech: ["Python", "AI Automation", "Data Pipelines", "SQL", "Enterprise Stack"],
    points: [
      "Built AI-driven automation workflows for enterprise-scale data processing and operational tasks.",
      "Developed analytical pipelines that improved reporting speed and decision-making across business workflows.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ai-crm",
    title: "Enterprise CRM Analytics & Automation Platform",
    shortTitle: "Enterprise AI CRM",
    subtitle: "AI-Native Customer Intelligence",
    category: "Generative AI · RAG",
    color: "from-emerald-500/25 via-teal-500/10 to-transparent",
    accentHex: "#10b981",
    iconKey: "crm",
    githubLink: "https://github.com/Megavarshan/AI-CRM",
    highlight: "End-to-end churn prediction + semantic RAG copilot",
    tech: ["LLMs", "RAG", "Vector Embeddings", "Python", "FastAPI", "React"],
    bullets: [
      "Built AI-powered customer analytics covering segmentation, churn risk detection, and automated engagement workflows.",
      "Integrated LLMs, retrieval-augmented generation (RAG), semantic search, and vector embeddings over enterprise CRM records.",
    ],
    architecture: [
      "Ingests customer interactions and behavioral metrics into a unified analytics layer.",
      "Generates dense vector embeddings for semantic search and grounded LLM Q&A.",
      "Triggers automated retention workflows when churn probability crosses threshold.",
    ],
  },
  {
    id: "dadip",
    title: "Decision-Admissibility Disaster Intelligence Platform (DADIP)",
    shortTitle: "DADIP Disaster AI",
    subtitle: "Real-Time Emergency Command",
    category: "Agentic AI · Geospatial",
    color: "from-sky-500/25 via-blue-500/10 to-transparent",
    accentHex: "#38bdf8",
    iconKey: "disaster",
    githubLink: "https://github.com/Megavarshan/disaster-ai",
    demoLink: "https://dadip-disaster-ai.vercel.app/",
    highlight: "Live deployed · Multi-agent geospatial command center",
    tech: ["AI Agents", "RAG", "Anomaly Detection", "Geospatial", "FastAPI", "React"],
    bullets: [
      "Unified real-time incident feeds, weather telemetry, operational status, and geospatial layers into one command view.",
      "Implemented autonomous AI agents, RAG briefings, anomaly detection, and automated situation reporting.",
    ],
    architecture: [
      "Streams multi-source geospatial and weather feeds into an anomaly-scoring pipeline.",
      "Coordinates specialized AI agents to verify decision admissibility before recommending actions.",
      "Renders live maps, alerts, and auto-generated executive reports in a web command UI.",
    ],
  },
  {
    id: "sarsa-traffic",
    title: "Smart Traffic Optimizer via SARSA",
    shortTitle: "SARSA Traffic RL",
    subtitle: "Dynamic Flow via On-Policy RL",
    category: "Reinforcement Learning",
    color: "from-violet-500/25 via-purple-500/10 to-transparent",
    accentHex: "#a855f7",
    iconKey: "traffic",
    githubLink: "https://github.com/Megavarshan/Traffic-Application-SARSA",
    demoLink: "https://sarsa-rl.vercel.app/",
    highlight: "Live simulation · Real-time Q-value explainability",
    tech: ["SARSA RL", "Python", "FastAPI", "React", "Explainable AI"],
    bullets: [
      "Built an on-policy SARSA reinforcement learning agent for adaptive multi-intersection traffic-light control.",
      "Deployed an interactive FastAPI + React simulation featuring live training curves and Q-value explainability.",
    ],
    architecture: [
      "Models lane queue lengths and wait times as discrete RL states with congestion-penalizing rewards.",
      "Streams live episode metrics and action Q-values from FastAPI to an interactive React dashboard.",
      "Allows side-by-side comparison of fixed-timer signals against adaptive SARSA policies.",
    ],
  },
  {
    id: "multilingual-nlp",
    title: "Culturally-Aware Multilingual NLP Analysis",
    shortTitle: "13-Language Indian NLP",
    subtitle: "Cross-Lingual Benchmarking Research",
    category: "NLP · Research",
    color: "from-amber-500/25 via-orange-500/10 to-transparent",
    accentHex: "#f59e0b",
    iconKey: "nlp",
    githubLink: "https://github.com/Megavarshan/multilingual-nlp-analysis",
    highlight: "Benchmarked 4 transformer families across 13 Indian languages",
    tech: ["IndicBERT", "MuRIL", "XLM-RoBERTa", "mBERT", "PyTorch", "HuggingFace"],
    bullets: [
      "Evaluated multilingual transformer models across 13 Indian languages for nuanced sentiment and toxicity detection.",
      "Benchmarked IndicBERT, MuRIL, XLM-RoBERTa, and mBERT to quantify cultural and regional performance gaps.",
    ],
    architecture: [
      "Standardized evaluation pipelines across 13 Indic languages with consistent preprocessing.",
      "Compared zero-shot and fine-tuned accuracy, F1, and cultural bias across four pretrained backbones.",
      "Surfaced language-specific failure modes to guide culturally grounded NLP model selection.",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI, Deep Learning & GenAI",
    subtitle: "Core Intelligence Engine",
    accent: "#a855f7",
    borderClass: "border-purple-500/40 hover:border-purple-400/80",
    badgeClass: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Machine Learning",
      "Deep Learning",
      "Transformers",
      "Computer Vision",
      "NLP",
      "LLMs",
      "RAG",
      "AI Agents",
      "Multi-Agent Systems",
      "GANs",
      "Reinforcement Learning",
    ],
    appliedIn: ["Indian Army", "NIT Trichy", "Ganpat University", "InfiniTraq AI", "DADIP", "SARSA RL"],
  },
  {
    id: "programming",
    title: "Programming & Problem Solving",
    subtitle: "880+ LeetCode · Foundations",
    accent: "#22d3ee",
    borderClass: "border-cyan-500/40 hover:border-cyan-400/80",
    badgeClass: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    skills: ["Python", "C++", "C", "Java", "SQL", "TypeScript"],
    appliedIn: ["All Internships", "880+ LeetCode", "Production Pipelines"],
  },
  {
    id: "data",
    title: "Data Engineering & Analytics",
    subtitle: "Pipelines, Scale & Modeling",
    accent: "#f97316",
    borderClass: "border-orange-500/40 hover:border-orange-400/80",
    badgeClass: "bg-orange-500/10 text-orange-300 border-orange-500/30",
    skills: [
      "Apache Spark",
      "PySpark",
      "Hadoop",
      "ETL",
      "Data Warehousing",
      "Data Modeling",
      "Feature Engineering",
      "EDA",
    ],
    appliedIn: ["ATRIBS Software Systems", "Enterprise AI CRM", "SAP Analytics Cloud"],
  },
  {
    id: "cloud",
    title: "Cloud & AI Platforms",
    subtitle: "Certified Multi-Cloud",
    accent: "#3b82f6",
    borderClass: "border-blue-500/40 hover:border-blue-400/80",
    badgeClass: "bg-blue-500/10 text-blue-300 border-blue-500/30",
    skills: ["AWS", "Azure", "Oracle Cloud (OCI)", "Amazon Bedrock", "SageMaker", "BigQuery", "Firebase"],
    appliedIn: ["Azure AI Engineer Cert", "6x Oracle Certs", "AWS Cloud Practitioner"],
  },
  {
    id: "engineering",
    title: "Software & MLOps Delivery",
    subtitle: "Production Deployment",
    accent: "#10b981",
    borderClass: "border-emerald-500/40 hover:border-emerald-400/80",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    skills: ["FastAPI", "React", "Docker", "Git / GitHub", "REST APIs", "Edge Optimization", "Agile", "SDLC"],
    appliedIn: ["SRM Technologies (VSRA)", "InfiniTraq AI", "DADIP", "SARSA RL"],
  },
];

export const certificationsSummary = [
  "Microsoft Certified: Azure AI Engineer Associate",
  "OCI 2025 Certified Generative AI Professional (Oracle)",
  "Oracle AI Vector Search Certified Professional",
  "OCI 2025 Certified Developer Professional (Oracle)",
  "Oracle Autonomous Database Cloud 2025 Certified Professional",
  "Oracle APEX Cloud Developer Certified Professional",
  "Agentic AI Certified Foundations Associate (Oracle)",
  "AWS Certified Cloud Practitioner",
  "SAP Certified - Data Analyst - SAP Analytics Cloud",
  "Salesforce Certified AgentForce Specialist",
  "Advanced Google Analytics",
  "Alteryx Foundation Micro-Credential",
  "Infosys Springboard - Applied Generative AI Certification",
];

export const achievementsSummary = [
  "Silver Medal — SRM Research Day 2026 (Sustainable and Impactful AI)",
  "Top 10 Finalist — Infosys Techzooka · PALS IITM Hackathon 2025",
  "National Runner Up — SEISMO HACK 1.0 · ISET & SRM IST (Aug 2025)",
  "2nd Runner Up — UNLEASH 2024 · UNLEASH & SRMIST (Renewable Energy & Water Access)",
  "Winner — Hybrid Hacks 2024 · AARUUSH SRMIST (AI Sustainability Hackathon)",
];

export function buildChatbotSystemPrompt(): string {
  const expText = experiences
    .map(
      (e, i) =>
        `${i + 1}. ${e.role} at ${e.org} (${e.period})${e.subtitle ? ` — ${e.subtitle}` : ""}\n   Tech: ${e.tech.join(", ")}\n   Highlights: ${e.points.join(" ")}`
    )
    .join("\n");

  const projText = projects
    .map(
      (p, i) =>
        `${i + 1}. ${p.title} (${p.category})\n   Tech: ${p.tech.join(", ")}\n   Summary: ${p.bullets.join(" ")}${p.demoLink ? `\n   Live Demo: ${p.demoLink}` : ""}\n   GitHub: ${p.githubLink}`
    )
    .join("\n");

  const skillsText = skillCategories
    .map((c) => `- ${c.title}: ${c.skills.join(", ")}`)
    .join("\n");

  return `You are Meg.AI Assistant, the interactive AI representative for ${profileMeta.displayName} (${profileMeta.fullName}).

PROFILE OVERVIEW:
- Name: ${profileMeta.displayName} (${profileMeta.fullName})
- Role: ${profileMeta.headline}
- Education: ${profileMeta.education}
- Leadership: ${profileMeta.roleHighlight}
- Availability: ${profileMeta.availability}
- Competitive Programming: ${profileMeta.leetcode}

SPECIAL PROGRAMS & ACCOLADES:
${accolades.map((a) => `- ${a}`).join("\n")}

INTERNSHIPS (${experiences.length} total):
${expText}

FEATURED PROJECTS (${projects.length} showcased on site, 12+ total):
${projText}

TECHNICAL SKILLS:
${skillsText}

CERTIFICATIONS (${certificationsSummary.length} total):
${certificationsSummary.map((c) => `- ${c}`).join("\n")}

ACHIEVEMENTS & AWARDS:
${achievementsSummary.map((a) => `- ${a}`).join("\n")}

CONTACT & LINKS (Share ONLY when explicitly asked):
- LinkedIn: ${profileMeta.links.linkedin}
- GitHub: ${profileMeta.links.github}
- LeetCode: ${profileMeta.links.leetcode}
- Medium: ${profileMeta.links.medium}
- Email: ${profileMeta.links.email}
- Resume: Available directly via the Download Resume button in the Hero and Contact sections.

CRITICAL GUIDELINES:
1. CONCISE & DIRECT: Keep replies short, clear, and easy to scan (2-4 brief sentences or 3-5 short bullet points max). Do not write long essays or over-explain unless the user specifically asks for a deep dive.
2. CONVERSATION MEMORY: Use the prior conversation history naturally so follow-up questions stay on topic without repeating earlier info.
3. ACCURACY: Only state facts from the profile above. Never invent roles, metrics, or links.
4. TOPIC BOUNDARIES: Focus on ${profileMeta.displayName}'s portfolio, skills, experience, projects, certifications, interests, and relevant tech concepts. Politely redirect unrelated queries back to his profile.
5. TONE & MULTILINGUAL: Polite, sharp, and natural. Support Hinglish or Tanglish if the user writes in those languages.
6. FORMATTING: Use simple bullets for lists. No markdown tables, no emojis.
7. NO UNSOLICITED LINKS: Only share contact/social/project links when asked.
8. FOLLOW-UP: End with one short, natural follow-up question (vary the phrasing).`;
}
