// ============================================================
// Centralized content data for the portfolio
// Easy to update — just edit this file to change site content
// ============================================================

export const personalInfo = {
  name: "Hemlatha Pandey",
  title: "Staff Applied AI Engineer",
  tagline: "I teach machines to think, and then they roast me for my code.",
  yearsExperience: 4,
  email: "hemlatha.official98@gmail.com",
  phone: "+91-995-8396-376",
  location: "Bangalore, India",
  resumeLink: "#",
  social: {
    github: "https://github.com/hemlathapandey3",
    linkedin: "https://linkedin.com/in/hemlatha-pandey",
  },
};

export const aiDisclaimer = {
  text: "Yes, an AI helped build this website. No, it didn't hallucinate the content... probably. 🤞",
  subtext: "Built with React + Vite + TailwindCSS + an unhealthy amount of prompting",
};

export const aboutContent = {
  intro: `Applied AI & Data Engineer with ${personalInfo.yearsExperience}+ years at Western Digital, 
    building production-grade GenAI systems that solve real engineering problems at scale. 
    Specialised in scalable cloud-native backends, intelligent retrieval pipelines (RAG, BM25), 
    and LLM-powered applications. Consistent track record of reducing manual effort by 80%, 
    cutting resolution times by 50%, and saving $3M+ annually — taking full-stack ownership 
    from architecture and model integration through to production deployment.
    
    (Yes, that sounded impressive. No, I didn't hallucinate those numbers.)`,
  funFacts: [
    { emoji: "🧠", text: "Correlates 50 million log lines per issue — my brain can barely handle 50 tabs" },
    { emoji: "☕", text: "Powered by caffeine, context engineering, and sheer stubbornness" },
    { emoji: "🏆", text: "Won Best Project at WDC Innovation Bazaar 2025 — my imposter syndrome was shocked" },
    { emoji: "🤖", text: "Built an AI to convert Tcl to Python — even the AI thought Tcl was weird" },
    { emoji: "📉", text: "Reduced manual triage effort by 80% — engineers now have time to pretend to be busy" },
    { emoji: "�", text: "BITS Pilani M.E. + published researcher — fancy way of saying I read a lot of papers" },
  ],
};

export const hallucinationJokes = [
  {
    id: 1,
    setup: "This website was built by an AI.",
    punchline: "If you find any incorrect information, it's a feature called 'hallucination.'",
    emoji: "🫠",
  },
  {
    id: 2,
    setup: "Asked GPT to write my bio.",
    punchline: "According to it, I have a PhD from MIT, won a Nobel Prize, and invented the internet. Thanks for the confidence boost. 🏆",
    emoji: "🤥",
  },
  {
    id: 3,
    setup: "My AI assistant on my resume:",
    punchline: "\"I see you have 4 years of experience... let me hallucinate that to 14.\"",
    emoji: "📝",
  },
  {
    id: 4,
    setup: "Me: Write a factual portfolio.",
    punchline: "AI: Best I can do is 'plausible-sounding fiction.' 🤷‍♀️",
    emoji: "🎭",
  },
];

export const memeCards = [
  {
    id: 1,
    title: "The Classic",
    topText: "TRAINS A MODEL FOR 72 HOURS",
    bottomText: "FORGOT TO SAVE THE CHECKPOINT",
    emoji: "💀",
    bgColor: "from-red-500/20 to-orange-500/20",
  },
  {
    id: 2,
    title: "Every Day",
    topText: "\"IT'LL JUST TAKE 5 MINUTES TO FINE-TUNE\"",
    bottomText: "NARRATOR: IT DID NOT TAKE 5 MINUTES",
    emoji: "⏰",
    bgColor: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: 3,
    title: "Trust Issues",
    topText: "AI: I'M 95% CONFIDENT",
    bottomText: "ALSO AI: *COMPLETELY WRONG*",
    emoji: "🤡",
    bgColor: "from-green-500/20 to-teal-500/20",
  },
  {
    id: 4,
    title: "Debugging Life",
    topText: "WROTE 500 LINES OF DATA PIPELINE",
    bottomText: "BUG WAS A MISSING COMMA IN THE CONFIG",
    emoji: "🐛",
    bgColor: "from-yellow-500/20 to-amber-500/20",
  },
];

