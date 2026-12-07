// Everything the site says lives here. Edit this file to update content.

export const profile = {
  name: "Satyam",
  fullName: "Satyam Chauhan",
  roles: ["Full-stack developer", "Problem solver", "DevOps enthusiast", "GSoC '25 contributor"],
  quote: "Logic is my language, and innovation is my syntax.",
  email: "officialsatyam9665@gmail.com",
  github: "https://github.com/Satyam709",
  linkedin: "https://www.linkedin.com/in/satyam-chauhan-87ba282bb/",
  resume:
    "https://drive.google.com/file/d/18uPhs5M7hKIktSXFImeAhXjv1t_DtcZA/view?usp=drive_link",
  image: "/satyam.webp",
};

export const achievements = [
  {
    value: 2025,
    format: "plain",
    label: "Google Summer of Code",
    detail: "Contributor at the Open Transit Software Foundation, building OneBusAway's integration test system.",
  },
  {
    value: 9667,
    format: "rank",
    label: "JEE Advanced 2023",
    detail: "All India Rank, in the top 0.7% of candidates.",
  },
  {
    value: 99.4,
    format: "percentile",
    label: "JEE Main 2023",
    detail: "Rank 8,875 out of 1.3 million candidates.",
  },
] as const;

export type ArtKind = "harness" | "web" | "compiler" | "flow" | "leetcode";

export const projects: {
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  art: ArtKind;
  accent: string;
}[] = [
  {
    title: "Integration test harness",
    kicker: "Google Summer of Code 2025, OneBusAway",
    description:
      "A Go CLI that runs the whole lifecycle of an integration test: boot the servers, load GTFS transit data, run the suite, tear it down. The Docker harness underneath gives every run a deterministic environment with simulated time, so CI checks real-world transit scenarios the same way every time.",
    tags: ["Go", "Docker", "Integration testing", "CLI", "CI/CD"],
    github: "https://github.com/OneBusAway/api-validator",
    art: "harness",
    accent: "#00ADD8",
  },
  {
    title: "Anant, maths club platform",
    kicker: "Lead developer, NIT Kurukshetra",
    description:
      "The official site of my college's mathematics club. I led the team and owned frontend, backend and deployment, with rendering tuned per page between server and client, and secure sign-in through NextAuth.",
    tags: ["Next.js", "NextAuth.js", "Prisma", "PostgreSQL", "Docker"],
    github: "https://github.com/Anant-WebDev/anant_webapp",
    demo: "https://anantnitkkr.com/",
    art: "web",
    accent: "#6E56CF",
  },
  {
    title: "YAC, yet another compiler",
    kicker: "Compiler from scratch",
    description:
      "A complete compiler pipeline: a hand-written lexer, a recursive descent parser, semantic analysis, and code generation down to assembly.",
    tags: ["C++", "Compiler design", "Assembly", "Recursive descent"],
    github: "https://github.com/Satyam709/Compiler",
    art: "compiler",
    accent: "#F59E0B",
  },
  {
    title: "Flow",
    kicker: "Payment processing platform",
    description:
      "Merchant and customer apps in one TypeScript monorepo, talking to each other through webhooks: a small but complete model of how money moves between a shop, a bank and a buyer.",
    tags: ["TurboRepo", "TypeScript", "Next.js", "Webhooks"],
    github: "https://github.com/Satyam709/Flow",
    art: "flow",
    accent: "#00FFA3",
  },
  {
    title: "LeetCode Enhancer",
    kicker: "Chrome extension",
    description:
      "Adds analytics and insights to LeetCode problem pages by reading and reshaping the page as you browse.",
    tags: ["JavaScript", "Chrome extension", "DOM", "Scraping"],
    github: "https://github.com/Satyam709/LeetcodeEnhancer",
    art: "leetcode",
    accent: "#FFA116",
  },
];

export const journey = [
  {
    date: "Summer 2025",
    title: "Google Summer of Code",
    org: "Open Transit Software Foundation, OneBusAway",
    description:
      "Built a Go CLI that orchestrates integration testing of the OneBusAway servers, plus a Docker test harness with time simulation, deterministic environments and a suite covering real-world scenarios.",
    highlight: true,
  },
  {
    date: "2024 to early 2025",
    title: "Lead full-stack developer",
    org: "Anant, the mathematics club of NIT Kurukshetra",
    description:
      "Built the club's website across frontend, backend and deployment, and led the team that built it with me.",
  },
  {
    date: "Early 2024",
    title: "Smart India Hackathon finalist",
    org: "National-level competition",
    description: "Reached the finals with a team solution to a real-world problem statement.",
  },
  {
    date: "Mid 2023 onward",
    title: "DevOps and cloud",
    org: "Independent projects",
    description:
      "Cloud-native tooling, CI/CD pipelines and container orchestration, in service of faster deploys and more reliable systems.",
  },
  {
    date: "Late 2023",
    title: "Algorithms, Part I and II",
    org: "Princeton University, Robert Sedgewick",
    description: "Graph algorithms, sorting, searching and string processing, both courses completed.",
  },
  {
    date: "Early to mid 2023",
    title: "Web development foundations",
    org: "Self-taught, through projects",
    description: "Modern frameworks, responsive design and RESTful APIs, front to back.",
  },
  {
    date: "2020 to 2022",
    title: "Java programmer",
    org: "Coursework and personal projects",
    description: "Where it started: object-oriented programming, data structures and algorithms.",
  },
];

export const skills = [
  { title: "Backend", body: "API design, server logic, microservices and performance tuning." },
  { title: "Frontend", body: "Responsive interfaces, state management and fast rendering." },
  { title: "DevOps", body: "CI/CD, containers, infrastructure as code, monitoring." },
  { title: "Problem solving", body: "Algorithms, data structures, system design, debugging." },
];
