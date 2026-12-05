import type { IconType } from "react-icons";
import {
  SiShopify,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMongodb,
  SiMysql,
  SiPython,
  SiDjango,
  SiGraphql,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJira,
  SiPostman,
  SiFigma,
} from "react-icons/si";
import { RiFileExcel2Fill } from "react-icons/ri";
import { FiCode } from "react-icons/fi";

export type SkillRing = "core" | "inner" | "middle" | "outer";

export type Skill = {
  id: string;
  name: string;
  icon: IconType;
  color: string;
  ring: SkillRing;
  pairs: string[];
};

// Pulled from Technical Skills: Shopify + Liquid at the core, React/Next/TS
// for storefronts & extensions, backend/DB stack, and workflow/collaboration tools.
export const SKILLS: Skill[] = [
  {
    id: "shopify",
    name: "Shopify",
    icon: SiShopify,
    color: "#95BF47",
    ring: "core",
    pairs: ["liquid", "react", "nextjs", "node", "graphql", "git"],
  },
  {
    id: "liquid",
    name: "Liquid",
    icon: FiCode,
    color: "#8FCB5C",
    ring: "core",
    pairs: ["shopify", "html5", "css3", "javascript", "git"],
  },
  // Inner ring: Frontend & Extensions
  {
    id: "react",
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
    ring: "inner",
    pairs: ["shopify", "nextjs", "typescript", "node", "graphql", "tailwind"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    ring: "inner",
    pairs: ["react", "typescript", "tailwind", "node", "graphql"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    ring: "inner",
    pairs: ["react", "nextjs", "javascript", "node", "graphql"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    ring: "inner",
    pairs: ["liquid", "react", "typescript", "node", "html5", "css3"],
  },
  {
    id: "html5",
    name: "HTML5",
    icon: SiHtml5,
    color: "#E34F26",
    ring: "inner",
    pairs: ["liquid", "css3", "javascript"],
  },
  {
    id: "css3",
    name: "CSS3",
    icon: SiCss,
    color: "#2F9FD1",
    ring: "inner",
    pairs: ["liquid", "html5", "tailwind", "react"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
    ring: "inner",
    pairs: ["react", "nextjs", "css3", "figma"],
  },
  // Middle ring: Backend & APIs
  {
    id: "node",
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#5FA04E",
    ring: "middle",
    pairs: ["shopify", "react", "nextjs", "typescript", "express", "graphql", "mongodb"],
  },
  {
    id: "express",
    name: "Express.js",
    icon: SiExpress,
    color: "#ffffff",
    ring: "middle",
    pairs: ["node", "mongodb", "mysql", "postman"],
  },
  {
    id: "graphql",
    name: "Admin GraphQL",
    icon: SiGraphql,
    color: "#E10098",
    ring: "middle",
    pairs: ["shopify", "react", "nextjs", "node", "postman"],
  },
  {
    id: "python",
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    ring: "middle",
    pairs: ["django", "mysql", "excel", "postman"],
  },
  {
    id: "django",
    name: "Django",
    icon: SiDjango,
    color: "#2E7D5B",
    ring: "middle",
    pairs: ["python", "mysql", "git"],
  },
  // Outer ring: Data & Workflow
  {
    id: "mongodb",
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    ring: "outer",
    pairs: ["node", "express"],
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
    ring: "outer",
    pairs: ["node", "express", "python", "django"],
  },
  {
    id: "git",
    name: "Git",
    icon: SiGit,
    color: "#F05032",
    ring: "outer",
    pairs: ["github", "gitlab", "shopify", "liquid"],
  },
  {
    id: "github",
    name: "GitHub",
    icon: SiGithub,
    color: "#ffffff",
    ring: "outer",
    pairs: ["git", "nextjs", "shopify"],
  },
  {
    id: "gitlab",
    name: "GitLab",
    icon: SiGitlab,
    color: "#FC6D26",
    ring: "outer",
    pairs: ["git", "jira", "shopify"],
  },
  {
    id: "jira",
    name: "Jira",
    icon: SiJira,
    color: "#2684FF",
    ring: "outer",
    pairs: ["gitlab", "github", "figma", "excel"],
  },
  {
    id: "excel",
    name: "Excel",
    icon: RiFileExcel2Fill,
    color: "#2EA868",
    ring: "outer",
    pairs: ["shopify", "jira", "python"],
  },
  {
    id: "postman",
    name: "Postman",
    icon: SiPostman,
    color: "#FF6C37",
    ring: "outer",
    pairs: ["graphql", "express", "node", "python"],
  },
  {
    id: "figma",
    name: "Figma",
    icon: SiFigma,
    color: "#F24E1E",
    ring: "outer",
    pairs: ["tailwind", "react", "shopify", "jira"],
  },
];
