import React from "react";
import {
  Paper,
  Stack,
  Typography,
  Box,
  Tooltip,
} from "@mui/material";
import {
  Payments,
  TrendingUp,
  HelpOutlineOutlined,
} from "@mui/icons-material";
import { AAChip } from "../Chip/Chip";
import { useLocale } from "../../i18n/LocaleContext";
import { useTextSize, useComfortable } from "../../lib/Density";
import { useT, STR } from "./CardParts";
import { AASparkline } from "../Data/Sparkline";
import { aaFormatNumber } from "../../lib/format";

const CHART_STR = {
  bars: { es: (n, a, b) => `Barras de ${n} períodos: de ${a} a ${b}`, en: (n, a, b) => `Bars for ${n} periods: from ${a} to ${b}` },
};

// Mini barras (chart.type="bars"): todas en el acento al 35 %, la última
// entera; alto proporcional al mayor valor, gap 2, radio 2 arriba.
const MiniBars = ({ values = [], color, height, ariaLabel }) => {
  const { t, locale } = useLocale();
  const nums = values.map((x) => (x == null ? 0 : Number(x)));
  const max = Math.max(1, ...nums);
  const label = ariaLabel ?? (nums.length ? t(CHART_STR.bars)(nums.length, aaFormatNumber(nums[0], { locale }), aaFormatNumber(nums[nums.length - 1], { locale })) : "");
  return (
    <Box role="img" aria-label={label} sx={{ display: "flex", alignItems: "flex-end", gap: "2px", height, width: "100%" }}>
      {nums.map((n, i) => (
        <Box key={i} aria-hidden sx={{ flex: 1, minWidth: 2, height: `${Math.max(6, (n / max) * 100)}%`, borderRadius: "2px 2px 0 0", background: color, opacity: i === nums.length - 1 ? 1 : 0.35 }} />
      ))}
    </Box>
  );
};

// Amount Summary Card — master 139:2553 (revisado 2026-10-15): 8 variantes
// Breakpoint (Mobile/Desktop) × Status (Default/Warning/Error/Info) y 6
// propiedades: Title, Has Currency, Amount, Has Chip, Supporting Text y
// Has Help Icon (oculto por default).
//   Mobile:  padding 16 · ícono 16 + título Badge M Bold (10/14) · monto
//            Title S (16/24) · Chip Ghost Small + texto Overline S SemiBold
//            en la MISMA fila (wrap, gap 2).
//   Desktop: padding 16 · ícono 20 + título Badge L Bold (12/16) · monto
//            Title M (18/24) · Chip Ghost Medium y texto Overline L SemiBold
//            apilados (columna, gap 2).
// Default: fondo surface-level2 + border-default, acento brand-primary.
// Warning/Error/Info: fondo = hover del botón outline del tono y borde =
// chip-*-text (el color fuerte, no el borde pastel del chip).
export const AMOUNT_STATUS = (t) => ({
  default: { bg: t.v["surface-level2"], border: t.border.default, accent: t.v["brand-primary"], chipTone: "primary" },
  warning: { bg: t.v["button-outline-warning-hover"], border: t.chips.warning.text, accent: t.chips.warning.text, chipTone: "warning" },
  error:   { bg: t.v["button-outline-error-hover"],   border: t.chips.error.text,   accent: t.chips.error.text,   chipTone: "error" },
  info:    { bg: t.v["button-outline-info-hover"],    border: t.chips.info.text,    accent: t.chips.info.text,    chipTone: "info" },
});

