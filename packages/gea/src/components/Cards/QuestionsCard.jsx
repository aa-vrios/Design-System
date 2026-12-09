import React from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import { AAAvatarListItem } from "../Avatar/Avatar";
import { AABadge } from "../Badge/Badge";
import { useLocale } from "../../i18n/LocaleContext";
import { useT, STR } from "./CardParts";
import { useTextSize } from "../../lib/Density";

// Questions Card — master 139:2574 (2026-10-26): Mobile/Desktop 296 de
// ancho, card-padding 16, card-radius 16; gap 12 en Mobile y 20 en Desktop
// (bloque superior 4 / 8, encabezado 8 / 12). Header = instancia real de "Avatar
// List Item" (Model 1, Small, verificado) + Badge Small Outline Primary
// (antes un Chip); cuerpo 14/18 Regular text-primary; CTA Button Tertiary
// (Small en Mobile, Medium en Desktop). Desktop: Avatar List Item y Badge
// Medium, cuerpo 15/20.
export const QuestionsCard = ({ breakpoint = "mobile", width = 296, content }) => {
  const tx = useTextSize(); // comfortable (1.28.7): texto mínimo 14/20.
  const t = useT();
  const { t: tr } = useLocale();
  const desktop = breakpoint === "desktop";
  return (
  <Paper elevation={0} sx={{ width, boxSizing: "border-box", p: "15px", border: `1px solid ${t.border.subtle}`, borderRadius: "16px", display: "flex", flexDirection: "column", gap: desktop ? "20px" : "12px" }}>
    <Stack sx={{ gap: desktop ? "8px" : "4px" }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: desktop ? "12px" : "8px" }}>
        {/* 1.29.1: el avatar se achica (nombre y email con "…") y la chip
            conserva su tamaño; antes un email largo empujaba la chip afuera. */}
        <Box sx={{ flex: "1 1 auto", minWidth: 0, overflow: "hidden", "& *": { minWidth: 0 }, "& p, & span": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }}>
          <AAAvatarListItem name="Martín Rodríguez" supportingText="martin.rodriguez@gmail.com" size={desktop ? "medium" : "small"} layout="stacked" verified weight="semibold" />
        </Box>
        <AABadge size={desktop ? "medium" : "small"} variant="tertiary" tone="primary" sx={{ flexShrink: 0 }}>{tr(STR.hoursAgo)}</AABadge>
      </Stack>
      <Typography sx={{ ...(desktop ? tx(14, 20) : tx(12, 18)), letterSpacing: desktop ? "0.1px" : "0.2px", color: t.text.primary }}>
        {content ?? tr(STR.sampleQuestion)}
      </Typography>
    </Stack>
    <Button variant="outlined" size={desktop ? "medium" : "small"} fullWidth>{tr(STR.viewInquiry)}</Button>
  </Paper>
  );
};
