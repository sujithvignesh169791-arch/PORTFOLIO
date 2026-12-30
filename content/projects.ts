export type Study = {
  role: string;
  timeline: string;
  context: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: { layer: string; detail: string }[];
  process: { title: string; body: string }[];
  decisions: { title: string; why: string }[];
  challenges: { challenge: string; resolution: string }[];
  outcomes: string[];
  futureImprovements: string[];
  reflection: string;
  note?: string;
};

export type StudyFr = Partial<Study>;

export type Cover = {
  bg: string;
  ink: "light" | "dark";
  src?: string;
  aspect?: number;
  variant?: "brand" | "photo";
  focus?: string;
  mark?: string;
};

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  year: string;
  oneLiner: string;
  contribution: string;
  coverLabel: string;
  cover?: Cover;
  site?: { url: string; label: string };
  repo?: string;
  repoNote?: string;
  award?: string;
  study: Study;
  fr?: {
    title?: string;
    oneLiner?: string;
    contribution?: string;
    tags?: string[];
    study?: StudyFr;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "lexiai",
    title: "LEXIAI",
    tags: ["React.js", "FastAPI", "RAG", "JWT", "Multilingual"],
    year: "AI · LegalTech",
    oneLiner: "Legal document analysis and case recommendations across scanned and multilingual documents.",
    contribution:
      "Built a React.js and FastAPI platform for document summarization, risky clause detection, RAG Q&A, and authenticated report exports.",
    coverLabel: "LEXIAI",
    cover: {
      bg: "#171717",
      ink: "light",
      src: "/images/projects/lexiai-preview.png",
      variant: "photo",
      focus: "center top",
    },
    site: {
      url: "https://final-project-blond-seven-72.vercel.app/",
      label: "Live Demo",
    },
    repo: "https://github.com/sujithvignesh169791-arch/FINAL-PROJECT",
    study: {
      role: "Full Stack Developer",
      timeline: "Featured AI Project",
      context:
        "Legal practitioners and researchers often review lengthy contracts, judgments, and scanned PDFs across multiple languages before identifying key clauses or relevant precedents.",
      problem:
        "How can a reader quickly surface risky clauses, extract legal entities, and ask grounded questions across long or scanned multilingual legal documents?",
      solution:
        "Designed and built a React.js and FastAPI application pairing document ingestion with LLM summarization, risky clause flagging, legal entity extraction, RAG-based question answering, case recommendations, and JWT-protected report export APIs.",
      features: [
        "Legal document analysis and concise document summarization",
        "Risky clause identification and legal entity extraction",
        "RAG-based conversational question answering grounded in document passages",
        "Related case recommendations and multilingual document review support",
        "JWT authentication and REST APIs for exporting AI-generated reports",
      ],
      architecture: [
        {
          layer: "Frontend (React.js)",
          detail: "Interactive document upload, clause/entity review workspace, chat Q&A interface, and report export controls.",
        },
        {
          layer: "Backend API (FastAPI + Python)",
          detail: "REST endpoints handling JWT authentication, document parsing, multilingual processing, and report export generation.",
        },
        {
          layer: "AI & Retrieval Pipeline (RAG + LLMs)",
          detail: "Passage chunking and retrieval-augmented generation to supply document context for Q&A, clause risk flags, and case recommendations.",
        },
      ],
      process: [
        {
          title: "Document Ingestion & Multilingual Handling",
          body: "Processed uploaded and scanned legal documents into clean searchable text while supporting multilingual document review.",
        },
        {
          title: "Clause, Entity & RAG Analysis",
          body: "Implemented summarization, risky clause detection, legal entity extraction, RAG-based Q&A, and case recommendations.",
        },
        {
          title: "Authentication & Report Export",
          body: "Added JWT authentication and REST endpoints so authenticated users can export structured AI-generated reports.",
        },
      ],
      decisions: [
        {
          title: "Retrieval-Augmented Generation (RAG)",
          why: "Retrieving relevant document passages grounds language model answers in actual source clauses rather than generic responses.",
        },
        {
          title: "FastAPI + JWT REST Architecture",
          why: "Typed Python endpoints pair naturally with NLP/LLM workflows while JWT secures user sessions and report export routes.",
        },
      ],
      challenges: [
        {
          challenge: "Keeping answers relevant across long multi-page legal documents.",
          resolution: "Used retrieval-augmented generation to isolate pertinent passages before generating summaries and answers.",
        },
        {
          challenge: "Securing user-triggered AI report exports.",
          resolution: "Protected export endpoints behind JWT authentication and structured REST API validation.",
        },
      ],
      outcomes: [
        "Unified legal document summarization, risky clause detection, entity extraction, and RAG Q&A into one workflow.",
        "Enabled multilingual review, related case recommendations, and authenticated report exports via REST APIs.",
      ],
      futureImprovements: [
        "Side-by-side clause diff view for comparing contract revisions.",
        "Batch multi-document indexing with saved workspace collections.",
      ],
      reflection:
        "The reliability of an AI legal assistant depends as much on clean text extraction and passage retrieval as on the language model itself.",
    },
  },
  {
    slug: "ai-monk",
    title: "AI Monk",
    tags: ["Python", "NLP", "REST APIs"],
    year: "AI · CareerTech",
    oneLiner: "Mock interview preparation and NLP-driven resume analysis for job seekers.",
    contribution:
      "Built a Python application using NLP and REST APIs to parse candidate details, identify technical skills, and highlight missing keywords.",
    coverLabel: "AI Monk",
    cover: {
      bg: "#C2410C",
      ink: "light",
      mark: "AI Monk",
    },
    repoNote: "Source code available on request",
    study: {
      role: "Developer",
      timeline: "Featured AI Project",
      context:
        "Job seekers preparing for technical interviews often struggle to see which skills their resume actually communicates versus what role descriptions expect.",
      problem:
        "How can candidates combine mock interview preparation with automated, objective feedback on technical skills and missing keywords in their resume?",
      solution:
        "Built a Python application integrating mock interview practice with an NLP resume parsing pipeline and REST APIs that extract candidate data, detect technical skills, and highlight missing keywords.",
      features: [
        "Mock interview preparation workflow paired with resume feedback",
        "Automated resume parsing and NLP-based candidate information extraction",
        "Technical skill identification from unstructured resume text",
        "Keyword gap analysis highlighting skills missing from a candidate's resume",
        "REST API integration for on-demand automated resume analysis",
      ],
      architecture: [
        {
          layer: "REST API Layer",
          detail: "Accepts resume payloads and returns structured skill detections, extracted entities, and missing keyword gaps.",
        },
        {
          layer: "NLP Processing Module (Python)",
          detail: "Extracts candidate details, normalizes technical terms, and compares detected skills against target skill sets.",
        },
        {
          layer: "Interview Practice Flow",
          detail: "Connects extracted resume signals with mock interview preparation so candidates can focus on relevant gaps.",
        },
      ],
      process: [
        {
          title: "Resume Parsing & NLP Extraction",
          body: "Built a Python module using natural language processing to extract structured candidate information from resumes.",
        },
        {
          title: "Skill & Missing Keyword Analysis",
          body: "Implemented technical skill identification and keyword comparison to highlight skills missing from a candidate's resume.",
        },
        {
          title: "REST API Integration",
          body: "Exposed automated analysis endpoints so the mock interview experience stays synchronized with updated resumes.",
        },
      ],
      decisions: [
        {
          title: "Dedicated REST APIs for Resume Analysis",
          why: "Decoupling analysis behind REST endpoints lets the interview platform re-evaluate updated resumes immediately.",
        },
      ],
      challenges: [
        {
          challenge: "Inconsistent resume formatting and skill phrasing across candidates.",
          resolution: "Used NLP text extraction and keyword normalization to identify technical terms reliably across varied layouts.",
        },
      ],
      outcomes: [
        "Combined mock interview preparation with automated NLP resume parsing in one Python-powered platform.",
        "Surfaced both identified technical skills and missing keywords through structured REST API responses.",
      ],
      futureImprovements: [
        "Role-specific interview question generation tailored to detected skill gaps.",
        "Exportable preparation checklists linked to missing resume keywords.",
      ],
      reflection:
        "Highlighting missing keywords gives candidates an actionable checklist—though reviewing a resume is only the starting point for real interview readiness.",
    },
  },
];
