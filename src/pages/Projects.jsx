import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import spotlight from "../components/spotlight";
import { useState,useEffect  } from "react";
import { useLanguage } from "../LanguageContext";

// Replace links / descriptions with your own projects as you build them.
const projects = [
  {
    title: "Personal Portfolio Website",
    category: "Front-End · Featured",
    description:
      "The site you’re looking at — a responsive portfolio with light/dark themes, scroll animations, an EmailJS contact form and a Telegram feedback channel.",
    tags: ["React", "Tailwind CSS", "Vite", "EmailJS"],
    live: "https://personal-web-frontend-blue.vercel.app",
    code: "https://github.com/seabrothna835-tech",
    gradient: "from-[#1d4ed8] via-[#0ea5e9] to-[#22d3ee]",
  },
  {
    title: "Telegram Notification API",
    category: "Back-End",
    description:
      "A lightweight REST service that receives messages from web forms and forwards them instantly to Telegram, so no visitor feedback is ever missed.",
    tags: ["Node.js", "REST API", "Telegram Bot", "Render"],
    code: "https://github.com/seabrothna835-tech",
    gradient: "from-[#0f172a] via-[#1e3a8a] to-[#3b82f6]",
  },
  {
    title: "Vehicle web application",
    category: "Full Stack",
    description:
      "A CRUD application for managing vehicles, drivers and maintenance records, with a normalized relational schema and search and filtering.",
    tags: ["Java", "PostgreSQL", "React Js", "Telegram Bot","EmailJS"],
    live: "https://vechicle-website.vercel.app/",
    code: "https://github.com/seabrothna835-tech/vechicle_website.git",
    gradient: "from-[#312e81] via-[#4f46e5] to-[#06b6d4]",
  },
];

function Projects() {
  const { t } = useLanguage();
  const [count, setCount] = useState(projects.length);
  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);
  return (
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          index="05"
          eyebrow="Projects"
          title="Selected"
          highlight="work."
          intro="A few projects that show how I approach problems — from interface design to APIs and databases."
        />
        <a
          className="reveal group inline-flex items-center gap-2 text-sm font-bold text-fg no-underline transition hover:text-accent"
          href="https://github.com/seabrothna835-tech"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub /> {t("View all on GitHub")} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <div className="mt-14 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {projects.map((project, i) => (
          <article
            className="card reveal group flex flex-col rounded-3xl p-3"
            style={{ "--delay": `${i * 120}ms` }}
            onMouseMove={spotlight}
            key={project.title}
          >
            <div className={`relative h-48 overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}>
              <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
              <div className="absolute -bottom-10 -right-10 size-40 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-150" />
              <div className="absolute inset-x-6 bottom-0 h-[70%] translate-y-6 rounded-t-xl border border-white/30 bg-white/10 p-3 backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-2">
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-white/70" />
                  <span className="size-2 rounded-full bg-white/50" />
                  <span className="size-2 rounded-full bg-white/30" />
                </div>
                <div className="mt-3 h-2 w-2/3 rounded bg-white/50" />
                <div className="mt-2 h-2 w-1/2 rounded bg-white/30" />
                <div className="mt-2 h-2 w-3/4 rounded bg-white/20" />
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                {t(project.category)}
              </span>
            </div>
            <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
              <h3 className="m-0 text-lg font-bold text-fg">{t(project.title)}</h3>
              <p className="mb-0 mt-2.5 flex-1 text-sm leading-[1.75] text-muted">{t(project.description)}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-5 border-t border-line pt-4 text-sm font-semibold">
                {project.live && (
                  <a className="inline-flex items-center gap-2 text-fg no-underline transition hover:text-accent" href={project.live} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt className="text-xs" /> {t("Live demo")}
                  </a>
                )}
                <a className="inline-flex items-center gap-2 text-fg no-underline transition hover:text-accent" href={project.code} target="_blank" rel="noreferrer">
                  <FaGithub /> {t("Source")}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
