// Personal portfolio data and configuration
export const image = "/satyam-prof_1.png";
export const email = "officialsatyam9665@gmail.com";
export const githubUrl = "https://github.com/Satyam709";
export const linkedinUrl =
  "https://www.linkedin.com/in/satyam-chauhan-87ba282bb/";
// export const twitterUrl = "https://x.com/satyam9665";
export const twitterUrl = linkedinUrl;
export const resumeUrl =
  "https://drive.google.com/file/d/18uPhs5M7hKIktSXFImeAhXjv1t_DtcZA/view?usp=drive_link";

export const experiences = [
  {
    date: "Summer 2025",
    title: "Google Summer of Code 2025",
    company: "Open Transit Software Foundation (OneBusAway)",
    description:
      "Developed a CLI tool in Golang to orchestrate integration testing of the OneBusAway servers, and built a Docker-based test harness with features such as time simulation, deterministic environments, and a comprehensive test suite for validating various real-world scenarios.",
  },
  {
    date: "2024 – Early 2025",
    title: "Lead Full-Stack Developer",
    company:
      "Anant – The Mathematical Club @ National Institute of Technology, Kurukshetra",
    description:
      "Developed a modern, fully functional website for the college’s official mathematics club, handling frontend, backend, and deployment. Oversaw all aspects of development and managed the team.",
  },
  {
    date: "Early 2024",
    title: "Smart India Hackathon Finalist",
    company: "National-Level Competition",
    description:
      "Developed an innovative solution as a college finalist in the Smart India Hackathon, solving real-world problems through technology and teamwork.",
  },
  {
    date: "Mid 2023 - Present",
    title: "DevOps & Cloud Enthusiast",
    company: "Independent Projects",
    description:
      "Exploring cloud-native technologies, CI/CD pipelines, and container orchestration to streamline deployments and improve system reliability.",
  },
  {
    date: "Late 2023",
    title: "Advanced Algorithms & Data Structures",
    company: "Self-Learning (Princeton University - Robert Sedgewick)",
    description:
      "Completed both 'Algorithms, Part I & II' courses, mastering key concepts like graph algorithms, sorting, searching, and string processing.",
  },
  {
    date: "Early 2023 - Mid 2023",
    title: "Web Development Foundations",
    company: "Self-Learning & Projects",
    description:
      "Gained expertise in frontend and backend technologies, focusing on modern frameworks, responsive design, and RESTful APIs.",
  },
  {
    date: "2020 - 2022",
    title: "Java Programmer",
    company: "Self-Learning & Academic Projects",
    description:
      "Developed a strong foundation in object-oriented programming, data structures, and algorithms through academic coursework and personal projects.",
  },
];

export const projects = [
  {
    title: "Integration Test Harness (Google Summer of Code 2025)",
    description:
      "Developed a CLI tool in Go to orchestrate integration testing, automating the lifecycle of test environments including server instantiation, GTFS data loading, and test execution. Built a Docker-based test harness with deterministic, reproducible environments to strengthen CI/CD workflows and validate real-world scenarios.",
    image: "/api-validator.png",
    tags: ["Go", "Docker", "Integration Testing", "CLI Tool", "CI/CD"],
    github: "https://github.com/OneBusAway/api-validator",
    demo: "#",
  },
  {
    title: "Math Club Website",
    description:
      "Mathematics club website with optimized SSR/CSR techniques and secure authentication",
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    tags: ["Next.js", "NextAuth.js", "Prisma ORM", "PostgreSQL", "Docker"],
    github: "https://github.com/Anant-WebDev/anant_webapp",
    demo: "https://anantnitkkr.com/",
  },
  {
    title: "YAC (Yet Another Compiler)",
    description:
      "A full-fledged compiler implementing lexical analysis, parsing, semantic analysis, and code generation",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["C++", "Compiler Design", "Assembly", "Recursive Descent Parser"],
    github: "https://github.com/Satyam709/Compiler",
    demo: "#",
  },
  {
    title: "Leetcode Enhancer",
    description:
      "Chrome extension providing analytics and insights for LeetCode problems",
    image:
      "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80",
    tags: [
      "JavaScript",
      "Web Scraping",
      "Chrome Extension",
      "DOM Manipulation",
    ],
    github: "https://github.com/Satyam709/LeetcodeEnhancer",
    demo: "#",
  },
  {
    title: "Flow - Payment Processing Platform",
    description:
      "Comprehensive payment platform with merchant and customer applications",
    image:
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80",
    tags: ["TurboRepo", "TypeScript", "Next.js", "Webhooks", "Monorepo"],
    github: "https://github.com/Satyam709/Flow",
    demo: "#",
  },
];
