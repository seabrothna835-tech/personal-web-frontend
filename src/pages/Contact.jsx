import { useRef, useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import emailjs from "@emailjs/browser";
import SectionHeading from "../components/SectionHeading";
import spotlight from "../components/spotlight";
import { useLanguage } from "../LanguageContext";

const details = [
  { icon: <MdEmail />, label: "Email", value: "seabrothna835@gmail.com", href: "mailto:seabrothna835@gmail.com" },
  { icon: <MdPhone />, label: "Phone", value: "+855 93 444 534", href: "tel:+85593444534" },
  { icon: <MdLocationOn />, label: "Location", value: "Phnom Penh, Cambodia" },
];

const inputClass =
  "w-full rounded-xl border border-line bg-bg/60 px-4 text-sm text-fg outline-none transition placeholder:text-subtle focus:border-accent focus:ring-4 focus:ring-accent/15";

function Contact() {
  const { t } = useLanguage();
  const form = useRef(null);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "", text: t("Sending your message…") });

    try {
      await emailjs.sendForm("service_lf03wy6", "template_r4aitj7", form.current, "twTB3RcD_3RPUtmK1");
      setStatus({ type: "success", text: t("Thank you! Your message has been sent — I’ll get back to you soon.") });
      form.current.reset();
    } catch (error) {
      console.error("Could not send contact message:", error);
      setStatus({ type: "error", text: t("Sorry, your message couldn’t be sent. Please try again or email me directly.") });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto grid w-[min(1160px,calc(100%_-_48px))] grid-cols-[0.9fr_1.1fr] items-start gap-[clamp(40px,7vw,90px)] max-md:grid-cols-1">
      <div>
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let’s build something"
          highlight="great together."
          intro="I’m currently open to internships, freelance projects and junior developer roles. Have a question or an idea? My inbox is always open."
        />
        <div className="mt-10 grid gap-4">
          {details.map((detail, i) => {
            const content = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/15 text-xl text-accent transition group-hover:bg-accent group-hover:text-accent-fg">
                  {detail.icon}
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">{t(detail.label)}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-fg">{t(detail.value)}</span>
                </span>
              </>
            );
            const className = "card reveal group flex items-center gap-4 rounded-2xl p-4 no-underline";
            const style = { "--delay": `${i * 90}ms` };
            return detail.href ? (
              <a className={className} style={style} href={detail.href} onMouseMove={spotlight} key={detail.label}>{content}</a>
            ) : (
              <div className={className} style={style} onMouseMove={spotlight} key={detail.label}>{content}</div>
            );
          })}
        </div>
      </div>

      <form className="card reveal grid gap-4 rounded-3xl p-[clamp(22px,4vw,38px)]" style={{ "--delay": "150ms" }} ref={form} onSubmit={sendEmail}>
        <div>
          <h3 className="m-0 text-xl font-bold text-fg">{t("Send me a message")}</h3>
          <p className="m-0 mt-1.5 text-sm text-muted">{t("I usually reply within 24 hours.")}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <label className="grid gap-2 text-xs font-semibold text-muted">
            {t("Name")}
            <input className={`${inputClass} min-h-[50px]`} type="text" name="name" placeholder={t("Your full name")} required />
          </label>
          <label className="grid gap-2 text-xs font-semibold text-muted">
            {t("Email")}
            <input className={`${inputClass} min-h-[50px]`} type="email" name="email" placeholder={t("seabrothna@gmail.com")} required />
          </label>
        </div>
        <label className="grid gap-2 text-xs font-semibold text-muted">
          {t("Message")}
          <textarea className={`${inputClass} min-h-[150px] resize-y py-3`} name="message" rows="5" placeholder={t("Tell me about your project, role or idea…")} required />
        </label>
        <button
          className="group inline-flex min-h-[52px] w-fit items-center justify-center gap-3 rounded-full border-0 bg-accent px-7 text-sm font-bold text-accent-fg shadow-[0_10px_30px_-10px_var(--glow)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_-10px_var(--glow)] disabled:cursor-wait disabled:opacity-70"
          type="submit"
          disabled={sending}
        >
          {sending ? t("Sending…") : t("Send message")}
          <FaPaperPlane className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
        </button>
        <p
          className={`m-0 min-h-5 text-sm ${status.type === "error" ? "text-red-400" : status.type === "success" ? "text-emerald-400" : "text-muted"}`}
          aria-live="polite"
        >
          {status.text}
        </p>
      </form>
    </div>
  );
}

export default Contact;
