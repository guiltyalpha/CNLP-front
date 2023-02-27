import { useCallback, useEffect, useState } from "react";
import { createContext } from "use-context-selector";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { detect, fromNavigator } from "@lingui/detect-locale";
import { useLocation, useSearchParams } from "react-router-dom";

interface IlanguageObject {
  name: string;
  value: ILanguage;
  icon: string;
}

interface ILanguages {
  en: IlanguageObject;
  uk: IlanguageObject;
  // es: IlanguageObject;
  // vi: IlanguageObject;
}

export const LANGUAGES: ILanguages = {
  en: { name: "ENG", value: "en", icon: "usa" },
  uk: { name: "UKR", value: "uk", icon: "ua" },
  // es: { name: "SPA", value: "es", icon: "esp" },
  // vi: { name: "VIE", value: "vi", icon: "vie" },
};

export type ILanguage = keyof typeof LANGUAGES;

export interface ITranslatorContext {
  language: ILanguage;
  loadLocale: (language: ILanguage) => void;
  languages: IlanguageObject[];
}

export const DEFAULT_LOCALE = "en";

export const TranslatorContext = createContext<Partial<ITranslatorContext>>({});

export const TranslatorProvider = ({ children }: any) => {
  const [searchParams] = useSearchParams();
  const [language, setLanguage] = useState<ILanguage>(DEFAULT_LOCALE);
  const [languages, setLanguages] = useState<IlanguageObject[]>(
    Object.values(LANGUAGES),
  );

  const loadLocale = useCallback(async (locale: ILanguage) => {
    const { messages } = await import(`@locales/${locale}/messages`);
    setLanguage(locale);
    i18n.load(locale, messages);
    i18n.activate(locale);
    setLanguages(prev => [
      LANGUAGES[locale],
      ...prev.filter(item => item.value !== locale),
    ]);
    localStorage.setItem("lng", locale);
  }, []);

  useEffect(() => {
    const localLanguage = localStorage.getItem("lng");
    if (localLanguage && Object.keys(LANGUAGES).includes(localLanguage)) {
      // @ts-ignore
      loadLocale(localLanguage);
    } else {
      const languageFromQueryParams = searchParams.get("lng");
      const detectedLanguage = detect(
        languageFromQueryParams,
        fromNavigator(),
        DEFAULT_LOCALE,
      );
      if (
        detectedLanguage &&
        (Object.keys(LANGUAGES).includes(detectedLanguage) ||
          detectedLanguage === "ru" ||
          detectedLanguage === "ukr")
      ) {
        loadLocale(
          // @ts-ignore
          detectedLanguage === "ru" || detectedLanguage === "ukr"
            ? "uk"
            : detectedLanguage,
        );
      }
    }
  }, []);

  const value: ITranslatorContext = {
    languages,
    language,
    loadLocale,
  };

  return (
    <I18nProvider i18n={i18n}>
      <TranslatorContext.Provider value={value}>
        {children}
      </TranslatorContext.Provider>
    </I18nProvider>
  );
};
