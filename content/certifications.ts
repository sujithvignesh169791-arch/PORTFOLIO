export type Cert = {
  no: string;
  issuer: string | null;
  logo?: { src: string; aspect: number };
  imageSrc?: string;
  downloadName?: string;
  title: string;
  year: string | null;
  credentialId: string | null;
  credentialUrl?: string;
  verified: boolean;
  summary: string;
  skills: string[];
  metric?: { value: string; label: string };
  fr?: { title?: string; skills?: string[]; metricLabel?: string };
};

export const CERTS: Cert[] = [
  {
    no: "01",
    title: "Web Development Internship Certificate",
    issuer: "uLektz Learning Solutions Pvt Ltd, Chennai",
    imageSrc: "/images/certificates/ulektz-internship-certificate.jpeg",
    downloadName: "Sujithkumar-P-uLektz-Internship-Certificate.jpeg",
    year: "12 Feb 2025 – 22 Feb 2025 (10 Days)",
    credentialId: null,
    verified: true,
    summary:
      "Awarded upon completing the 10-day Web Development Internship at uLektz Learning Solutions Pvt Ltd (12 February 2025 – 22 February 2025), building responsive components, integrating REST APIs, and collaborating with QA and senior engineers.",
    skills: ["Responsive Web Design", "REST APIs", "Agile & Version Control", "Functional Testing"],
  },
  {
    no: "02",
    title: "Advanced AI Tools & Technologies",
    issuer: null,
    year: null,
    credentialId: null,
    verified: false,
    summary:
      "Focused on practical generative AI tooling, LLM workflows, prompt engineering, and modern AI-assisted software development.",
    skills: ["Generative AI", "LLMs", "AI Development Tools", "Applied Workflows"],
  },
];
