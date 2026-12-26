import {
  SiReact, SiRedux, SiTailwindcss, SiHtml5, SiCss, SiJavascript, SiPython,
  SiNodedotjs, SiExpress, SiDjango, SiMongodb, SiMysql, SiPostgresql, SiGit,
  SiGithub, SiPostman, SiSonarqubeserver, SiFlutter, SiFlask, SiGooglegemini,
  SiJsonwebtokens, SiVitest, SiTypescript
} from "react-icons/si";
import { FaTheaterMasks } from "react-icons/fa";
import { FaJava, FaDatabase, FaAws } from "react-icons/fa";
import { TbApi } from "react-icons/tb";

// color: brand colour. "currentColor" is used for logos that are black in
// their brand palette so they stay visible in both light and dark mode.
export const TECH = {
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  playwright: { label: "Playwright", Icon: FaTheaterMasks, color: "#f0c800" },
  js: { label: "JavaScript", Icon: SiJavascript, color: "#f0c800" },
  python: { label: "Python", Icon: SiPython, color: "#3776ab" },
  java: { label: "Java", Icon: FaJava, color: "#e76f00" },
  sql: { label: "SQL", Icon: FaDatabase, color: "#4f8fd1" },
  react: { label: "React.js", Icon: SiReact, color: "#22b8e0" },
  redux: { label: "Redux Toolkit", Icon: SiRedux, color: "#8a4fd6" },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#14b8c4" },
  html: { label: "HTML", Icon: SiHtml5, color: "#e34f26" },
  css: { label: "CSS", Icon: SiCss, color: "#2965f1" },
  node: { label: "Node.js", Icon: SiNodedotjs, color: "#4caf50" },
  express: { label: "Express", Icon: SiExpress, color: "currentColor" },
  django: { label: "Django", Icon: SiDjango, color: "#1f9d6b" },
  rest: { label: "REST APIs", Icon: TbApi, color: "#0ea5e9" },
  mysql: { label: "MySQL", Icon: SiMysql, color: "#00849c" },
  mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  postgres: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4a7fb5" },
  git: { label: "Git", Icon: SiGit, color: "#f05032" },
  github: { label: "GitHub", Icon: SiGithub, color: "currentColor" },
  postman: { label: "Postman", Icon: SiPostman, color: "#ff6c37" },
  sonar: { label: "SonarQube", Icon: SiSonarqubeserver, color: "#4e9bcd" },
  flutter: { label: "Flutter", Icon: SiFlutter, color: "#2cb3f5" },
  flask: { label: "Flask", Icon: SiFlask, color: "currentColor" },
  gemini: { label: "Google Gemini", Icon: SiGooglegemini, color: "#7b8cff" },
  aws: { label: "AWS", Icon: FaAws, color: "#ff9900" },
  jwt: { label: "JWT", Icon: SiJsonwebtokens, color: "#e83e8c" },
  vitest: { label: "Vitest", Icon: SiVitest, color: "#8bc34a" },
};
