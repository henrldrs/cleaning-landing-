"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { defaultLanguage, dictionaries, type SupportedLanguage } from "@/lib/i18n";

type LanguageContextValue = {
  language: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => void;
  t: (typeof dictionaries)[SupportedLanguage];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "cleaning-site-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    if (typeof window === "undefined") {
      return defaultLanguage;
    }
    const storedLanguage = window.localStorage.getItem(STORAGE_KEY) as
      | SupportedLanguage
      | null;
    if (storedLanguage && storedLanguage in dictionaries) {
      return storedLanguage;
    }
    return defaultLanguage;
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: dictionaries[language] }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
