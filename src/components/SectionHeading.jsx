import { useLanguage } from "../LanguageContext";

/** Shared section header: index label, eyebrow, title and optional intro. */
function SectionHeading({ index, eyebrow, title, highlight, intro, align = "left" }) {
  const { t } = useLanguage();
  const centered = align === "center";
  return (
    <div className={`reveal ${centered ? "mx-auto text-center" : ""} max-w-[640px]`}>
      <p className={`mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-accent ${centered ? "justify-center" : ""}`}>
        <span className="font-mono text-subtle">{index}</span>
        <span className="h-px w-8 bg-accent/60" />
        {t(eyebrow)}
      </p>
      <h2 className="m-0 text-[clamp(32px,4.6vw,52px)] font-bold leading-[1.08] tracking-[-0.035em] text-fg">
        {t(title)} {highlight && <span className="text-gradient">{t(highlight)}</span>}
      </h2>
      {intro && <p className="mt-5 text-[15px] leading-[1.85] text-muted">{t(intro)}</p>}
    </div>
  );
}

export default SectionHeading;
