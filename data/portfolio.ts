// Everything the site says lives here. Edit this file to update content.

export const profile = {
  name: "Satyam",
  fullName: "Satyam Chauhan",
  roles: ["Software engineer", "Systems builder", "Problem solver", "GSoC '25 contributor", "Ex-HSBC SWE intern"],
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
    value: 9665,
    format: "rank",
    label: "JEE Advanced 2023",
    detail: "All India Rank, in the top 0.7% of candidates.",
  },
  {
    value: 99.44,
    format: "percentile",
    label: "JEE Main 2023",
    detail: "Rank 8,875 out of 1.3 million candidates.",
  },
] as const;

export type ArtKind = "harness" | "dfs" | "compiler" | "runtime" | "leetcode";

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
    title: "Distributed file system",
    kicker: "Go, Raft, gRPC",
    description:
      "A file system in the spirit of GFS and HDFS. Three metadata nodes keep the namespace consistent through Raft, while storage nodes move chunks between each other directly, so file data never passes through the metadata layer. When a node stops sending heartbeats, its chunks are copied elsewhere within seconds and checked with SHA-256.",
    tags: ["Go", "Raft", "gRPC", "BoltDB", "Docker"],
    github: "https://github.com/Satyam709/distributed-fs",
    art: "dfs",
    accent: "#00ADD8",
  },
  {
    title: "YAC, yet another compiler",
    kicker: "Compiler from scratch",
    description:
      "A compiler for a small statically typed language, written from scratch in C++: a tokenizer, a recursive descent parser over a 20-rule grammar, type checking with scoped symbol tables, constant propagation and dead code elimination, then x86 assembly out the other end.",
    tags: ["C++", "Compiler design", "x86 assembly", "Recursive descent"],
    github: "https://github.com/Satyam709/yac",
    art: "compiler",
    accent: "#F59E0B",
  },
  {
    title: "PER, portable execution runtime",
    kicker: "VS Code extension",
    description:
      "A fork of Google's Colab extension for VS Code that turns it into a portable notebook runtime: several accounts at once, storage that survives between sessions, server mounting and file upload, and sessions that recover on their own when a runtime crashes or the server drops.",
    tags: ["TypeScript", "VS Code API", "Google Colab", "Notebooks"],
    github: "https://github.com/Satyam709/PER",
    art: "runtime",
    accent: "#F9AB00",
  },
  {
    title: "LeetCode Enhancer",
    kicker: "Chrome extension",
    description:
      "A Chrome and Firefox extension that reads LeetCode's pages as you browse and adds what they leave out: difficulty, acceptance rate and company tags inline, with filtering and sorting over your problems.",
    tags: ["JavaScript", "Browser extension", "DOM", "Chrome", "Firefox"],
    github: "https://github.com/Satyam709/LeetcodeEnhancer",
    art: "leetcode",
    accent: "#FFA116",
  },
];

export const journey = [
  {
    date: "June to July 2026",
    title: "Software engineering intern",
    org: "HSBC, Pune",
    description:
      "Windows Server automation in Go and PowerShell. Built an agent that watches 50+ Windows services across enterprise applications and flags outages early, cutting time to detect by about 40%, a log pipeline that finds recurring failure patterns, and scripts that generate deployment config for dev, staging and prod.",
    highlight: true,
  },
  {
    date: "Summer 2025",
    title: "Google Summer of Code",
    org: "Open Transit Software Foundation, OneBusAway",
    description:
      "Built the integration test system for OneBusAway, a transit platform used by 100+ agencies: a Go orchestrator that provisions servers, loads real GTFS feeds, runs 30+ scenarios and tears everything down, reproducible in Docker on any machine or CI run.",
  },
  {
    date: "2024 to early 2025",
    title: "Lead developer",
    org: "Anant, the mathematics club of NIT Kurukshetra",
    description: "Led the team that built and deployed the club's platform, and owned it end to end.",
  },
  {
    date: "2024",
    title: "Smart India Hackathon finalist",
    org: "National-level competition",
    description: "Reached the finals with a team solution to a real-world problem statement.",
  },
  {
    date: "2023",
    title: "B.Tech in AI and machine learning",
    org: "National Institute of Technology, Kurukshetra",
    description: "Joined after JEE Advanced (AIR 9665). CGPA 8.66, graduating in 2027.",
  },
];

export const skills = [
  { title: "Systems and backend", body: "Go, concurrency, gRPC and REST, and distributed systems that keep working when a node dies." },
  { title: "Infrastructure", body: "Docker, Kubernetes, Linux, CI/CD and the automation that keeps services healthy." },
  { title: "Compilers and tooling", body: "Parsers, code generation, test harnesses and editor extensions: tools for other developers." },
  { title: "Problem solving", body: "1600+ on CodeChef, 450+ LeetCode problems, and a habit of finding out why." },
];
