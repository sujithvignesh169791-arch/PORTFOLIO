export type Cert = {
  no: string; 
  
  issuer: string | null;
  
  logo?: { src: string; aspect: number };
  title: string;
  year: string | null;
  credentialId: string | null;
  credentialUrl?: string;
  verified: boolean;
  skills: string[];
  metric?: { value: string; label: string };
  fr?: { title?: string; skills?: string[]; metricLabel?: string };
};

export const CERTS: Cert[] = [
  {
    "no": "2.1",
    "title": "Web Development Internship Certificate",
    "issuer": "ULektz",
    "year": "2024",
    "credentialId": null,
    "verified": false,
    "skills": [
      "Responsive design",
      "REST APIs"
    ]
  },
  {
    "no": "2.2",
    "title": "Advanced AI Tools & Technologies",
    "issuer": null,
    "year": null,
    "credentialId": null,
    "verified": false,
    "skills": [
      "Generative AI",
      "AI tools"
    ]
  }
];
