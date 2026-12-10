import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiGit,
  SiDocker,
  SiPostman,
  SiVercel,
  SiJsonwebtokens,
} from "react-icons/si";

import { FiLink, FiShield, FiServer } from "react-icons/fi";

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "Next.js", level: 85, icon: SiNextdotjs },
      { name: "React", level: 85, icon: SiReact },
      { name: "TypeScript", level: 80, icon: SiTypescript },
      { name: "JavaScript (ES6+)", level: 85, icon: SiJavascript },
      { name: "Tailwind CSS", level: 85, icon: SiTailwindcss },
      { name: "HTML5 & CSS3", level: 90, icon: SiHtml5 },
      { name: "Figma", level: 70, icon: SiFigma },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 75, icon: SiNodedotjs },
      { name: "Express.js", level: 75, icon: SiExpress },
      { name: "REST APIs", level: 80, icon: FiLink },
      { name: "JWT & Clerk auth", level: 75, icon: SiJsonwebtokens },
      { name: "Role-based access control", level: 75, icon: FiShield },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", level: 80, icon: SiPostgresql },
      { name: "Prisma ORM", level: 80, icon: SiPrisma },
      { name: "Supabase", level: 80, icon: SiSupabase },
    ],
  },
  {
    title: "Tools & Deployment",
    items: [
      { name: "Git & GitHub", level: 85, icon: SiGit },
      { name: "Vercel", level: 85, icon: SiVercel },
      { name: "Per-client deployments", level: 75, icon: FiServer },
      { name: "Postman", level: 70, icon: SiPostman },
      { name: "Docker", level: 55, icon: SiDocker },
    ],
  },
];
