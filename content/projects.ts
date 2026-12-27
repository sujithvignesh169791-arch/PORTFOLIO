export type Study = {
  role: string;
  timeline: string;
  context: string;
  problem: string;
  process: { title: string; body: string }[];
  decisions: { title: string; why: string }[];
  outcomes: string[];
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
    "slug": "lexiai",
    "title": "LEXIAI",
    "tags": [
      "React.js",
      "FastAPI",
      "RAG"
    ],
    "year": "AI",
    "oneLiner": "Legal research across scanned and multilingual documents.",
    "contribution": "I built a document assistant that summarizes clauses, flags risks and recommends cases.",
    "coverLabel": "LEXIAI",
    "cover": {
      "bg": "#263bc1",
      "ink": "light",
      "mark": "LEXIAI"
    },
    "repo": "https://github.com/sujithvignesh169791-arch/FINAL-PROJECT",
    "study": {
      "role": "Developer",
      "timeline": "Project",
      "context": "Legal research across scanned and multilingual documents.",
      "problem": "How can a reader find relevant clauses in a long legal document, even when the pages are scans?",
      "process": [
        {
          "title": "Input",
          "body": "I used OCR to turn scanned pages into searchable text."
        },
        {
          "title": "Analysis",
          "body": "I built a document assistant that summarizes clauses, flags risks and recommends cases."
        }
      ],
      "decisions": [
        {
          "title": "Retrieval-augmented generation",
          "why": "Retrieving passages gives the language model context for questions about a document."
        }
      ],
      "outcomes": [
        "Users can extract legal entities, ask follow-up questions and export reports through authenticated APIs."
      ],
      "reflection": "The quality of a document answer starts with the text extracted from the page."
    }
  },
  {
    "slug": "ai-monk",
    "title": "AI Monk",
    "tags": [
      "Python",
      "NLP",
      "REST APIs"
    ],
    "year": "AI",
    "oneLiner": "Mock interviews and resume analysis for job seekers.",
    "contribution": "I built a Python parser that identifies technical skills and highlights missing keywords.",
    "coverLabel": "AI Monk",
    "cover": {
      "bg": "#be3820",
      "ink": "light",
      "mark": "AI Monk"
    },
    "repo": "https://github.com/sujithvignesh169791-arch/figma-site",
    "study": {
      "role": "Developer",
      "timeline": "Project",
      "context": "Mock interviews and resume analysis for job seekers.",
      "problem": "Candidates need to see which skills their resume communicates before an interview.",
      "process": [
        {
          "title": "Input",
          "body": "The parser extracts candidate information from resume text."
        },
        {
          "title": "Analysis",
          "body": "I built a Python parser that identifies technical skills and highlights missing keywords."
        }
      ],
      "decisions": [
        {
          "title": "REST APIs",
          "why": "An API lets the interview platform request a fresh analysis when the resume changes."
        }
      ],
      "outcomes": [
        "Candidates can review identified skills and missing keywords alongside mock interview practice."
      ],
      "reflection": "A missing keyword is a prompt to review the resume. It cannot establish what a candidate knows."
    }
  }
];
