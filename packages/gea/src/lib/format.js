// Formateo de números del DS (1.29.0, familia Data). Mismas reglas que la
// Central de Datos de AA, para que todas las cifras se lean igual:
//   número      1.043 · 48,1          (es-AR: punto de miles, coma decimal)
//   compacto    8,32 M · 10,5 M · 341.100   (millones con 2 decimales si
//               < 10 M y 1 si no; debajo del millón, número completo)
//   moneda      $ 8,32 M · $ 341.100
//   porcentaje  48,1 %                (espacio fino irrompible antes de %)
//   delta       +0,53 pp · −1,25 pp · +12 %   (signo siempre; menos real −)
//   múltiplo    ×3,2
// En inglés (locale "en"): 1,043 · 48.1 % · $ 8.32 M.
// `locale`: "es" (default) | "en". Valores null/undefined/NaN → "—".

const NBSP = " ";
const MINUS = "−";
const loc = (locale) => (locale === "en" ? "en-US" : "es-AR");
const bad = (n) => n == null || n === "" || Number.isNaN(Number(n));

export const aaFormatNumber = (n, { decimals, minDecimals, locale = "es" } = {}) => {
  if (bad(n)) return "—";
  const max = decimals ?? (Number.isInteger(Number(n)) ? 0 : 1);
  return new Intl.NumberFormat(loc(locale), { maximumFractionDigits: max, minimumFractionDigits: minDecimals ?? 0 }).format(Number(n));
};

export const aaFormatCompact = (n, { locale = "es" } = {}) => {
  if (bad(n)) return "—";
  const x = Number(n), a = Math.abs(x);
  if (a >= 1e6) {
    const m = x / 1e6;
    return `${aaFormatNumber(m, { decimals: Math.abs(m) < 10 ? 2 : 1, locale })}${NBSP}M`;
  }
  return aaFormatNumber(x, { decimals: 0, locale });
};

export const aaFormatCurrency = (n, { compact = false, symbol = "$", decimals = 0, locale = "es" } = {}) => {
  if (bad(n)) return "—";
  const body = compact ? aaFormatCompact(Math.abs(n), { locale }) : aaFormatNumber(Math.abs(n), { decimals, locale });
  return `${Number(n) < 0 ? MINUS : ""}${symbol}${NBSP}${body}`;
};

// `ratio`: el valor viene como proporción (0,481) en vez de porcentaje (48,1).
export const aaFormatPercent = (n, { decimals = 1, ratio = false, locale = "es" } = {}) => {
  if (bad(n)) return "—";
  const v = ratio ? Number(n) * 100 : Number(n);
  return `${aaFormatNumber(v, { decimals, locale })}${NBSP}%`;
};

// unit: "pp" (puntos porcentuales) | "%" | "" | cualquier texto.
export const aaFormatDelta = (n, { unit = "", decimals = 1, locale = "es" } = {}) => {
  if (bad(n)) return "—";
  const x = Number(n);
  const body = aaFormatNumber(Math.abs(x), { decimals, locale });
  const sign = x > 0 ? "+" : x < 0 ? MINUS : "";
  return `${sign}${body}${unit ? NBSP + unit : ""}`;
};

export const aaFormatMultiplier = (n, { decimals = 1, locale = "es" } = {}) => (bad(n) ? "—" : `×${aaFormatNumber(n, { decimals, locale })}`);

// Todas juntas, para pasar un solo objeto (ej. al hook).
export const aaFormat = {
  number: aaFormatNumber,
  compact: aaFormatCompact,
  currency: aaFormatCurrency,
  percent: aaFormatPercent,
  delta: aaFormatDelta,
  multiplier: aaFormatMultiplier,
};
