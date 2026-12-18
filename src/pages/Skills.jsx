import {
  SiCss, SiGit, SiHtml5, SiJavascript, SiOpenjdk, SiPostgresql, SiReact, SiTailwindcss, SiCplusplus, SiVite, SiGithub, SiNodedotjs,
} from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import spotlight from "../components/spotlight";
import { useLanguage } from "../LanguageContext";

// Edit the percentages to reflect your current confidence in each skill.
const skills = [
  { name: "HTML", percent: 85 },
  { name: "CSS / Tailwind CSS", percent: 75 },
  { name: "JavaScript", percent: 65 },
  { name: "React", percent: 70 },
  { name: "Java", percent: 70 },
  { name: "PostgreSQL", percent: 80 },
  { name: "Spring Boot", percent: 60 },
  { name: "GitHub", percent: 80 },
];

const toolbox = [
  { name: "HTML5", icon: <SiHtml5 />, color: "#e34f26" },
  { name: "CSS3", icon: <SiCss />, color: "#1572b6" },
  { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
  { name: "React", icon: <SiReact />, color: "#61dafb" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "#38bdf8" },
  { name: "Java", icon: <SiOpenjdk />, color: "#f89820" },
  { name: "C / C++", icon: <SiCplusplus />, color: "#00599c" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169e1" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#5fa04e" },
  { name: "Git", icon: <SiGit />, color: "#f05032" },
  { name: "GitHub", icon: <SiGithub />, color: "var(--fg)" },
  { name: "Vite", icon: <SiVite />, color: "#a855f7" },
];

function Skills() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-[0.95fr_1.05fr] items-start gap-[clamp(40px,7vw,90px)] max-md:grid-cols-1">
      <div>
        <SectionHeading
          index="04"
          eyebrow="Skills"
          title="My technical"
          highlight="toolkit."
          intro="The languages, frameworks and tools I use to design, build and ship web applications — and the ones I’m continuously improving."
        />
        <div className="reveal mt-10 space-y-6" style={{ "--delay": "150ms" }}>
          {skills.map((skill, i) => (
            <div key={skill.name}>
              <div className="mb-2.5 flex items-center justify-between text-sm">
                <span className="font-semibold text-fg">{t(skill.name)}</span>
                <span className="font-mono text-xs text-muted">{skill.percent}%</span>
              </div>
              <div className="h-2 overflow-visible rounded-full bg-line">
                <span
                  className="skill-bar relative block h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                  style={{ "--w": `${skill.percent}%`, "--delay": `${i * 120}ms` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 max-sm:grid-cols-2 md:mt-24">
        {toolbox.map((tool, i) => (
          <div
            className="card reveal group flex flex-col items-center gap-3 rounded-2xl px-4 py-6 text-center"
            style={{ "--delay": `${(i % 6) * 70}ms` }}
            onMouseMove={spotlight}
            key={tool.name}
          >
            <span
              className="text-[34px] text-muted transition duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-[var(--brand)]"
              style={{ "--brand": tool.color }}
            >
              {tool.icon}
            </span>
            <span className="text-xs font-semibold text-muted transition group-hover:text-fg">{t(tool.name)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
