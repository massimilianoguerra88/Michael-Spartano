import { createContext, useContext, useState } from "react";

type Language = "it" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (it: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "it",
  setLang: () => {},
  t: (it) => it,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("it");
  const t = (it: string, en: string) => (lang === "it" ? it : en);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
