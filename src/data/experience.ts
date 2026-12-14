export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  periodStart: string;
  periodEnd: string;
  isCurrent: boolean;
  location: string;
  highlights: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: "nusa-prima-pangan",
    title: "Full Stack Engineer",
    company: "PT Nusa Prima Pangan (Solaria)",
    period: "Nov 2026 — Present",
    periodStart: "2026-11",
    periodEnd: "Present",
    isCurrent: true,
    location: "Jakarta, Indonesia",
    highlights: [
      "Work across a platform of 10+ production modules (SSO portal, HRIS, accounting, operations audit, BI reporting), building microservices in Go, gRPC, PostgreSQL, and sqlc with Next.js frontends as one of two full-stack engineers reporting directly to the Head of IT.",
      "Built real-time chat over WebSocket, peer-to-peer voice and video calling with WebRTC, and AI-assisted triage that uses vector embeddings and k-NN search to suggest ticket category, priority, and type, integrated with the Master, HRIS, and Notification services over gRPC.",
      "Defined a DDD-based backend standard — one repository per service, gRPC plus REST, sqlc — documented as team guidelines, and manage the team's development VM.",
      "Gather requirements directly from internal users and run UAT to close the gap between business expectations and shipped features.",
    ],
    skills: [
      "Go (Golang)",
      "gRPC",
      "PostgreSQL",
      "sqlc",
      "Next.js",
      "WebSocket",
      "WebRTC",
      "Vector Embeddings",
      "Domain-Driven Design",
      "UAT",
    ],
  },
  {
    id: "digi-sistem-solusindo",
    title: "Back End Engineer",
    company: "PT Digi Sistem Solusindo",
    period: "Feb 2026 — Nov 2026",
    periodStart: "2026-02",
    periodEnd: "2026-11",
    isCurrent: false,
    location: "Jakarta, Indonesia",
    highlights: [
      "Optimized a legacy regional government tax system (property, hotel, and restaurant tax) whose list endpoints returned 100–1,000 records in ~5–6 s by adding pagination, database indexing, and Redis caching, bringing response time down to ~200 ms.",
      "Replaced slow ILIKE searches with PostgreSQL trigram (pg_trgm) indexes, accepting slower inserts as a deliberate trade-off for a read-heavy workload.",
      "Built Go APIs integrating with a regional bank for secure financial data exchange and reporting, and monitored production with Prometheus, Grafana, and Loki.",
      "Acted as a liaison between stakeholders and the development team, collaborating with Project Managers, Team Leads, and Frontend Engineers, and used AI-assisted tooling to generate and verify unit tests.",
    ],
    skills: [
      "Go (Golang)",
      "PostgreSQL",
      "pg_trgm",
      "Redis",
      "Prometheus",
      "Grafana",
      "Loki",
      "Linux",
    ],
  },
  {
    id: "dumbways",
    title: "Full Stack Developer (Internship)",
    company: "PT Dumbways Indonesia Teknologi",
    period: "Dec 2025 — Jan 2026",
    periodStart: "2025-12",
    periodEnd: "2026-01",
    isCurrent: false,
    location: "Tangerang, Indonesia",
    highlights: [
      "Developed scalable web applications using Go (Golang) and Next.js, implementing Redis caching and Socket.io to deliver high-performance, real-time user experiences with minimal latency.",
      "Architected backend systems with PostgreSQL and Prisma ORM, integrating a payment gateway and automated webhooks for secure, seamless transaction handling.",
      "Collaborated within a fast-paced Agile team, participating in sprint planning and rigorous code reviews via Git/GitHub to maintain strict clean code standards and system stability.",
    ],
    skills: [
      "Go (Golang)",
      "Next.js",
      "Socket.io",
      "Redis",
      "PostgreSQL",
      "Prisma",
      "Payment Gateway",
      "Agile / Scrum",
    ],
  },
  {
    id: "toko-imam-syafii",
    title: "IT & Digital Operations",
    company: "Toko Imam Syafii",
    period: "Jan 2024 — Aug 2025",
    periodStart: "2024-01",
    periodEnd: "2025-08",
    isCurrent: false,
    location: "Bekasi, Indonesia",
    highlights: [
      "Led the migration of legacy POS systems to Odoo ERP, synchronizing complex inventory databases to maintain data integrity between stock levels and sales reports.",
      "Built an internal automation to upload supplier invoices, eliminating manual data entry, and optimized the WordPress site and digital catalog.",
      "Managed network infrastructure and hardware systems, providing remote and on-site troubleshooting to guarantee system uptime for daily operations.",
    ],
    skills: [
      "Odoo ERP",
      "POS Migration",
      "WordPress",
      "Process Automation",
      "Network Infrastructure",
      "Database Synchronization",
    ],
  },
];
