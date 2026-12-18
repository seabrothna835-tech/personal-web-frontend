import { FaArrowUp, FaEnvelope, FaFacebook, FaGithub, FaTelegram } from "react-icons/fa";
import { useLanguage } from "../LanguageContext";

const links = [
  ["About", "#about"],
  ["Journey", "#education"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const socials = [
  { label: "GitHub", href: "https://github.com/seabrothna835-tech", icon: <FaGithub /> },
  { label: "Facebook", href: "https://www.facebook.com/share/1HSNovuqV2/", icon: <FaFacebook /> },
  { label: "Telegram", href: "https://t.me/+855965668263", icon: <FaTelegram /> },
  { label: "Email", href: "mailto:seabrothna835@gmail.com", icon: <FaEnvelope /> },
];

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative border-t border-line bg-bg-alt py-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
      <div className="mx-auto flex w-[min(1160px,calc(100%_-_48px))] items-center justify-between gap-8 max-md:flex-col max-md:items-start">
        <div>
          <a className="text-lg font-extrabold tracking-[0.12em] text-fg no-underline" href="#home">
            ROTHNA<span className="text-accent">.</span>
          </a>
          <p className="mb-0 mt-2 max-w-[280px] text-sm text-muted">{t("Crafting clean, reliable and thoughtful web experiences.")}</p>
        </div>
        <nav className="flex flex-wrap items-center gap-6" aria-label={t("Footer navigation")}>
          {links.map(([label, href]) => (
            <a className="text-sm text-muted no-underline transition hover:text-accent" href={href} key={href}>{t(label)}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted transition hover:-translate-y-1 hover:border-accent hover:text-accent"
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={social.label}
              key={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-[min(1160px,calc(100%_-_48px))] items-center justify-between gap-4 border-t border-line pt-6 text-xs text-subtle">
        <span>© {new Date().getFullYear()} {t("Rothna Seab")}. {t("All rights reserved.")}</span>
        <a className="group inline-flex items-center gap-2 text-subtle no-underline transition hover:text-accent" href="#home">
          {t("Back to top")} <FaArrowUp className="transition-transform group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
