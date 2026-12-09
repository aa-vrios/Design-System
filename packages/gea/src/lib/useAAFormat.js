import { useMemo } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { aaFormat } from "./format";

// Las funciones de aaFormat con el idioma del AAProvider ya puesto:
//   const f = useAAFormat(); f.percent(48.1) → "48,1 %"
export const useAAFormat = () => {
  const { locale } = useLocale();
  return useMemo(() => Object.fromEntries(Object.entries(aaFormat).map(([k, fn]) => [k, (n, opts) => fn(n, { locale, ...opts })])), [locale]);
};
