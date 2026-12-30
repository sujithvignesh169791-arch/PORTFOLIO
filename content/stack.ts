export type SkillCategory =
  | "Programming"
  | "Frontend Development"
  | "Backend Development"
  | "Databases"
  | "Artificial Intelligence"
  | "Development Tools"
  | "Core Concepts"
  | "Soft Skills";

export type Tool = {
  name: string;
  category: SkillCategory;
  mono: string;
  color: string;
  usedIn?: string[];
  summary?: string;
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  "Programming",
  "Frontend Development",
  "Backend Development",
  "Databases",
  "Artificial Intelligence",
  "Development Tools",
  "Core Concepts",
  "Soft Skills",
];

export const SPOKEN_LANGUAGES = [
  { name: "Tamil", note: "Spoken & Native" },
  { name: "English", note: "Professional Working Proficiency" },
] as const;

export const TOOLS: Tool[] = [
  // Programming
  {
    name: "Java",
    category: "Programming",
    mono: "Ja",
    color: "#EA580C",
    summary: "Object-oriented programming and data structures.",
  },
  {
    name: "Python",
    category: "Programming",
    mono: "Py",
    color: "#F97316",
    usedIn: ["LEXIAI", "AI Monk"],
    summary: "FastAPI backends, NLP pipelines, and LLM/RAG workflows.",
  },
  {
    name: "SQL",
    category: "Programming",
    mono: "SQ",
    color: "#0F766E",
    summary: "Relational schema querying and database management.",
  },

  // Frontend Development
  {
    name: "React.js",
    category: "Frontend Development",
    mono: "Re",
    color: "#2563EB",
    usedIn: ["LEXIAI", "ULektz"],
    summary: "Component-driven interfaces and responsive client applications.",
  },
  {
    name: "CSS3",
    category: "Frontend Development",
    mono: "CS",
    color: "#4F46E5",
    usedIn: ["LEXIAI", "ULektz"],
    summary: "Modern layouts, Grid/Flexbox, custom properties, and motion.",
  },
  {
    name: "Responsive Design",
    category: "Frontend Development",
    mono: "RD",
    color: "#C2410C",
    usedIn: ["ULektz", "LEXIAI"],
    summary: "Adaptive web components tested across mobile, tablet, and desktop.",
  },

  // Backend Development
  {
    name: "Node.js",
    category: "Backend Development",
    mono: "No",
    color: "#15803D",
    summary: "Server-side JavaScript runtime for web applications.",
  },
  {
    name: "Express.js",
    category: "Backend Development",
    mono: "Ex",
    color: "#404040",
    summary: "Lightweight routing and middleware for Node.js APIs.",
  },
  {
    name: "FastAPI",
    category: "Backend Development",
    mono: "Fa",
    color: "#0D9488",
    usedIn: ["LEXIAI"],
    summary: "High-performance Python REST APIs for AI and document services.",
  },
  {
    name: "REST APIs",
    category: "Backend Development",
    mono: "AP",
    color: "#F97316",
    usedIn: ["LEXIAI", "AI Monk", "ULektz"],
    summary: "API design, frontend integration, and automated report/analysis endpoints.",
  },
  {
    name: "JWT",
    category: "Backend Development",
    mono: "JW",
    color: "#9333EA",
    usedIn: ["LEXIAI"],
    summary: "Token-based authentication securing protected report export endpoints.",
  },

  // Databases
  {
    name: "MySQL",
    category: "Databases",
    mono: "My",
    color: "#0369A1",
    summary: "Structured relational data storage and SQL queries.",
  },
  {
    name: "Supabase",
    category: "Databases",
    mono: "Su",
    color: "#16A34A",
    summary: "Postgres-backed application data and platform tooling.",
  },

  // Artificial Intelligence
  {
    name: "NLP",
    category: "Artificial Intelligence",
    mono: "NL",
    color: "#C2410C",
    usedIn: ["AI Monk"],
    summary: "Extracting candidate details, technical skills, and missing keywords from resumes.",
  },
  {
    name: "Large Language Models",
    category: "Artificial Intelligence",
    mono: "LM",
    color: "#EA580C",
    usedIn: ["LEXIAI"],
    summary: "Document summarization, risky clause flagging, and entity extraction.",
  },
  {
    name: "RAG",
    category: "Artificial Intelligence",
    mono: "RA",
    color: "#7C3AED",
    usedIn: ["LEXIAI"],
    summary: "Retrieval-augmented generation for grounded legal Q&A.",
  },
  {
    name: "Generative AI",
    category: "Artificial Intelligence",
    mono: "GA",
    color: "#F97316",
    usedIn: ["LEXIAI"],
    summary: "Applied generative AI tools and report synthesis workflows.",
  },

  // Development Tools
  {
    name: "GitHub",
    category: "Development Tools",
    mono: "GH",
    color: "#171717",
    usedIn: ["LEXIAI", "AI Monk", "ULektz"],
    summary: "Source hosting, pull requests, and collaborative version control.",
  },
  {
    name: "Postman",
    category: "Development Tools",
    mono: "Po",
    color: "#EA580C",
    usedIn: ["LEXIAI", "AI Monk", "ULektz"],
    summary: "Testing REST endpoints, payloads, and JWT auth flows.",
  },
  {
    name: "Docker",
    category: "Development Tools",
    mono: "Do",
    color: "#0284C7",
    summary: "Containerized environments for reproducible builds and services.",
  },
  {
    name: "VS Code",
    category: "Development Tools",
    mono: "VS",
    color: "#2563EB",
    summary: "Primary editor for React, TypeScript, Node.js, and FastAPI.",
  },
  {
    name: "IntelliJ IDEA",
    category: "Development Tools",
    mono: "IJ",
    color: "#C2410C",
    summary: "Java development, debugging, and OOP workflows.",
  },
  {
    name: "GitHub Copilot",
    category: "Development Tools",
    mono: "Co",
    color: "#0F766E",
    summary: "AI-assisted coding and boilerplate acceleration.",
  },
  {
    name: "Cursor",
    category: "Development Tools",
    mono: "Cu",
    color: "#4F46E5",
    summary: "AI-native code editor for rapid full-stack iteration.",
  },

  // Core Concepts
  {
    name: "Data Structures",
    category: "Core Concepts",
    mono: "DS",
    color: "#C2410C",
    summary: "Problem solving, algorithmic thinking, and efficient data modeling.",
  },
  {
    name: "Object-Oriented Programming",
    category: "Core Concepts",
    mono: "OO",
    color: "#0369A1",
    summary: "Modular class design and reusable abstractions in Java and Python.",
  },
  {
    name: "Agile & Code Reviews",
    category: "Core Concepts",
    mono: "Ag",
    color: "#15803D",
    usedIn: ["ULektz"],
    summary: "Coordinating changes with QA and senior engineers via version control.",
  },

  // Soft Skills
  {
    name: "Reasoning",
    category: "Soft Skills",
    mono: "Re",
    color: "#EA580C",
    summary: "Structured analytical debugging across frontend and backend stacks.",
  },
  {
    name: "Problem Solving",
    category: "Soft Skills",
    mono: "PS",
    color: "#F97316",
    summary: "Validated through hackathons (top 10 finishes) and QA resolution.",
  },
  {
    name: "Leadership",
    category: "Soft Skills",
    mono: "Le",
    color: "#C2410C",
    summary: "Taking ownership of full-stack AI features from design to delivery.",
  },
  {
    name: "Management",
    category: "Soft Skills",
    mono: "Ma",
    color: "#0F766E",
    summary: "Coordinating sprint deliverables, milestones, and technical scope.",
  },
  {
    name: "Communication",
    category: "Soft Skills",
    mono: "Cm",
    color: "#2563EB",
    usedIn: ["ULektz"],
    summary: "Clear collaboration across developers, QA engineers, and code reviews.",
  },
];
