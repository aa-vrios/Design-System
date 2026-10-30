import { useEffect, useState } from "react";
import { getPrefersDarkMode } from "./themePreference";

// Preferencia de color del SISTEMA (prefers-color-scheme), reactiva — si el
// usuario cambia el modo del SO mientras el toggle está en "Auto", el
// storybook lo sigue en vivo, sin recargar.
export const usePrefersDarkMode = () => {
  const [prefersDark, setPrefersDark] = useState(getPrefersDarkMode);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setPrefersDark(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return prefersDark;
};
