import {
  SiNextdotjs,
  SiTailwindcss,
  SiPython,
  SiTypescript,
  SiReact,
  SiHtml5,
  SiCss,
  SiPhp,
  SiGithub,
  SiFigma,
  SiFirebase,
  SiNodedotjs,
  SiPandas,
  SiScikitlearn,
} from "react-icons/si";
import type { IconType } from "react-icons";

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string;
};

export type Tech = {
  name: string;
  icon: IconType;
  accent: string;
};

export const recentTech: Tech[] = [
  { name: "Next.js", icon: SiNextdotjs, accent: "from-zinc-500 to-zinc-900" },
  { name: "Tailwind", icon: SiTailwindcss, accent: "from-cyan-400 to-teal-500" },
  { name: "Python", icon: SiPython, accent: "from-blue-500 to-yellow-400" },
  { name: "TypeScript", icon: SiTypescript, accent: "from-sky-500 to-blue-700" },
  { name: "React", icon: SiReact, accent: "from-cyan-300 to-blue-500" },
];

export const skillGroups: SkillGroup[] = [
  { title: "Programming", items: ["Python", "Java", "PHP"] },
  { title: "Web Dev", items: ["HTML", "CSS", "Next.js", "Tailwind CSS"] },
  { title: "ML & Data", items: ["Pandas", "NumPy", "Scikit-Learn"] },
  {
    title: "Others",
    items: ["GitHub", "Firebase", "Node.js", "IoT Systems"],
  },
  {
    title: "Creative Tools",
    items: ["Adobe Illustrator", "Adobe Photoshop", "Capture One"],
  }
];

export const skillIcons: Record<string, IconType> = {
  Python: SiPython,
  PHP: SiPhp,
  HTML: SiHtml5,
  CSS: SiCss,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  GitHub: SiGithub,
  Firebase: SiFirebase,
  "Node.js": SiNodedotjs,
  Figma: SiFigma,
  Pandas: SiPandas,
  NumPy: SiPython,
  "Scikit-Learn": SiScikitlearn,
};

export const timeline = [
  {
    level: "University",
    title: "BSc Cloud Computing and IoT",
    place: "University of Zimbabwe",
    years: "2024 - Present",
    detail:
      "Relevant Coursework: Web and Mobile Computing, Artificial Intelligence & Expert Systems, Database Design & Development, Data Structures & Algorithms, Machine Learning, and Software Engineering",
  },
  {
    level: "Secondary School",
    title: "Advanced Level",
    place: "Prince Edward School",
    years: "2022 - 2023",
    detail:
      "Obtained 9 points in Pure Mathematics, Computer Science and Physics.",
  },
  {
    level: "Secondary School",
    title: "Ordinary Level",
    place: "Prince Edward School",
    years: "2020 - 2021",
    detail:
      "Obtained 9 O Levels including Mathematics, English and ICT Fundamentals.",
  }
];

export const interests = [
  { title: "Endurance Running", image: "/images/interests/running.jpg" },
  { title: "Photography", image: "/images/interests/photography.jpg" },
  { title: "Community Engagement", image: "/images/interests/community.jpg" },
  { title: "Graphic Design", image: "/images/interests/design.png" },
];

export const projects = [
  {
    title: "RunBuddy (AI Fitness Coach)",
    tags: ["Flask", "Groq AI API", "Python", "Tailwind CSS"],
    description: "An intelligent running companion application that leverages generative AI to analyze athletic performance data and deliver dynamic, responsive training schedules.",
    image: "/images/projects/runbuddy.png",
  },
  {
    title: "GasGuard IoT (Smart Mining Helmet)",
    tags: ["Physical Computing", "Embedded C/C++", "IoT Hardware Architecture"],
    description: "A safety-critical wearable IoT prototype engineered for hazardous industrial environments, implementing strict hardware interrupts and semaphores for real-time sensor processing and toxic gas detection.",
    image: "/images/projects/gasguard.png",
  },
  {
    title: "Finance Manager Application",
    tags: ["Python", "PyQt", "SQLite"],
    description: "A clean internal accounting and digital management tool engineered during community service to automate expense tracking, asset spreadsheets, and operational workflows.",
    image: "/images/projects/finance-manager.svg",
  },
];
