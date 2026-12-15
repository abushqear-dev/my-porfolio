import type { ImageMetadata } from "astro";

import portrait from "../assets/my-photo.jpeg";
import anjezBoardDark from "../assets/screenshots/anjez/board-dark.jpg";
import anjezBoardLight from "../assets/screenshots/anjez/board-light.jpg";
import anjezAuthDark from "../assets/screenshots/anjez/auth-dark.jpg";
import anjezAuthLight from "../assets/screenshots/anjez/auth-light.jpg";
import hakikaArticleDark from "../assets/screenshots/al-hakika/article-dark.jpg";
import hakikaArticleLight from "../assets/screenshots/al-hakika/article-light.jpg";
import hakikaAuth from "../assets/screenshots/al-hakika/auth.jpg";
import cqPoster from "../assets/screenshots/codequest/poster.jpg";
import cqMenu from "../assets/screenshots/codequest/main-menu.jpg";
import cqRegistration from "../assets/screenshots/codequest/registration.jpg";
import cqNews from "../assets/screenshots/codequest/news-updates.jpg";

export const person = {
  name: "Mohammed Abu-Shqear",
  firstName: "Mohammed",
  role: "Software Engineer",
  location: "Amman, Jordan",
  email: "m.abushqear.dev@gmail.com",
  phone: "+962 78 974 5350",
  linkedin: "https://www.linkedin.com/in/abushqear-dev/",
  github: "https://github.com/abushqear-dev",
  resume: "/resume.pdf",
  resumeFileName: "Mohammed-Abu-Shqear-CV.pdf",
  site: "https://abushqear.dev",
  portrait: portrait as ImageMetadata,
  headline: "Full-stack engineer and game studio co-founder.",
  intro:
    "I build web products with React and Node, and lead production at BURAQ Games Studio.",
  bio: "Software Engineer with full-stack experience in React, Next.js, Node.js and PostgreSQL, and a background in game development with Unity and Godot. Co-Founder of BURAQ Games Studio, where I combine hands-on engineering and UI/UX design with building the studio's culture, processes and internal tools.",
};

export const facts = [
  { label: "Based in", value: "Amman, Jordan" },
  { label: "Studied", value: "Computer Science, Yarmouk University" },
  { label: "Co-founder", value: "BURAQ Games Studio" },
];

export type Shot = { src: ImageMetadata; alt: string; theme?: "dark" | "light" };

export type Project = {
  id: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  points: string[];
  stack?: string[];
  link?: { href: string; label: string };
  shots?: Shot[];
};

export const nowBuilding: Project = {
  id: "wastons-gone",
  title: "Wastons Gone",
  period: "September 2026 to present",
  role: "Project Manager",
  summary:
    "BURAQ Games Studio's first full production: a PC game in development, targeting release on Steam.",
  points: [
    "Leading planning, scheduling and cross-discipline coordination toward a planned December 2026 milestone.",
    "Designed and drove a two-phase production framework covering GDD breakdown, team and role structure, backlog creation and milestone timelines.",
    "Iterating the framework mid-production based on continuous evaluation.",
    "Running cycle planning, stand-ups and review and approval workflows to keep the backlog moving and unblock leads.",
  ],
};

export const nowFacts = [
  { label: "Role", value: "Project Manager" },
  { label: "Platform", value: "PC on Steam" },
  { label: "Milestone", value: "December 2026" },
];

