import type { IconType } from "react-icons";
import {
  SiShopify,
  SiReact,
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
  SiPostman,
} from "react-icons/si";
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

// Pulled straight from the resume's Technical Skills section: Shopify +
// Liquid at the core, the React/Node toolbox for apps and extensions, the
// backend/database stack, and the tools used day to day.
export const SKILLS: Skill[] = [
  {
    id: "shopify",
    name: "Shopify",
    icon: SiShopify,
    color: "#95BF47",
    ring: "core",
    pairs: ["liquid", "react", "node", "graphql", "git"],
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
    pairs: ["shopify", "node", "graphql", "javascript", "css3"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    ring: "inner",
    pairs: ["liquid", "react", "node", "html5", "css3"],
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
    pairs: ["liquid", "html5", "react", "javascript"],
  },
  // Middle ring: Backend & APIs
  {
    id: "node",
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#5FA04E",
    ring: "middle",
    pairs: ["shopify", "react", "express", "graphql", "mongodb"],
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
    pairs: ["shopify", "react", "node", "postman"],
  },
  {
    id: "python",
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    ring: "middle",
    pairs: ["django", "mysql", "postman"],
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
    pairs: ["github", "shopify", "liquid"],
  },
  {
    id: "github",
    name: "GitHub",
    icon: SiGithub,
    color: "#ffffff",
    ring: "outer",
    pairs: ["git", "shopify"],
  },
  {
    id: "postman",
    name: "Postman",
    icon: SiPostman,
    color: "#FF6C37",
    ring: "outer",
    pairs: ["graphql", "express", "node", "python"],
  },
];
