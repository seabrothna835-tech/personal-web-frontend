import { useEffect, useRef, useState } from "react";
import { FaDownload, FaLaptopCode, FaServer, FaDatabase, FaMobileAlt } from "react-icons/fa";
import picDeveloper from "../assets/images/pic_as_developer.png";
import faceBook from "../assets/socail_media/communication.png";
import instagram from "../assets/socail_media/instagram.png";
import telegram from "../assets/socail_media/telegram.png";
import tiktok from "../assets/socail_media/tiktok.png";
import SectionHeading from "../components/SectionHeading";
import spotlight from "../components/spotlight";
import { useLanguage } from "../LanguageContext";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/share/1HSNovuqV2/", image: faceBook },
  { label: "Telegram", href: "https://t.me/+855965668263", image: telegram },
  { label: "Instagram", href: "https://www.instagram.com/aura449260?igsh=d2U5dHZoaTZzZzZ4", image: instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@ahnold30", image: tiktok },
];

const countProject = localStorage.getItem("count");

const stats = [
  { value: 3, suffix: "+", label: "Years of hands-on coding" },
  { value: 10, suffix: "+", label: "Technologies explored" },
  { value: countProject, suffix: "+", label: "Projects built" },
  { value: 100, suffix: "%", label: "Commitment to quality" },
];

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Front-End Development",
    text: "Responsive, accessible interfaces built with React and Tailwind CSS — fast to load and pleasant to use.",
  },
  {
    icon: <FaServer />,
    title: "Back-End & APIs",
    text: "RESTful services and integrations that connect your interface to real data, notifications and third-party tools.",
  },
  {
    icon: <FaDatabase />,
    title: "Database Design",
    text: "Clean, well-structured PostgreSQL schemas and queries that keep data consistent and easy to work with.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Web Design",
    text: "Layouts that adapt gracefully from large desktop screens down to the smallest mobile devices.",
  },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1600, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function About() {
  const { t } = useLanguage();
  const name = t("Rothna Seab");
  return (
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))]">
      <div className="grid grid-cols-[0.85fr_1.15fr] items-center gap-[clamp(40px,7vw,96px)] max-md:grid-cols-1">
        <div className="reveal mx-auto w-full max-w-[380px]">
          <div className="group relative">
            <div className="absolute -inset-3 rounded-[32px] bg-[conic-gradient(from_180deg,var(--accent),var(--accent-2),transparent,var(--accent))] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70" />
            <div className="relative h-[440px] overflow-hidden rounded-[28px] border border-line bg-gradient-to-br from-accent/20 to-accent-2/10 max-sm:h-[360px]">
              <img className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={picDeveloper} alt={t("Rothna Seab at work as a developer")} />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
            </div>
            <div className="card absolute -bottom-6 -right-6 rounded-2xl px-5 py-4 animate-float max-sm:-right-2">
              <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">{t("Currently")}</p>
              <p className="m-0 mt-1 text-sm font-bold text-fg">{t("Studying CS @ RUPP")}</p>
            </div>
          </div>
          <div className="mt-12 flex justify-center gap-3">
            {socialLinks.map((social) => (
              <a
                className="grid size-12 place-items-center rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_10px_30px_-8px_var(--glow)]"
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <img className="size-6 object-contain" src={social.image} alt="" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading
            index="01"
            eyebrow="About me"
            title="Turning ideas into"
            highlight="reliable web experiences."
          />
          <div className="reveal mt-6 grid gap-4 text-[15px] leading-[1.9] text-muted" style={{ "--delay": "120ms" }}>
            <p className="m-0">
              {t("I’m")} <strong className="text-fg">{name}</strong>, {t("a Computer Science student at the Royal University of Phnom Penh and an aspiring Full Stack Developer based in Phnom Penh, Cambodia. I enjoy breaking complex problems into simple, elegant solutions — and seeing them come to life in the browser.")}
            </p>
            <p className="m-0">
              {t("My focus today is front-end development with React, backed by a solid foundation in Java, SQL and core programming principles. I’m actively deepening my skills in back-end development, database design and networking, with the goal of delivering complete, production-ready applications end to end.")}
            </p>
          </div>
          <div className="reveal mt-7 flex flex-wrap gap-2.5" style={{ "--delay": "200ms" }}>
            {["Problem solver", "Fast learner", "Detail-oriented", "Team player"].map((item) => (
              <span className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted" key={item}>
                {t(item)}
              </span>
            ))}
          </div>
          <div className="reveal mt-8 flex flex-wrap items-center gap-4" style={{ "--delay": "280ms" }}>
            <a
              className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-accent px-7 text-sm font-bold text-accent-fg no-underline shadow-[0_10px_30px_-10px_var(--glow)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_-10px_var(--glow)]"
              href="/moder_cv.pdf"
              download="Rothna_Seab_CV.pdf"
            >
              {t("Download CV")} <FaDownload className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a className="text-sm font-bold text-fg no-underline transition hover:text-accent" href="#contact">
              {t("Hire me →")}
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-24 grid grid-cols-4 gap-4 max-md:grid-cols-2">
        {stats.map((stat, i) => (
          <div className="card reveal rounded-2xl p-6 text-center" style={{ "--delay": `${i * 90}ms` }} onMouseMove={spotlight} key={stat.label}>
            <p className="m-0 text-[clamp(30px,4vw,44px)] font-extrabold tracking-tight text-gradient">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="m-0 mt-1 text-xs font-medium text-muted">{t(stat.label)}</p>
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="mt-28">
        <SectionHeading
          index="02"
          eyebrow="What I do"
          title="Services I"
          highlight="can offer."
          intro="From the first sketch to a working product, I help turn ideas into clean, maintainable and responsive web applications."
        />
        <div className="mt-12 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {services.map((service, i) => (
            <article className="card reveal group rounded-3xl p-7" style={{ "--delay": `${i * 100}ms` }} onMouseMove={spotlight} key={service.title}>
              <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-xl text-accent transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-fg">
                {service.icon}
              </span>
              <h3 className="mb-0 mt-6 text-lg font-bold text-fg">{t(service.title)}</h3>
              <p className="mb-0 mt-3 text-sm leading-[1.75] text-muted">{t(service.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