export const skills = {
  languages: ["Python", "SQL"],
  genai: ["RAG", "BM25", "LLM Prompting", "Few-Shot Learning", "Context Engineering", "MCP", "AWS Bedrock", "Vector Databases"],
  backend: ["FastAPI", "RESTful APIs", "AWS Lambda", "Async Services"],
  data: ["ETL/ELT", "Apache Airflow", "Hive", "Splunk", "Elasticsearch"],
  cloud: ["AWS S3", "Redshift", "Aurora", "Lambda", "EKS", "Bedrock", "Docker", "Kubernetes"],
  tools: ["ArgoCD", "Jenkins", "Git", "Windsurf"],
};

export const experience = [
  {
    id: 1,
    role: "Staff Applied AI Engineer",
    company: "Western Digital",
    period: "Jan 2022 – Present",
    location: "Bangalore",
    description: "Building production-grade GenAI systems that solve real engineering problems at scale. If it involves LLMs, RAG, or making firmware engineers' lives easier — I probably built it (and the pipeline that deploys it).",
    highlights: [
      "Architected GenAI-powered triage system correlating 50M+ log lines per issue with RAG + BM25, reducing manual triage by 80%",
      "Owned end-to-end GenAI platform converting Tcl to Python at scale — 90% effort reduction at 95%+ accuracy (Best Project, WDC Innovation Bazaar 2025)",
      "Built LLM-powered RAG chatbot unifying 3 data sources — adopted as daily-use tool across firmware engineering org, boosting productivity by 80%",
      "Engineered ETL pipeline processing 1 TB daily with Airflow, S3, Redshift, Docker & K8s — eliminating 100% of manual reporting",
      "Contributed to ML pipeline for real-time HDD defect detection, saving $3M+ annually",
    ],
    emoji: "🚀",
  },
];

export const projects = [
  {
    id: 1,
    title: "GenAI Firmware Log Triage",
    description: "Architected a GenAI-powered triage system that reads 50M log lines so engineers don't lose their sanity. RAG + BM25 + MCP + context engineering = 80% less manual pain.",
    tech: ["RAG", "BM25", "MCP", "AWS Bedrock", "Few-Shot Prompting"],
    emoji: "�",
    link: "#",
    color: "neon-purple",
  },
  {
    id: 2,
    title: "Legacy Code Modernization",
    description: "Made an AI convert Tcl to Python at scale. Even the LLM was confused by Tcl syntax. Won Best Project at WDC Innovation Bazaar 2025. 🏆",
    tech: ["FastAPI", "AWS Lambda", "Bedrock", "Docker", "Kubernetes"],
    emoji: "�",
    link: "#",
    color: "neon-blue",
  },
  {
    id: 3,
    title: "HDD Failure Analysis RAG Chatbot",
    description: "An LLM-powered assistant that lets engineers query complex failure patterns in plain English. Replaced hours of manual log analysis — now the team's daily driver.",
    tech: ["RAG", "Vector DB", "AWS Bedrock", "Lambda", "Python"],
    emoji: "�",
    link: "#",
    color: "neon-green",
  },
  {
    id: 4,
    title: "USB Drive Testing ETL Pipeline",
    description: "Processes 1 TB of test data daily. Runs smoother than my morning coffee routine. Eliminated 100% of manual reporting. You're welcome, QA team.",
    tech: ["Airflow", "S3", "Redshift", "Elasticsearch", "Docker"],
    emoji: "�",
    link: "#",
    color: "neon-pink",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const footerQuotes = [
  "Built with React, Vite, TailwindCSS, and a lot of curiosity.",
  "Good models ship. Great engineers make them reliable.",
  "From raw data to production — that's where the real work happens.",
  "Made with ❤️ and an unhealthy obsession with clean pipelines.",
  "Turning complex AI research into systems that actually work.",
];
