export type HackathonHighlight = {
  id: string;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  period: string;
  metric: string;
  location?: string;
  highlights: string[];
};

export const HACKATHON_ACHIEVEMENT: HackathonHighlight = {
  id: "hackathons",
  title: "Hackathons — Top 10 Finishes",
  badge: "Competitive Engineering",
  summary:
    "Competed in multiple hackathons and earned top 10 finishes, strengthening technical execution by solving practical engineering problems under tight deadlines.",
  highlights: [
    "Multiple hackathon participations with consistent top 10 placements",
    "Rapid prototyping across full-stack web and applied AI problem statements",
    "Collaborative problem solving, debugging, and live technical pitching",
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: "ifet",
    institution: "IFET College of Engineering, Villupuram",
    degree: "B.E. in Computer Science and Engineering",
    period: "Expected 2027",
    metric: "CGPA 7.7 / 10",
    highlights: [
      "Building full-stack web applications and applied AI systems alongside core CS coursework.",
      "Focused on Data Structures, Object-Oriented Programming, REST APIs, and RAG/NLP architectures.",
    ],
  },
  {
    id: "hsc",
    institution: "Higher Secondary (Class XII)",
    degree: "Higher Secondary Certificate",
    period: "Completed",
    metric: "79%",
    highlights: [
      "Strong foundation in mathematics, analytical reasoning, and computer fundamentals.",
    ],
  },
];
