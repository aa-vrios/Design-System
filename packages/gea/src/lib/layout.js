// Ayudas de layout (1.29.0).
//
// gridColumns(n, min, gap): n columnas iguales cuando entran y, si la caja es
// más angosta que n × min, pasa sola a menos columnas (nunca más de n, nunca
// más angostas que `min`). A ancho completo es igual a repeat(n, 1fr) (el
// "- 1px" evita que un redondeo deje n - 1 columnas).
export const gridColumns = (n, min, gap = 24) =>
  n <= 1 ? "minmax(0, 1fr)" : `repeat(auto-fill, minmax(min(100%, max(${min}px, calc((100% - ${(n - 1) * gap}px) / ${n} - 1px))), 1fr))`;
