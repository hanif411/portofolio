export interface Profile {
  name: string;
  title: string;
  status: string;
  summary: string;
  cvPath: string;
  cvFileName: string;
}

export const profile: Profile = {
  name: "Hanif Sholihin",
  title: "Full Stack Engineer",
  status: "Full Stack Engineer @ Solaria",
  summary:
    "Full Stack Engineer who ships production systems end to end, from requirements and UAT to monitoring. Builds Go microservices and Next.js frontends across a nationwide multi-outlet platform, cut a government tax system's API response time from ~5–6 s to ~200 ms, and runs AI in production: RAG, vector search, and live voice.",
  cvPath: "/Hanif-Sholihin-CV.pdf",
  cvFileName: "Hanif-Sholihin-CV.pdf",
};
