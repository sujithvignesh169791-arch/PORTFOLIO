export type Tool = {
  name: string;
  group: "Languages" | "Frameworks" | "Data & Ops" | "AI Tools";
  src?: string;
  mono?: string;
  color?: string;
};

export const TOOLS: Tool[] = [
  {
    name: "Java",
    mono: "Ja",
    color: "#4151cd",
    group: "Languages",
  },
  {
    name: "Python",
    mono: "Py",
    color: "#cd4222",
    group: "Languages",
  },
  {
    name: "SQL",
    mono: "SQ",
    color: "#11725e",
    group: "Languages",
  },
  {
    name: "React.js",
    mono: "Re",
    color: "#7a32ba",
    group: "Frameworks",
  },
  {
    name: "CSS3",
    mono: "CS",
    color: "#4151cd",
    group: "Frameworks",
  },
  {
    name: "Node.js",
    mono: "No",
    color: "#cd4222",
    group: "Frameworks",
  },
  {
    name: "Express.js",
    mono: "Ex",
    color: "#11725e",
    group: "Frameworks",
  },
  {
    name: "FastAPI",
    mono: "Fa",
    color: "#7a32ba",
    group: "Frameworks",
  },
  {
    name: "MySQL",
    mono: "My",
    color: "#4151cd",
    group: "Data & Ops",
  },
  {
    name: "Supabase",
    mono: "Su",
    color: "#cd4222",
    group: "Data & Ops",
  },
  {
    name: "Docker",
    mono: "Do",
    color: "#11725e",
    group: "Data & Ops",
  },
  {
    name: "GitHub",
    mono: "Gi",
    color: "#7a32ba",
    group: "Data & Ops",
  },
  {
    name: "Postman",
    mono: "Po",
    color: "#4151cd",
    group: "Data & Ops",
  },
  {
    name: "Cursor",
    mono: "Cu",
    color: "#cd4222",
    group: "AI Tools",
  },
  {
    name: "Copilot",
    mono: "Co",
    color: "#11725e",
    group: "AI Tools",
  },
  {
    name: "Antigravity",
    mono: "An",
    color: "#7a32ba",
    group: "AI Tools",
  },
];
