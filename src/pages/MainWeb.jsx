import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ConfigProvider, Modal, message, theme as antdTheme } from "antd";
import axios from "axios";
import { FaArrowDown, FaArrowRight, FaBars, FaCode, FaCommentDots, FaMoon, FaPaperPlane, FaSun, FaTimes } from "react-icons/fa";
import { GiBeamsAura } from "react-icons/gi";
// import picNobg from "../assets/images/myPic_skinwhite_removebg.png";
import picNobg from "../assets/images/myPicLm17.png";
import profileImage from "../assets/images/myPic_uniform.jpg";
import Starfield from "../components/Starfield";
import OceanWaves from "../components/OceanWaves";
import { useLanguage } from "../LanguageContext";
import { Header } from "../Data/HomePage";
import About from "./About";
import Contact from "./Contact";
import Education from "./Education";
import Footer from "./Footer";
import Projects from "./Projects";
import Skills from "./Skills";

const navigation = [
  ["About", "#about"],
  ["Journey", "#education"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const roles = ["Full Stack Developer", "Front-End Engineer", "React Developer", "Problem Solver"];

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("theme") || "dark";
};

function useTypewriter(words) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const delay = done ? 1800 : empty ? 300 : deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

function Typewriter({ words }) {
  return useTypewriter(words);
}

const TELEGRAM_ENDPOINT = "/api/telegram";
const VISITOR_DELAY_MS = 5000;

const getIpAddress = () =>
  axios
    .get("https://api.ipify.org?format=json")
    .then((response) => response.data.ip)
    .catch(() => "Unknown");

const getLocation = () =>
  new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    const fallback = setTimeout(() => resolve(null), 20000);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        clearTimeout(fallback);
        resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude });
      },
      () => {
        clearTimeout(fallback);
        resolve(null);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  });

