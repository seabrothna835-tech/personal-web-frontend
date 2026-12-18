import { createContext, useContext, useEffect, useState } from "react";
import { HomePage } from "./Data/HomePage";
import { AboutPage } from "./Data/AboutPage";
import { EducationPage } from "./Data/EducationPage";
import { SkillsPage } from "./Data/SkillsPage";
import { ProjectsPage } from "./Data/ProjectsPage";
import { ContactPage } from "./Data/ContactPage";
import { FooterPage } from "./Data/FooterPage";

const pageData = [HomePage, AboutPage, EducationPage, SkillsPage, ProjectsPage, ContactPage, FooterPage];

const LanguageContext = createContext({ language: "en", setLanguage: () => {}, t: (text) => text });

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => localStorage.getItem("language") || "en");
  useEffect(() => { document.documentElement.lang = language === "km" ? "km" : "en"; }, [language]);
  const setLanguage = (next) => {
    localStorage.setItem("language", next);
    setLanguageState(next);
    document.documentElement.lang = next === "km" ? "km" : "en";
  };
  const locale = language === "km" ? "kh" : "en";
  const t = (text) => {
    for (const page of pageData) {
      if (page[locale]?.[text]) return page[locale][text];
    }
    return text;
  };
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
