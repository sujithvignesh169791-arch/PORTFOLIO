export type Chapter = {
  id: string;
  year: string;
  title: string;
  place: string;
  story: string;
  bridge: string;
  fr?: { title?: string; place?: string; story?: string; bridge?: string };
};

export const CHAPTERS: Chapter[] = [
  {
    "id": "intern",
    "year": "2024",
    "title": "Web development",
    "place": "ULektz",
    "story": "I built responsive components and connected them to REST APIs for an education platform.",
    "bridge": "Code reviews and QA helped me trace bugs across the stack."
  },
  {
    "id": "degree",
    "year": "2027",
    "title": "Computer science",
    "place": "IFET College of Engineering, Villupuram",
    "story": "I\u2019m pursuing a B.E. in Computer Science and Engineering. My projects explore legal research and interview preparation.",
    "bridge": "Expected graduation in 2027 \u00b7 CGPA 7.7/10"
  }
];
