import React, { createContext, useContext } from "react";

const LocaleContext = createContext("es");

export const LocaleProvider = ({ locale, children }) => (
  <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
);

export function useLocale() {
  const locale = useContext(LocaleContext);
  const t = (dict) => dict?.[locale] ?? dict?.es ?? "";
  return { locale, t };
}
