// All portfolio content lives here. Edit this file to update the site.

export const PROFILE = {
  name: "Muhammad Talha Shafiq",
  role: "Full-Stack Software Engineer (MERN)",
  tagline:
    "I build complete web products with React and Node.js, from REST API and database design to a clean, responsive interface.",
  email: "araintalha0304@gmail.com", 
  github: "https://github.com/talhaarain54",
  githubHandle: "github.com/talhaarain54",
  linkedin: "https://linkedin.com/in/muhammad-talha-arain",
  location: "Karachi, Pakistan",
  cv: "/Muhammad_Talha_Shafiq_Resume.pdf",
  photo: "/profile.jpg", 
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: "3.68", label: "CGPA at MUET" },
  { value: "6", label: "Full stack and AI Apps shipped" },
  { value: "74/100", label: "NSCT score (top 1.3%)" },
  { value: "15", label: "IBM course certificate" },
];

export const SKILL_GROUPS = [
  { title: "Languages", items: ["js", "typescript", "python", "java", "sql"] },
  { title: "Frontend", items: ["react", "redux", "tailwind", "html", "css"] },
  { title: "Backend and databases", items: ["node", "express", "django", "flask", "rest", "postgres", "mysql", "mongodb"] },
  { title: "AI, Cloud & QA", items: ["gemini", "aws", "playwright", "vitest", "sonar", "jwt"] },
  { title: "Tools", items: ["git", "github", "postman", "flutter"] },
];

export const JOURNEY = [
  { date: "Dec 2022", title: "Started Software Engineering at MUET", text: "Four years of core software engineering at Mehran University, graduating in Dec 2026 with a 3.68 CGPA." },
  { date: "Jan 2025", title: "Hack for Humanity 2025 (Winner)", text: "Won among 1,024 participants by shipping Mentora in a two-week sprint." },
  { date: "Dec 2025", title: "IBM Full Stack certificate", text: "Completed 15 courses covering the whole web stack, with hands-on projects." },
  { date: "Feb – Nov 2026", title: "Projectron (FYP)", text: "Led a 3-person team building an AI task-allocation SaaS with 1,072 unit tests and an 83.1/100 SUS usability score." },
  { date: "Apr – May 2026", title: "10Pearls internship and NoteBase", text: "Built a tested, SonarQube-checked notes app, and scored 74/100 (98.7th percentile) on the NSCT the same month." },
  { date: "Jul – Aug 2026", title: "ShopZone", text: "A full e-commerce build with API hardening and an admin dashboard." },
  { date: "Dec 2026", title: "LaunchHacks V & Pak Angels Cohort 12", text: "Shipped PhishGuard AI (live on AWS) for LaunchHacks V and ShipCheck (automated website QA) for Pak Angels Cohort 12." },
  { date: "Now", title: "Looking for a full-time role", text: "Software Engineering graduate ready to build product features alongside senior engineers." },
];

export const CERTIFICATES = [
  { kind: "cert", image: "/certificates/ibm-full-stack.png", title: "IBM Full Stack Software Developer", issuer: "IBM via Coursera", date: "Dec 2025", text: "15 courses: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, REST APIs, Git and deployment." },
  { kind: "award", image: "/certificates/nsct.png", title: "NSCT: National Skill Competency Test", issuer: "HEC, with PASHA and PSEB", date: "Apr 2026", text: "Scored 74/100, the 98.7th percentile (top 1.3% nationwide) in the national assessment of software development competency." },
  { kind: "trophy", image: "/projects/shipcheck.png", title: "Pak Angels Gen AI & Agentic AI Hackathon (Cohort 12)", issuer: "Pak Angels", date: "Dec 2026", text: "Built and submitted ShipCheck, a full-stack automated website QA and readiness platform with Playwright, PageSpeed Insights, axe-core, and bilingual AI explanations." },
  { kind: "trophy", image: "/certificates/launchhacks-v.png", title: "LaunchHacks V", issuer: "Devpost", date: "Dec 2026", text: "Built and submitted PhishGuard AI, an AI-powered phishing awareness and training platform using Django, BM25 RAG, Google Gemini, and deterministic scoring." },
  { kind: "trophy", image: "/certificates/hack-for-humanity.png", title: "Hack for Humanity 2025", issuer: "Devpost", date: "Jan 2025", text: "Built and shipped Mentora in a two-week sprint for a global social-impact hackathon with 1,000+ participants." },
];
