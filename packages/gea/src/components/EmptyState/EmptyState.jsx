import React from "react";
import { Box, Button } from "@mui/material";
import { InboxOutlined, CheckCircle } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { AAStepper } from "../Stepper/Stepper";
import { AAIllustration } from "../Illustration/Illustration";

// Empty State — página "Empty State" del Figma (master 1438:27,
// 2026-10-26). Ícono en círculo de 64 (chip-<tone>-filled-soft-bg, ícono
// 32 chip-<tone>-outline-icon, como AAFeatureCard iconCircle), título,
// texto y acción opcional (un AAButton), todo centrado.
//   inline: padding 24, gap 16, título H5 (20/28).
//   page:   padding 48, gap 24, título H4 (24/32), ancho máx. 560.
// Texto: Body/Medium text-secondary.
// Tone=Success (1.28.0, set 1438:27 → 1679:683 / 1679:746): cierre de un
// flujo. Círculo chip-success-filled-soft-bg con check_circle Filled
// icon-success, título, texto, pasos siguientes opcionales (`steps` +
// `current`: Numbered Stepper vertical a todo el ancho) y acciones
// (`primaryAction` / `secondaryAction`: Button Medium en Inline, Large en
// Page; el secundario en Ghost). `variant="success"` = Inline con
// tone="success"; para Page, variant="page" tone="success".
// `illustration` (2026-12, opcional): nombre de una escena de AAIllustration
// ("success", "empty", …). Reemplaza al círculo con ícono por la escena,
// decorativa, de 160 de ancho en Inline y 240 en Page. Figma: Has
// Illustration + Illustration (instancia del set 1943:1642) en el master.
// Sin la prop, igual que antes.
const V = tokens.v;
const font = "'Plus Jakarta Sans', sans-serif";

/**
 * @param {{
 *   action?: any,
 *   current?: number,
 *   description?: any,
 *   icon?: any,
 *   illustration?: "success" | "empty" | "error" | "welcome" | "booking" | "advisor" | "upload" | "offline",
 *   primaryAction?: any,
 *   secondaryAction?: any,
 *   steps?: any,
 *   sx?: import("@mui/material/styles").SxProps<import("@mui/material/styles").Theme>,
 *   title?: any,
 *   titleComponent?: string,
 *   tone?: "success" | "primary" | (string & {}),
 *   variant?: "page" | "success" | "inline" | (string & {}),
 * }} props
 */
export const AAEmptyState = ({ icon, title, description, action, variant = "inline", tone = "primary", titleComponent = "h2", steps, current = 0, primaryAction, secondaryAction, illustration, sx }) => {
  const page = variant === "page";
  const success = tone === "success" || variant === "success";
  const Icon = icon ?? (success ? CheckCircle : InboxOutlined);
  const iconColor = success ? V["icon-success"] : V[`chip-${tone}-outline-icon`];
  const circle = V[`chip-${success ? "success" : tone}-filled-soft-bg`];
  const btnSize = page ? "large" : "medium";
  const actionBtn = (a, variant) => a && (
    <Button variant={variant} size={btnSize} onClick={a.onClick} href={a.href} disabled={a.disabled}>{a.label}</Button>
  );
  const actions = action ?? ((primaryAction || secondaryAction) && (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
      {actionBtn(primaryAction, "contained")}
      {actionBtn(secondaryAction, "text")}
    </Box>
  ));
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: page ? "24px" : "16px", p: page ? "48px" : "24px", maxWidth: page ? 560 : "100%", mx: page ? "auto" : 0, boxSizing: "border-box", fontFamily: font }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {illustration ? (
        <AAIllustration name={illustration} size={page ? 240 : 160} sx={{ flexShrink: 0 }} />
      ) : (
        <Box aria-hidden sx={{ width: 64, height: 64, borderRadius: "999px", background: circle, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon sx={{ fontSize: 32, color: iconColor }} />
        </Box>
      )}
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Box component={titleComponent} sx={{ m: 0, fontSize: page ? 24 : 20, lineHeight: page ? "32px" : "28px", fontWeight: 700, color: V["text-primary"] }}>{title}</Box>
        {description && <Box component="p" sx={{ m: 0, fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: V["text-secondary"] }}>{description}</Box>}
      </Box>
      {steps?.length > 0 && (
        <AAStepper variant={"numbered"} orientation="vertical" steps={steps} current={current} sx={{ width: "100%", textAlign: "left" }} />
      )}
      {actions}
    </Box>
  );
};
