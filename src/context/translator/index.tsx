import { useCallback, useEffect, useState } from "react";
import { createContext } from "use-context-selector";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";

export type ILanguage = "en" | "uk" | "es" | "vi"

export interface ITranslatorContext {
    language: ILanguage
    setLanguage: (language:ILanguage)=>void
}

export const DEFAULT_LOCALE = "en";

export const TranslatorContext = createContext<Partial<ITranslatorContext>>({});

export const TranslatorProvider = ({ children }: any) => {
  const [language, setLanguage] = useState<ILanguage>(DEFAULT_LOCALE);

  const loadLocale = useCallback(async(locale: ILanguage) => {
    const { messages } = await import(`@locales/${locale}/messages`);
    i18n.load(locale, messages);
    i18n.activate(locale);
  },[]);

  // useEffect(() => {
  //   loadLocale(language);
  // },[language,loadLocale]);

  const value: ITranslatorContext = {
    language,
    setLanguage
  };

  return (
    <I18nProvider i18n={i18n}>
      <TranslatorContext.Provider value={value}>
        {children}
      </TranslatorContext.Provider>
    </I18nProvider>
  );
};