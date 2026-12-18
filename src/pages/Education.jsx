import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import spotlight from "../components/spotlight";
import { useLanguage } from "../LanguageContext";

const education = [
  {
    date: "2024 — Present",
    title: "Bachelor of Computer Science",
    place: "Royal University of Phnom Penh",
    description:
      "Building a strong foundation in algorithms, data structures, databases, software engineering and computer networks.",
  },
  {
    date: "2019 — 2024",
    title: "High School Diploma",
    place: "Hun Sen Takok High School",
    description:
      "Graduated high school, where an early curiosity about computers grew into a clear goal of pursuing a career in technology.",
  },
  {
    date: "2013 — 2019",
    title: "Primary Education",
    place: "Svay OukDom Primary School",
    description: "Completed primary education and built the study habits that continue to guide my learning today.",
  },
];

const experience = [
  {
    date: "2024 — Present",
    title: "Professional Experience",
    place: "PPAP",
    description:
      "Working professionally while completing my degree — strengthening time management, communication and teamwork in a real workplace environment.",
  },
  {
    date: "2025 — Present",
    title: "Software Development Training",
    place: "ETEC Center",
    description:
      "Intensive hands-on training in C/C++, Java, HTML, CSS and JavaScript, focused on programming fundamentals, OOP and building real web projects.",
  },
];

function Timeline({ icon, label, items }) {
  const { t } = useLanguage();
  return (
    <div>
      <h3 className="reveal mb-8 mt-0 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-fg">
        <span className="grid size-10 place-items-center rounded-xl bg-accent/15 text-accent">{icon}</span>
        {t(label)}
      </h3>
      <ol className="relative m-0 list-none space-y-6 p-0 pl-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-accent before:via-accent-2/50 before:to-transparent">
        {items.map((item, i) => (
          <li className="reveal relative" style={{ "--delay": `${i * 110}ms` }} key={item.place}>
            <span className="absolute -left-8 top-6 size-[15px] rounded-full border-[3px] border-bg bg-accent animate-pulse-ring" />
            <article className="card rounded-2xl p-6" onMouseMove={spotlight}>
              <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{item.date.replace("Present", t("Present"))}</p>
              <h4 className="mb-0 mt-2 text-lg font-bold text-fg">{t(item.title)}</h4>
              <p className="m-0 mt-1 text-sm font-semibold text-muted">{t(item.place)}</p>
              <p className="mb-0 mt-3 text-sm leading-[1.75] text-muted">{t(item.description)}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Education() {
  return (
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))]">
      <SectionHeading
        index="03"
        eyebrow="Journey"
        title="Education &"
        highlight="experience."
        intro="Every step has shaped how I learn, collaborate and approach new challenges. Here’s the path so far."
      />
      <div className="mt-14 grid grid-cols-2 gap-14 max-md:grid-cols-1">
        <Timeline icon={<FaGraduationCap />} label="Education" items={education} />
        <Timeline icon={<FaBriefcase />} label="Experience & Training" items={experience} />
      </div>
    </div>
  );
}

export default Education;