export const AmountSummaryCard = ({
  breakpoint = "mobile",
  status = "default",
  icon: Icon = Payments,
  title,
  hasCurrency = true,
  currency = "AR$",
  amount = "3.600.000",
  hasChip = true,
  chipIcon: ChipIcon = TrendingUp,
  chipLabel = "+12,4%",
  supportingText,
  helpText,
  width,
  // chart (1.29.1): mini gráfico debajo del monto, en el color de la card.
  //   Figma: Has Chart + Chart Type (Line/Bars) + Has Compare.
  //   { type: "line" (default) | "bars", values, compare (línea gris de
  //   comparación, solo line), area (relleno suave, solo line), ariaLabel }.
  //   Alto 32 en mobile y 40 en desktop, a todo el ancho de la card.
  chart,
}) => {
  const t = useT();
  const { t: tr } = useLocale();
  const s = AMOUNT_STATUS(t)[status] || AMOUNT_STATUS(t).default;
  const desktop = breakpoint === "desktop";
  const iconPx = desktop ? 20 : 16;
  // comfortable (1.28.7): título, chip y texto de apoyo a 14/20 como mínimo
  // en los dos breakpoints (master: 12/16 desktop, 10/14 mobile).
  const tx = useTextSize();
  const comfortable = useComfortable();
  return (
    <Paper
      elevation={0}
      sx={{
        // Con un ancho propio ("100%" en una grilla) no se fija mínimo: dos
        // cards por fila tienen que entrar en 320 px.
        width, minWidth: width ? 0 : 195, boxSizing: "border-box",
        p: "15px", display: "flex", flexDirection: "column", gap: "4px", // borde interior en Figma (no suma): padding del master -1
        background: s.bg, border: `1px solid ${s.border}`, borderRadius: "16px", // card-radius
      }}
    >
      <Stack direction="row" sx={{ alignItems: "center", gap: "4px", width: "100%" }}>
        <Stack direction="row" sx={{ alignItems: "center", gap: "4px", flex: 1, minWidth: 0 }}>
          <Icon sx={{ fontSize: iconPx, color: s.accent }} />
          <Typography
            sx={{
              // Contraste (1.28.11): el título en brand-primary daba 2.7:1; el
              // texto va en button-outline-text (default) y el ícono sigue en el acento.
              fontWeight: 700, color: status === "default" || !status ? t.v["button-outline-text"] : s.accent, letterSpacing: "0.1px",
              // comfortable: el título baja de línea en vez de cortarse.
              ...(comfortable ? {} : { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }),
              ...(desktop ? tx(12, 16) : tx(10, 14)),
            }}
          >
            {title ?? tr(STR.monthlyIncome)}
          </Typography>
        </Stack>
        {helpText && (
          <Tooltip title={helpText} arrow>
            {/* El foco va en un span (los SVG de MUI son aria-hidden). */}
            <Box
              component="span"
              tabIndex={0}
              role="img"
              aria-label={helpText}
              sx={{ display: "inline-flex", cursor: "help", borderRadius: "50%", "&:focus-visible": { outline: `2px solid ${s.accent}` } }}
            >
              <HelpOutlineOutlined sx={{ fontSize: iconPx, color: t.text.secondary }} />
            </Box>
          </Tooltip>
        )}
      </Stack>
      <Stack
        direction="row"
        sx={{
          // En cards angostas (dos por fila en 320 px) la moneda y el monto
          // pasan a dos líneas en vez de salirse del borde.
          alignItems: "center", columnGap: "4px", flexWrap: "wrap", color: t.text.primary,
          fontSize: desktop ? 18 : 16, lineHeight: "24px", letterSpacing: desktop ? 0 : "0.1px",
        }}
      >
        {hasCurrency && <Box component="span" sx={{ fontWeight: 400, whiteSpace: "nowrap" }}>{currency}</Box>}
        <Box component="span" sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>{amount}</Box>
      </Stack>
      {chart?.values?.length > 0 && (
        <Box sx={{ my: "4px" }}>
          {chart.type === "bars"
            ? <MiniBars values={chart.values} color={s.accent} height={desktop ? 40 : 32} ariaLabel={chart.ariaLabel} />
            : <AASparkline values={chart.values} compare={chart.compare} area={chart.area ?? true} color={s.accent} height={desktop ? 40 : 32} ariaLabel={chart.ariaLabel} />}
        </Box>
      )}
      {hasChip && (
        <Box
          sx={desktop
            ? { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px" }
            : { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px" }}
        >
          {/* Chip Ghost real del DS (AAChip), sin el padding exterior: en el
              master el ícono arranca al ras del borde del contenido. */}
          <AAChip
            tone={s.chipTone}
            variant="ghost"
            size={desktop ? "medium" : "small"}
            icon={<ChipIcon sx={{ fontSize: desktop ? 16 : 14 }} />}
            label={chipLabel}
            sx={{
              height: comfortable ? 20 : desktop ? 20 : 16, border: "none",
              fontSize: comfortable ? 14 : desktop ? 13 : 12, letterSpacing: desktop ? "0.2px" : "0.3px",
              "& .MuiChip-label": { padding: "0 4px" },
              "& .MuiChip-icon": { color: s.accent, margin: 0 },
            }}
          />
          <Typography
            sx={{
              fontWeight: 600, color: t.text.primary, letterSpacing: "0.1px", whiteSpace: "nowrap",
              ...(desktop ? tx(12, 16) : tx(10, 14)),
            }}
          >
            {supportingText ?? tr(STR.vsLastMonth)}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};
