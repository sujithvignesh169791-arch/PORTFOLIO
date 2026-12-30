import { PERSON } from "../lib/site";
import { PROJECTS } from "../content/projects";
import { ROLES } from "../content/experience";
import { EDUCATION, HACKATHON_ACHIEVEMENT } from "../content/achievements";
import { CERTS } from "../content/certifications";
import { TOOLS, SPOKEN_LANGUAGES } from "../content/stack";

export type AssistantAnswer = {
  matchedTopic: string;
  reply: string;
};

export const SUGGESTED_QUESTIONS = [
  "What projects has Sujith built?",
  "Tell me about LEXIAI and AI Monk.",
  "What skills and tech stack does Sujith know?",
  "Tell me about his ULektz internship.",
  "What is his education and CGPA?",
  "What certifications and hackathons has he done?",
  "How can I contact Sujith?",
] as const;

export function answerPortfolioQuestion(input: string): AssistantAnswer {
  const q = input.toLowerCase().trim();
  if (!q) {
    return {
      matchedTopic: "overview",
      reply: `Ask me about ${PERSON.name}'s projects (LEXIAI, AI Monk), skills, ULektz internship, education, certifications, hackathon finishes, or contact links.`,
    };
  }

  if (/\b(lexiai|legal|rag|jwt|multilingual)\b/.test(q)) {
    const lex = PROJECTS.find((p) => p.slug === "lexiai")!;
    return {
      matchedTopic: "lexiai",
      reply: `${lex.title} is an AI LegalTech platform built with React.js and FastAPI. Features include: ${lex.study.features.join("; ")}. Live demo: ${lex.site?.url} and GitHub: ${lex.repo}.`,
    };
  }

  if (/\b(ai monk|monk|interview|nlp|keyword)\b/.test(q)) {
    const monk = PROJECTS.find((p) => p.slug === "ai-monk")!;
    return {
      matchedTopic: "ai-monk",
      reply: `${monk.title} is a Python & NLP career preparation application integrating REST APIs. Features include: ${monk.study.features.join("; ")}. ${monk.repoNote ?? "Source code available on request"}.`,
    };
  }

  if (/\b(project|projects|work|portfolio|built|build)\b/.test(q)) {
    return {
      matchedTopic: "projects",
      reply: `${PERSON.name} has two featured AI & full-stack projects:\n1) LEXIAI (React.js, FastAPI, RAG, JWT) — Legal document analysis, summarization, risky clause identification, entity extraction, RAG Q&A, case recommendations, multilingual support, and report export APIs.\n2) AI Monk (Python, NLP, REST APIs) — Mock interview preparation, NLP resume parsing, technical skill identification, and missing keyword analysis.`,
    };
  }

  if (/\b(intern|internship|ulektz|experience|work experience|company)\b/.test(q)) {
    const role = ROLES[0];
    return {
      matchedTopic: "experience",
      reply: `From ${role.period}, ${PERSON.name} worked as a ${role.role} at ${role.company}. Key responsibilities: ${role.achievements.join(" ")} Skills applied: ${role.skills.join(", ")}.`,
    };
  }

  if (/\b(education|college|degree|cgpa|ifet|school|graduation|hsc|higher secondary)\b/.test(q)) {
    const be = EDUCATION[0];
    const hsc = EDUCATION[1];
    return {
      matchedTopic: "education",
      reply: `${PERSON.name} is pursuing a ${be.degree} at ${be.institution} (${be.period}, ${be.metric}), and completed ${hsc.degree} with ${hsc.metric}.`,
    };
  }

  if (/\b(cert|certificate|certifications|hackathon|hackathons|achievement|achievements|award)\b/.test(q)) {
    return {
      matchedTopic: "achievements",
      reply: `Hackathons: ${HACKATHON_ACHIEVEMENT.summary}\nCertifications:\n- ${CERTS[0].title} (${CERTS[0].issuer}, ${CERTS[0].year})\n- ${CERTS[1].title}`,
    };
  }

  if (/\b(skill|skills|stack|tech|technology|technologies|programming|database|language|languages|spoken|tamil|english)\b/.test(q)) {
    const prog = TOOLS.filter((t) => t.category === "Programming").map((t) => t.name).join(", ");
    const front = TOOLS.filter((t) => t.category === "Frontend Development").map((t) => t.name).join(", ");
    const back = TOOLS.filter((t) => t.category === "Backend Development").map((t) => t.name).join(", ");
    const db = TOOLS.filter((t) => t.category === "Databases").map((t) => t.name).join(", ");
    const ai = TOOLS.filter((t) => t.category === "Artificial Intelligence").map((t) => t.name).join(", ");
    const spoken = SPOKEN_LANGUAGES.map((l) => l.name).join(" and ");
    return {
      matchedTopic: "skills",
      reply: `Technical stack — Programming: ${prog} | Frontend: ${front} | Backend: ${back} | Databases: ${db} | AI: ${ai}. Spoken languages: ${spoken}.`,
    };
  }

  if (/\b(contact|email|mail|hire|linkedin|github|reach|resume|cv|phone)\b/.test(q)) {
    return {
      matchedTopic: "contact",
      reply: `You can reach ${PERSON.name} via Email (${PERSON.email}), LinkedIn (${PERSON.linkedinUrl}), or GitHub (${PERSON.githubUrl}). You can also preview and download the public resume directly from the navigation bar or Contact section.`,
    };
  }

  if (/\b(who|about|sujith|role|bio|hello|hi|hey)\b/.test(q)) {
    return {
      matchedTopic: "about",
      reply: `${PERSON.name} is a ${PERSON.jobTitle} pursuing B.E. CSE at IFET College of Engineering (Expected 2027). ${PERSON.tagline}`,
    };
  }

  return {
    matchedTopic: "fallback",
    reply: `I answer questions strictly from ${PERSON.name}'s verified portfolio and resume. Try asking about his projects (LEXIAI, AI Monk), skills, ULektz internship, IFET education, certifications, hackathon finishes, or contact email/LinkedIn/GitHub.`,
  };
}