const sendVisitor = async () => {
  const [ip, location] = await Promise.all([getIpAddress(), getLocation()]);

  const visitorMessage = [
    "📣 New website visitor",
    "====================================",
    `🧭 Page: ${window.location.href}`,
    `🔗 Referrer: ${document.referrer || "Direct"}`,
    `🖥️ OS: ${navigator.platform}`,
    `📱 Device: ${navigator.userAgentData?.platform || "Unknown"}`,
    `🌐 IP Address: ${ip}`,
    `🌐 Language: ${navigator.language}`,
    `🖥️ Screen: ${window.screen.width}x${window.screen.height}`,
    `📍 Location: ${
      location ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}` : "Permission denied"
    }`,
    `⏱️ Time: ${new Date().toLocaleString()}`,
    "====================================",
    "👨‍💻 Source: AURA personal website",
  ].join("\n");

  await axios.post(TELEGRAM_ENDPOINT, { message: visitorMessage });
};

function useVisitorTracker() {
  useEffect(() => {
    if (sessionStorage.getItem("visitorSent")) return;

    const timer = setTimeout(async () => {
      // Mark first so a re-render or StrictMode double-mount can't send twice.
      sessionStorage.setItem("visitorSent", "true");
      try {
        await sendVisitor();
      } catch (error) {
        console.error("Telegram visitor webhook error:", error);
        sessionStorage.removeItem("visitorSent");
      }
    }, VISITOR_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);
}

function MainWeb() {
  const { language, setLanguage, t } = useLanguage();
  useVisitorTracker();
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [adviceOpen, setAdviceOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({ name: "", title: "", phone: "", email: "", description: "" });
  const [messageApi, contextHolder] = message.useMessage();
  const glowRef = useRef(null);
  const progressRef = useRef(null);
  const localizedRoles = useMemo(() => roles.map(t), [language]);

  // Apply + persist theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#03050c" : "#f6f8fc");
  }, [theme]);

  const toggleTheme = (event) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      setTheme(next);
      return;
    }
    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      document.documentElement.dataset.theme = next;
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  // Scroll reveal, active section, progress bar, cursor glow
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => sectionObserver.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progressRef.current?.style.setProperty("--progress", max > 0 ? scrollY / max : 0);
      setScrolled(scrollY > 24);
    };

    const onPointer = (event) => {
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onPointer);
    onScroll();
    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onPointer);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleChange = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleAdviceSubmit = async () => {
    setSending(true);
    const adviceMessage = [
      "====== New website feedback ======",
      "",
      `Name: ${formData.name}`,
      `Title: ${formData.title}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Description: ${formData.description}`,
      `Page: ${window.location.href}`,
      `Time: ${new Date().toLocaleString()}`,
    ].join("\n");

    try {
      await axios.post(TELEGRAM_ENDPOINT, { message: adviceMessage });
      setFormData({ name: "", title: "", phone: "", email: "", description: "" });
      setAdviceOpen(false);
      messageApi.success(t("Thank you for your feedback!"));
    } catch (error) {
      console.error("Could not submit advice:", error);
      messageApi.error(t("Couldn't send your feedback. Please try again."));
    } finally {
      setSending(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: { colorPrimary: isDark ? "#4da3ff" : "#1d6fe0", borderRadius: 12, fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" },
      }}
    >
      <div className="portfolio-page relative min-h-screen animate-page-arrive overflow-x-clip bg-bg text-fg">
        {contextHolder}
        <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
        <div className="scroll-progress fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-accent to-accent-2" ref={progressRef} />

        {/* ---------- Header ---------- */}
        <header
          className={`fixed left-1/2 top-4 z-50 flex h-16 w-[min(1160px,calc(100%_-_32px))] -translate-x-1/2 items-center justify-between rounded-2xl border px-4 transition-all duration-500 max-sm:top-2.5 max-sm:h-14 ${
            scrolled || menuOpen
              ? "border-line bg-bg/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a className="group inline-flex items-center gap-2.5 text-[15px] font-extrabold tracking-[0.12em] text-fg no-underline" href="#home" onClick={closeMenu} aria-label="Rothna home">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-xl text-accent-fg shadow-[0_0_20px_var(--glow)] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
              {/* <GiBeamsAura /> */}
              <img src={profileImage} alt="Rothna" className="size-full rounded-xl object-cover" />
            </span>
            {Header[language === "km" ? "kh" : "en"].name}<span className="-ml-2 text-accent">.</span>
          </a>

          <nav
            className={`flex items-center gap-1 max-md:absolute max-md:inset-x-0 max-md:top-[calc(100%+8px)] max-md:grid max-md:rounded-2xl max-md:border max-md:border-line max-md:bg-bg/95 max-md:p-2 max-md:backdrop-blur-xl max-md:transition-all max-md:duration-300 ${
              menuOpen ? "max-md:visible max-md:translate-y-0 max-md:opacity-100" : "max-md:invisible max-md:-translate-y-3 max-md:opacity-0"
            }`}
            aria-label={t("Main navigation")}
          >
            {navigation.map(([label, href]) => (
              <a
                className={`relative rounded-lg px-3.5 py-2 text-[13px] font-semibold no-underline transition-colors ${
                  active === href ? "text-fg" : "text-muted hover:text-fg"
                }`}
                key={href}
                href={href}
                onClick={closeMenu}
              >
                {active === href && <span className="absolute inset-0 -z-10 rounded-lg bg-accent/12 ring-1 ring-accent/30" />}
                {t(label)}
              </a>
            ))}
            <button
              className="ml-2 hidden min-h-10 items-center justify-center gap-2 rounded-full border-0 bg-fg px-4 text-xs font-bold text-bg transition hover:-translate-y-0.5 max-md:ml-0 max-md:mt-2 max-md:inline-flex lg:inline-flex"
              onClick={() => { setAdviceOpen(true); closeMenu(); }}
            >
              {t("Feedback")} <FaArrowRight />
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button className="language-switch" type="button" onClick={() => setLanguage(language === "en" ? "km" : "en")} aria-label={t("Switch language")} aria-pressed={language === "km"} title={t("Switch language")}>
              <span className={`language-switch-thumb ${language === "km" ? "is-khmer" : ""}`} />
              <span className={language === "en" ? "is-active" : ""}>EN</span><span className={language === "km" ? "is-active" : ""}>ខ្មែរ</span>
            </button>
            <button
              className="group relative grid size-10 place-items-center overflow-hidden rounded-xl border border-line bg-surface text-fg transition hover:border-accent hover:text-accent"
              type="button"
              onClick={toggleTheme}
              aria-label={t(isDark ? "Switch to light mode" : "Switch to dark mode")}
              title={t(isDark ? "Light mode" : "Dark mode")}
            >
              <FaSun className={`absolute transition-all duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
              <FaMoon className={`absolute transition-all duration-500 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
            </button>
            <button
              className="hidden size-10 place-items-center rounded-xl border border-line bg-surface text-fg max-md:grid"
              type="button"
              aria-label={t(menuOpen ? "Close navigation" : "Open navigation")}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </header>

        <main className="relative z-[1]">
          {/* ---------- Hero ---------- */}
          <section
            className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-40 pt-32 max-sm:pb-32 max-sm:pt-28"
            id="home"
          >
            {/* night sky */}
            <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg-alt)_60%,var(--bg)_100%)]" />
            <div className="absolute inset-0 -z-10">
              <Starfield theme={theme} />
            </div>
            <div className="pointer-events-none absolute left-[10%] top-[18%] -z-10 size-[420px] rounded-full bg-accent/15 blur-[120px]" />
            <div className="pointer-events-none absolute right-[5%] top-[35%] -z-10 size-[360px] rounded-full bg-accent-2/10 blur-[120px]" />
            {/* horizon line */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[170px] -z-10 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent max-sm:bottom-[110px]" />
            <OceanWaves />

            <div className="mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-[1.15fr_0.85fr] items-center gap-12 max-md:grid-cols-1 max-md:gap-14">
              <div className="relative z-10 max-md:text-center">
                <p className="reveal mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-muted backdrop-blur">
                  <span className="relative size-2 rounded-full bg-emerald-400 animate-pulse-ring" />
                  {t("Available for internships & freelance work")}
                </p>
                <h1 className="reveal m-0 text-[clamp(36px,6.2vw,60px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-fg" style={{ "--delay": "100ms" }}>
                  {t("Hi, I’m Rothna.")}
                  <span className="mt-2 block text-gradient">{t("I build for the web.")}</span>
                </h1>
                <p className="reveal mt-0 font-semibold text-[clamp(15px,1.7vw,19px)] text-muted" style={{ "--delay": "200ms" }}>
                  <span className="text-accent">&gt;</span> <Typewriter key={language} words={localizedRoles} />
                  <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-accent animate-blink" />
                </p>
                <p className="reveal mt-5 max-w-[520px] text-base leading-[1.85] text-muted max-md:mx-auto" style={{ "--delay": "280ms" }}>
                  {t("A Computer Science student and developer from Phnom Penh, Cambodia, creating clean, responsive and user-focused web applications — with attention to every detail.")}
                </p>
                <div className="reveal mt-9 flex flex-wrap items-center gap-4 max-md:justify-center" style={{ "--delay": "360ms" }}>
                  <a
                    className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-gradient-to-r from-accent to-accent-2 px-7 text-sm font-bold text-accent-fg no-underline shadow-[0_0_40px_-8px_var(--glow)] transition hover:-translate-y-1 hover:shadow-[0_0_55px_-6px_var(--glow)]"
                    href="#projects"
                  >
                    {t("View my work")} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-line bg-surface px-7 text-sm font-bold text-fg no-underline backdrop-blur transition hover:-translate-y-1 hover:border-accent hover:text-accent"
                    href="#contact"
                  >
                    {t("Get in touch")}
                  </a>
                </div>
              </div>

              {/* Portrait card */}
              <div className="reveal relative mx-auto grid w-full max-w-[400px] place-items-center" style={{ "--delay": "250ms" }}>
                <div className="absolute size-[115%] rounded-full border border-dashed border-accent/25 animate-spin-slow" />
                <div className="absolute size-[95%] rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),transparent_60%,var(--accent))] opacity-30 blur-3xl" />
                <div className="card relative w-full rounded-[28px] p-3 animate-float">
                  <div className="flex items-center justify-between px-2 pb-3 pt-1 font-semibold text-[10px] uppercase tracking-[0.16em] text-subtle">
                    <span>{t("portfolio.jsx")}</span>
                    <span className="flex gap-1.5">
                      <span className="size-2 rounded-full bg-red-400/80" />
                      <span className="size-2 rounded-full bg-amber-400/80" />
                      <span className="size-2 rounded-full bg-emerald-400/80" />
                    </span>
                  </div>
                  <div className="relative flex h-[380px] justify-center overflow-hidden rounded-[20px] bg-[radial-gradient(ellipse_at_50%_30%,color-mix(in_srgb,var(--accent-2)_35%,transparent),transparent_60%),linear-gradient(160deg,color-mix(in_srgb,var(--accent)_45%,var(--bg-alt)),var(--bg-alt))] max-sm:h-[320px]">
                    <img className="relative z-[1] h-full w-full object-contain object-bottom transition-transform duration-700 hover:scale-[1.04]" src={picNobg} alt={t("Portrait of Rothna Seab")} />
                  </div>
                  <div className="flex items-center gap-3 px-2 pb-1 pt-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-accent/15 text-accent"><FaCode /></span>
                    <span>
                      <strong className="block text-sm text-fg">{t("Rothna Seab")}</strong>
                      <small className="mt-0.5 block text-xs text-muted">{t("Full Stack Developer")}</small>
                    </span>
                    <span className="ml-auto rounded-full bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold text-accent">2026</span>
                  </div>
                </div>
                <div className="card absolute -left-8 top-[18%] z-10 rounded-2xl px-4 py-3 text-xs font-bold text-fg animate-float [animation-delay:-2s] max-sm:-left-2">
                  ⚛️ React JS
                </div>
                <div className="card absolute -right-8 top-[10%] z-10 rounded-2xl px-4 py-3 text-xs font-bold text-fg animate-float [animation-delay:-2s] max-sm:-right-2">
                  🍃 Spring Boot
                </div>
                <div className="card absolute -right-6 bottom-[22%] z-10 rounded-2xl px-4 py-3 text-xs font-bold text-fg animate-float [animation-delay:-4s] max-sm:-right-2">
                  🐘 PostgreSQL
                </div>
              </div>
            </div>

            <a
              className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted no-underline transition hover:text-accent"
              href="#about"
              aria-label={t("Scroll to about section")}
            >
              {t("Scroll")}
              <FaArrowDown className="animate-arrow-drift text-accent" />
            </a>
          </section>

          <section className="relative py-28 max-sm:py-20" id="about">
            <About />
          </section>
          <section className="relative bg-bg-alt py-28 max-sm:py-20" id="education">
            <Education />
          </section>
          <section className="relative py-28 max-sm:py-20" id="skills">
            <Skills />
          </section>
          <section className="relative bg-bg-alt py-28 max-sm:py-20" id="projects">
            <Projects />
          </section>
          <section className="relative overflow-hidden py-28 max-sm:py-20" id="contact">
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
              <Starfield theme={theme} density={0.00008} />
            </div>
            <Contact />
          </section>
        </main>
        <Footer />

        <Modal
          className="feedback-modal"
          width={560}
          title={(
            <div className="flex items-center gap-3.5 pr-10">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-xl text-accent">
                <FaCommentDots />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-bold tracking-tight text-fg">{t("Share your feedback")}</span>
                <span className="mt-0.5 block text-xs font-medium text-muted">{t("I’m always looking to improve. Share a suggestion, report an issue, or simply say hello.")}</span>
              </span>
            </div>
          )}
          centered
          open={adviceOpen}
          onCancel={() => setAdviceOpen(false)}
          footer={(
            <div className="flex justify-end gap-3">
              <button className="feedback-cancel" type="button" onClick={() => setAdviceOpen(false)} disabled={sending}>{t("Cancel")}</button>
              <button className="feedback-submit" type="button" onClick={handleAdviceSubmit} disabled={sending}>
                <FaPaperPlane className={sending ? "animate-pulse" : ""} />
                {sending ? t("Sending…") : t("Send feedback")}
              </button>
            </div>
          )}
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 max-sm:grid-cols-1">
            {[
              ["name", "Your name", "text"],
              ["title", "Subject", "text"],
              ["phone", "Phone (optional)", "tel"],
              ["email", "Email (optional)", "email"],
            ].map(([name, label, type]) => (
              <label className="grid gap-2 text-xs font-semibold text-muted" key={name}>
                {t(label)}
                <input
                  className="min-h-[48px] w-full rounded-xl border border-line bg-bg/60 px-4 text-sm text-fg outline-none transition placeholder:text-subtle focus:border-accent focus:ring-4 focus:ring-accent/15"
                  name={name}
                  type={type}
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={t(label)}
                />
              </label>
            ))}
            <label className="col-span-2 grid gap-2 text-xs font-semibold text-muted max-sm:col-span-1">
              {t("Your message")}
              <textarea
                className="min-h-[132px] w-full resize-y rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-fg outline-none transition placeholder:text-subtle focus:border-accent focus:ring-4 focus:ring-accent/15"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder={t("What’s on your mind?")}
              />
            </label>
          </div>
        </Modal>
      </div>
    </ConfigProvider>
  );
}

export default MainWeb;
