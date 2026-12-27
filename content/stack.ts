export type Tool = {
  name: string;
  group: "AI" | "Design" | "Build" | "Creative";
  src?: string;
  mono?: string;
  color?: string;
};

export const TOOLS: Tool[] = [
  {
    "name": "Java",
    "mono": "Ja",
    "color": "#4151cd",
    "group": "Build"
  },
  {
    "name": "Python",
    "mono": "Py",
    "color": "#cd4222",
    "group": "Build"
  },
  {
    "name": "SQL",
    "mono": "SQ",
    "color": "#11725e",
    "group": "Build"
  },
  {
    "name": "React.js",
    "mono": "Re",
    "color": "#7a32ba",
    "group": "Build"
  },
  {
    "name": "CSS3",
    "mono": "CS",
    "color": "#4151cd",
    "group": "Build"
  },
  {
    "name": "Node.js",
    "mono": "No",
    "color": "#cd4222",
    "group": "Build"
  },
  {
    "name": "Express.js",
    "mono": "Ex",
    "color": "#11725e",
    "group": "Build"
  },
  {
    "name": "FastAPI",
    "mono": "Fa",
    "color": "#7a32ba",
    "group": "Build"
  },
  {
    "name": "MySQL",
    "mono": "My",
    "color": "#4151cd",
    "group": "Build"
  },
  {
    "name": "Supabase",
    "mono": "Su",
    "color": "#cd4222",
    "group": "Build"
  },
  {
    "name": "Docker",
    "mono": "Do",
    "color": "#11725e",
    "group": "Build"
  },
  {
    "name": "GitHub",
    "mono": "Gi",
    "color": "#7a32ba",
    "group": "Build"
  },
  {
    "name": "Postman",
    "mono": "Po",
    "color": "#4151cd",
    "group": "Build"
  },
  {
    "name": "Cursor",
    "mono": "Cu",
    "color": "#cd4222",
    "group": "Build"
  },
  {
    "name": "Copilot",
    "mono": "Co",
    "color": "#11725e",
    "group": "Build"
  },
  {
    "name": "Antigravity",
    "mono": "An",
    "color": "#7a32ba",
    "group": "Build"
  }
];