export const featured: Project[] = [
  {
    id: "anjez",
    title: "Anjez",
    period: "December 2025 to January 2026",
    role: "User Experience Engineer",
    summary:
      "A web task manager that helps people organize, track and manage tasks, designed in Arabic with light and dark themes.",
    points: [
      "Built the frontend with Next.js, React, TypeScript and Tailwind CSS, focused on performance and usability.",
      "Implemented the backend with Node.js, Express.js, Prisma ORM and PostgreSQL.",
      "Designed the full UI and UX in Figma.",
      "Used Claude Code and Codex to speed up prototyping and iteration across frontend and backend.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Figma"],
    shots: [
      { src: anjezBoardDark, alt: "Anjez task board in the dark theme", theme: "dark" },
      { src: anjezBoardLight, alt: "Anjez task board in the light theme", theme: "light" },
      { src: anjezAuthDark, alt: "Anjez sign in and register screen, dark theme", theme: "dark" },
      { src: anjezAuthLight, alt: "Anjez sign in and register screen, light theme", theme: "light" },
    ],
  },
  {
    id: "codequest",
    title: "CodeQuest",
    period: "February to June 2024",
    role: "User Experience Engineer",
    summary:
      "A Unity educational prototype that gamifies learning to program, using adaptive difficulty shaped by each learner's career interests.",
    points: [
      "Built an adaptive-difficulty system that guides users through technical concepts.",
      "Collaborated on game mechanics and learning flow to improve player retention.",
      "Took a complete game level from Figma mockups to a playable Unity build.",
      "Created the promotional materials, including the official poster.",
    ],
    stack: ["Unity", "Figma"],
    link: { href: "https://github.com/abushqear-dev/CodeQuest", label: "View on GitHub" },
    shots: [
      { src: cqPoster, alt: "CodeQuest official poster artwork" },
      { src: cqMenu, alt: "CodeQuest main menu screen" },
      { src: cqRegistration, alt: "CodeQuest terminal-style registration screen" },
      { src: cqNews, alt: "CodeQuest news and updates panel" },
    ],
  },
  {
    id: "al-hakika",
    title: "Al-Hakika",
    period: "May to July 2025",
    role: "User Experience Engineer",
    summary:
      "A news website designed to deliver timely, accurate content, with an Arabic reading experience built for fast scanning.",
    points: [
      "Built the article reading experience and the authentication flow with light and dark themes.",
      "Focused the interface on fast scanning and readability for timely news.",
      "Designed and implemented both visual themes end to end.",
    ],
    shots: [
      { src: hakikaArticleDark, alt: "Al-Hakika article page in the dark theme", theme: "dark" },
      { src: hakikaArticleLight, alt: "Al-Hakika article page in the light theme", theme: "light" },
      { src: hakikaAuth, alt: "Al-Hakika sign in and register screen" },
    ],
  },
];

export const studioWork = [
  {
    title: "HEXYBER",
    period: "January to April 2026",
    role: "Game Developer",
    text: "A 3D multiplayer game built in Godot with Blender assets. I built the online system that lets players host or join rooms by IP and port, the core mechanics, and the 3D asset pipeline.",
  },
  {
    title: "Brackeys Jam 2026",
    period: "August 2026",
    role: "Team Lead",
    text: "Led BURAQ Games Studio's jam entry and developed an early daily-progress framework that later matured into the studio's full production framework.",
    link: {
      href: "https://excalidraw.com/#json=kYicVSBtBGUpfxCPlb62T,Zr2DzTN0VES3DH-HUDzBUw",
      label: "Concept UI",
    },
  },
];

export const experience = [
  {
    company: "BURAQ Games Studio",
    role: "Co-Founder",
    period: "January 2026 to present",
    where: "Remote",
    points: [
      "Shaped the studio's vision, mission and strategy, and wrote and designed the BURAQ Studio Charters.",
      "Managed game design, development planning, team coordination and production.",
      "Built the studio's infrastructure and framework: a sustainable, process-driven system that maximizes team productivity.",
      "Wrote and maintained studio documentation, and restructured communication and community channels.",
      "Designed the UI and UX of the studio website and internal apps, and introduced management tools including a new-hire meeting template and an org management tool in progress.",
    ],
    tools: ["Unity", "Godot", "Blender", "GitHub", "Gitea", "Plane", "Figma"],
  },
  {
    company: "Black Iris",
    role: "Software Engineer",
    period: "September 2024 to September 2025",
    where: "Amman",
    points: [
      "Contributed to the development and maintenance of software features.",
      "Debugged issues, reviewed code and improved system reliability with the team.",
      "Worked across frontend and backend using modern development practices.",
    ],
    tools: [],
  },
  {
    company: "Trek Medics International",
    role: "Full-Stack Engineer",
    period: "January 2023 to July 2024",
    where: "Remote",
    points: [
      "Built and maintained full-stack features for internal and user-facing workflows.",
      "Integrated APIs and improved communication between system components.",
      "Collaborated remotely to deliver stable, user-focused updates.",
    ],
    tools: [],
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TanStack Query", "Tailwind", "Figma"] },
  {
    group: "Backend",
    items: ["TypeScript", "JavaScript", ".NET", "Node.js", "Express.js", "C#", "Java", "Python", "PHP", "Laravel"],
  },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Drizzle ORM"] },
  { group: "APIs and tools", items: ["RESTful APIs", "Git and GitHub", "Docker", "Gitea", "Plane", "Notion"] },
  { group: "Game development", items: ["Godot", "GDScript", "Unity", "3D modeling"] },
  { group: "AI", items: ["Prompt engineering", "Claude Code", "Codex", "Kimi"] },
  { group: "Production", items: ["Project management", "Production planning", "Agile-style frameworks"] },
  {
    group: "Working style",
    items: ["Teamwork", "Time management", "Dependability", "Organization", "Adaptability", "Continuous learning"],
  },
];
