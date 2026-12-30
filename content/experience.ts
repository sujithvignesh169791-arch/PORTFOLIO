export type Role = {
  company: string;
  role: string;
  type: "Internship" | "Full-time" | "Hackathon" | "Freelance";
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  outcome: string;
  skills: string[];
  color: string;
  fg: "light" | "dark";
  logo?: {
    src: string;
    variant: "tile" | "plate";
    aspect: number;
    placement?: "right" | "below";
  };
  fr?: { role?: string; summary?: string; outcome?: string; achievements?: string[] };
};

export const ROLES: Role[] = [
  {
    company: "ULektz",
    role: "Web Development Intern",
    type: "Internship",
    location: "EdTech Platform",
    period: "12 Feb 2025 – 22 Feb 2025 (10 Days)",
    summary:
      "Built responsive web components and integrated REST APIs for an education technology platform.",
    achievements: [
      "Built responsive web components and integrated REST APIs into production-facing features.",
      "Tested web features and collaborated with senior developers and QA engineers to debug and resolve functional issues.",
      "Participated in code reviews and used version control to coordinate changes with an Agile development team.",
    ],
    outcome: "Delivered tested UI components and resolved functional defects through Agile code reviews and QA collaboration.",
    skills: [
      "Responsive Web Components",
      "REST API Integration",
      "Functional Testing",
      "Debugging",
      "Code Reviews",
      "Agile Collaboration",
      "Version Control",
      "QA Collaboration",
    ],
    color: "#C2410C",
    fg: "light",
  },
];
