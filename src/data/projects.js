// Project content. Written from the thesis (Projectron), the GitHub READMEs
// and the live PhishGuard AI site. Edit links and text here.
//
// Link fields (all optional):
//   live   : live demo URL        tryUrl : "try it now" URL
//   video  : demo video URL       github : repository URL
// A project without `live` shows a disabled "Live demo" button.

export const PROJECTS = [
  {
    id: "projectron",
    image: "/projects/projectron.jpeg", // screenshot; falls back to a gradient if missing
    name: "Projectron",
    kind: "ai",
    date: "Feb 2026 – Nov 2026",
    badge: "Final-year project",
    summary:
      "Multi-tenant project management system with built-in AI. Upload a requirements document and it extracts tasks, estimates durations, flags deadline risk, recommends who should do each task and proposes recovery plans when work slips.",
    tech: ["react", "node", "express", "mongodb", "python", "flask", "tailwind"],
    highlights: [
      "Five decision modules: extract, estimate, risk, assign, reschedule",
      "Rated 83.1/100 on the System Usability Scale by 12 testers",
      "88 REST endpoints, 1,072 unit tests",
    ],
    role: "Group leader. I designed and built the Node.js/Express backend, the security layer and the Python Flask AI microservice. Two teammates built the React interface, browser testing and documentation.",
    metrics: [
      { value: "88", label: "REST API endpoints" },
      { value: "1,072", label: "unit tests passing" },
      { value: "83.1", label: "SUS usability score" },
      { value: "4.39/5", label: "AI usefulness and trust" },
    ],
    sections: [
      {
        title: "What it does",
        items: [
          "Requirement extraction: a manager uploads an SRS (PDF or Word). Google Gemini extracts the tasks; if it is unavailable, fine-tuned RoBERTa and DistilBERT classifiers take over, then spaCy rules. Every task is reviewed by the manager before it is saved.",
          "Duration prediction: a Random Forest estimates days per task with a confidence score. New organisations start on a global model and switch to their own once 50 tasks are approved.",
          "Deadline risk: logistic regression gives the probability of finishing on time and lets managers test other dates. An organisation model is trained after 30 completed projects.",
          "Task assignment: candidates are scored with AHP weights (skills 0.47, experience 0.26, past rating 0.16, availability 0.11), and the Hungarian algorithm allocates whole batches of tasks optimally. TOPSIS cross-checks the ranking.",
          "Delay recovery: a nightly job flags tasks 20 or more points behind plan and offers three options: extend the deadline, raise capacity, or reassign the remaining work.",
          "Budget tracking with Earned Value Management (CPI and SPI), live notifications and PDF reports.",
        ],
      },
      {
        title: "How it is built",
        items: [
          "Four-tier architecture: React frontend, Express API, MongoDB, and a separate Flask service that hosts the five AI modules.",
          "Multi-tenant by design: a shared Mongoose plugin adds the organisation filter to every query across 12 collections, so one tenant can never read another's data.",
          "Security: short-lived JWT access tokens with rotating refresh tokens in httpOnly cookies, Google and GitHub OAuth, account lockout after five failed logins, Helmet, rate limiting and Zod validation.",
          "Resilient AI client: if the Flask service goes down, the backend falls back to rule-based logic, with a health check every 60 seconds.",
          "Swagger API docs, Winston daily logs, Socket.IO notifications, Nodemailer emails, and a retraining job that runs nightly.",
        ],
      },
      {
        title: "Testing and results",
        items: [
          "1,072 unit tests, 111 manual black-box cases and 134 Selenium browser tests (131 passed on the first run).",
          "Requirement classifier on 1,482 held-out sentences: DistilBERT 82.5% accuracy, RoBERTa 81.2%.",
          "Duration model: 3.1-day mean absolute error, R² 0.68 across ten splits. Risk model: AUC 0.71 on 144 real projects.",
          "User test with 12 people (5 students, 7 industry professionals): mean SUS score 83.1 out of 100.",
        ],
      },
    ],
    github: "https://github.com/talhaarain54/projectron-fypp",
  },
  {
    id: "phishguard",
    image: "/projects/phishguard.png", // screenshot; falls back to a gradient if missing
    name: "PhishGuard AI",
    kind: "ai",
    date: "Nov 2026",
    badge: "Hackathon · team of 4",
    summary:
      "Phishing awareness trainer. Users face realistic simulated incidents in five attack types, decide whether each is a scam, and learn exactly which detail gave it away.",
    tech: ["django", "gemini", "postgres", "tailwind", "aws"],
    highlights: [
      "Five attack types: email, vishing, deepfake, QR code, social media",
      "AI writes fresh scenarios grounded in 59 training cards",
      "Try an incident without signing up",
    ],
    role: "Built with a team of four for an online hackathon. Live on AWS.",
    metrics: [
      { value: "5", label: "attack types" },
      { value: "59", label: "curated training cards" },
      { value: "2", label: "scoring layers" },
    ],
    sections: [
      {
        title: "How a session works",
        items: [
          "Look closely: each incident looks like real software. Open the email headers, hover over a link, answer the call, scan the code.",
          "Make the call: say whether it is phishing or genuine. Some messages are real, so flagging everything does not score.",
          "See where it was: feedback points to the exact detail behind each red flag, with short training cards to learn from.",
          "The five attack types are email phishing, vishing (voice calls), deepfake video and voice, QR-code phishing, and social-media direct messages.",
        ],
      },
      {
        title: "How it is built",
        items: [
          "Django 5.1 with SQLite in development and PostgreSQL in production, styled with Tailwind CSS.",
          "A RAG knowledge engine retrieves from 59 curated training cards using pure-Python BM25 keyword search, so generated scenarios stay grounded in real guidance.",
          "Google Gemini generates the incidents and powers an “Ask the Analyst” assistant, protected by schema validation, retry loops, rate limiting and offline fallbacks.",
          "Two-layer scoring: code computes the points and flags deterministically, and the AI only judges the written reasoning.",
          "Deployed on AWS EC2 with Gunicorn and WhiteNoise, using Amazon RDS PostgreSQL.",
        ],
      },
    ],
    live: "https://phishguardai.tech",
    tryUrl: "https://phishguardai.tech/try/",
    github: "https://github.com/Farooquekk/PhishGuard-AI",
  },
  {
    id: "shipcheck",
    image: "/projects/shipcheck.png", // screenshot; falls back to a gradient if missing
    name: "ShipCheck",
    kind: "ai",
    date: "Dec 2026",
    badge: "Pak Angels Cohort 12",
    summary:
      "Automated website QA and readiness platform. Scans any live URL across performance, responsiveness, accessibility, and security, then explains issues in plain English and Urdu with structured fix prompts and a one-click re-test workflow.",
    tech: ["typescript", "react", "node", "express", "mongodb", "playwright", "gemini"],
    highlights: [
      "Automated auditing with Playwright, PageSpeed Insights, and axe-core",
      "Bilingual (English and Urdu) AI issue explanations via Gemini API",
      "One-click Re-test workflow to verify resolved defects",
    ],
    role: "Built for the Pak Angels Gen AI & Agentic AI Hackathon (Cohort 12) under Software Engineering / Developer Tools.",
    metrics: [
      { value: "4", label: "audit pillars" },
      { value: "2", label: "languages (EN & UR)" },
    ],
    sections: [
      {
        title: "What it does",
        items: [
          "Automated website auditing: evaluates live sites across performance, responsiveness, accessibility, and security.",
          "Visual and structural verification: checks broken links and images, captures screenshots, and computes an overall readiness score.",
          "Bilingual AI explanations: uses the Gemini API to translate technical defects into clear English and Urdu explanations paired with structured fix prompts.",
          "One-click Re-test: lets developers and non-technical users quickly re-run checks to confirm issues are resolved.",
        ],
      },
      {
        title: "How it is built",
        items: [
          "Full-stack TypeScript application with a React/Vite frontend, Node.js/Express backend, and MongoDB database.",
          "Playwright headless browser automation for real-page rendering, link/image verification, and screenshots.",
          "PageSpeed Insights API and axe-core integrated for performance metrics and accessibility auditing.",
          "Google Gemini API powers the structured, bilingual issue breakdown and remediation prompts.",
        ],
      },
    ],
    live: "https://shipcheck.skinetic.tech/",
    github: "https://github.com/arbabhussainq/ShipCheck",
    video: "https://www.youtube.com/watch?v=Xlfw5BkpVcw",
  },
  {
    id: "notebase",
    image: "/projects/notebase.png", // screenshot; falls back to a gradient if missing
    name: "NoteBase",
    kind: "mern",
    date: "Apr – May 2026",
    badge: "Built at 10Pearls",
    summary:
      "Full-stack notes app with a rich-text editor, tags, search and a trash you can restore from. Built during my MERN internship track.",
    tech: ["react", "node", "mongodb", "jwt", "vitest", "sonar"],
    highlights: [
      "JWT access/refresh tokens, Google OAuth, email verification",
      "CSV, JSON and PDF import and export",
      "Tested with Vitest and Mocha/Chai, checked with SonarQube",
    ],
    role: "Full-stack build: backend, frontend, tests and code-quality checks.",
    metrics: [
      { value: "3", label: "import/export formats" },
      { value: "2", label: "test suites (client and server)" },
    ],
    sections: [
      {
        title: "Features",
        items: [
          "Rich-text editor (ReactQuill) with tagging, search and sorting.",
          "Soft-delete trash: deleted notes can be restored.",
          "Bulk import and export in CSV, JSON and PDF.",
        ],
      },
      {
        title: "Auth and security",
        items: [
          "JWT access and refresh tokens, Google OAuth sign-in, email verification and password reset.",
        ],
      },
      {
        title: "Quality",
        items: [
          "Frontend tests with Vitest; backend tests with Mocha and Chai.",
          "SonarQube analysis to keep code quality enforced.",
        ],
      },
    ],
    live: "https://notebase-iota.vercel.app/",
    github: "https://github.com/talhaarain54/notebase",
  },
  {
    id: "shopzone",
    image: "/projects/shopzone.png",
    name: "ShopZone",
    kind: "mern",
    date: "Jul – Aug 2026",
    badge: "E-commerce",
    summary:
      "E-commerce app with custom JWT auth, an admin dashboard, a live shopping cart and a hardened Express API.",
    tech: ["react", "node", "express", "mongodb", "tailwind", "jwt"],
    highlights: [
      "httpOnly-cookie JWT with user and admin roles, no auth library",
      "Rate limiting, NoSQL-injection sanitising, Helmet headers",
      "Admin dashboard for products and users",
    ],
    role: "Full-stack build: backend API, frontend and security hardening.",
    metrics: [
      { value: "12", label: "REST routes (auth and products)" },
      { value: "2", label: "roles: user and admin" },
    ],
    sections: [
      {
        title: "Features",
        items: [
          "Product catalogue with a detail page for every product.",
          "Admin-only dashboard: add, update and delete products, list users, change roles and delete accounts.",
          "Shopping cart with add, update and remove, with live state on the client.",
          "Responsive interface built with React 19, React Router 7 and Tailwind CSS 4.",
        ],
      },
      {
        title: "Security",
        items: [
          "Signup, login and logout with a signed JWT in an httpOnly cookie (Bearer header also accepted), so the frontend never touches the raw token.",
          "Admin routes are guarded by isAuthenticated and isAdmin middleware.",
          "Request bodies are stripped of $-prefixed and dotted keys to block NoSQL injection.",
          "Separate rate limits on auth and general API routes, bcrypt password hashing, Helmet and a configurable CORS origin.",
          "express-validator rules on request bodies, plus a seed script for the first admin user.",
        ],
      },
    ],
    live: "https://shopzone-ochre.vercel.app/",
    github: "https://github.com/talhaarain54/shopzone",
  },
  {
    id: "mentora",
    image: "/projects/mentora.png", // screenshot; falls back to a gradient if missing
    name: "Mentora",
    kind: "mern",
    date: "Jan 2025",
    badge: "Hack for Humanity",
    summary:
      "Mentorship platform that connects mentors and mentees. Built in a two-week sprint for a global social-impact hackathon with 1,000+ participants.",
    tech: ["react", "node", "express", "mongodb", "tailwind", "jwt"],
    highlights: [
      "Role-based dashboards for mentors and mentees",
      "Session scheduling that completes itself via Node-Cron",
      "Dark mode and a session feedback system",
    ],
    role: "Built and shipped in a two-week hackathon sprint.",
    metrics: [
      { value: "14", label: "days from idea to demo" },
      { value: "1,000+", label: "hackathon participants" },
    ],
    sections: [
      {
        title: "Features",
        items: [
          "Secure sign-in for mentors and mentees, each with a dashboard tailored to their role.",
          "Meeting management: schedule, manage and monitor mentorship sessions.",
          "Feedback system: mentees rate sessions and mentors learn how to improve.",
          "Dark mode for comfortable use.",
        ],
      },
      {
        title: "How it is built",
        items: [
          "React with Vite, Tailwind CSS, React Router and React Icons on the frontend.",
          "Node.js and Express API with MongoDB, JWT authentication and Bcrypt password hashing.",
          "Express Validator sanitises input.",
          "Node-Cron automatically marks a meeting as completed once its scheduled time has passed.",
        ],
      },
    ],
    live: "https://mentora-eight-indol.vercel.app/",
    video: "https://www.youtube.com/watch?v=36T23IX8ojU",
    github: "https://github.com/talhaarain54/Mentora",
  },
];
