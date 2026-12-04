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

export type Skill = {
  id: string;
  name: string;
  icon: IconType;
  color: string;
};

// Pulled straight from the resume's Technical Skills section: Shopify +
// Liquid at the core, the React/Node toolbox for apps and extensions, the
// backend/database stack, and the tools used day to day.
export const SKILLS: Skill[] = [
  { id: "shopify", name: "Shopify", icon: SiShopify, color: "#95BF47" },
  { id: "liquid", name: "Liquid", icon: FiCode, color: "#8FCB5C" },
  { id: "react", name: "React", icon: SiReact, color: "#61DAFB" },
  { id: "node", name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { id: "express", name: "Express.js", icon: SiExpress, color: "#ffffff" },
  { id: "javascript", name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { id: "html5", name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { id: "css3", name: "CSS3", icon: SiCss, color: "#2F9FD1" },
  { id: "mongodb", name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { id: "mysql", name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { id: "python", name: "Python", icon: SiPython, color: "#3776AB" },
  { id: "django", name: "Django", icon: SiDjango, color: "#2E7D5B" },
  { id: "graphql", name: "Admin GraphQL", icon: SiGraphql, color: "#E10098" },
  { id: "git", name: "Git", icon: SiGit, color: "#F05032" },
  { id: "github", name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { id: "postman", name: "Postman", icon: SiPostman, color: "#FF6C37" },
];
