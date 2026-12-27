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
    "company": "ULektz",
    "role": "Web Development Intern",
    "type": "Internship",
    "location": "EdTech",
    "period": "2024",
    "summary": "I built responsive components for an education platform.",
    "achievements": [
      "Integrated REST APIs into web features.",
      "Tested and debugged components with developers and QA."
    ],
    "outcome": "Resolved functionality issues through testing and code review.",
    "skills": [
      "REST APIs",
      "Agile",
      "Version control"
    ],
    "color": "#5240cc",
    "fg": "light"
  }
];
