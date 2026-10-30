import React from "react";
import { Box } from "@mui/material";
import { InboxOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";

// Empty State — página "Empty State" del Figma (master 1438:27,
// 2026-10-26). Ícono en círculo de 64 (chip-<tone>-filled-soft-bg, ícono
// 32 chip-<tone>-outline-icon, como AAFeatureCard iconCircle), título,
// texto y acción opcional (un AAButton), todo centrado.
//   inline: padding 24, gap 16, título H5 (20/28).
//   page:   padding 48, gap 24, título H4 (24/32), ancho máx. 560.
// Texto: Body/Medium text-secondary.
const V = tokens.v;
const font = "'Plus Jakarta Sans', sans-serif";

export const AAEmptyState = ({ icon: Icon = InboxOutlined, title, description, action, variant = "inline", tone = "primary", titleComponent = "h2", sx }) => {
  const page = variant === "page";
  return (
    <Box sx={[{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: page ? "24px" : "16px", p: page ? "48px" : "24px", maxWidth: page ? 560 : "100%", mx: page ? "auto" : 0, boxSizing: "border-box", fontFamily: font }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box aria-hidden sx={{ width: 64, height: 64, borderRadius: "999px", background: V[`chip-${tone}-filled-soft-bg`], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon sx={{ fontSize: 32, color: V[`chip-${tone}-outline-icon`] }} />
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Box component={titleComponent} sx={{ m: 0, fontSize: page ? 24 : 20, lineHeight: page ? "32px" : "28px", fontWeight: 700, color: V["text-primary"] }}>{title}</Box>
        {description && <Box component="p" sx={{ m: 0, fontSize: 14, lineHeight: "20px", letterSpacing: "0.1px", color: V["text-secondary"] }}>{description}</Box>}
      </Box>
      {action}
    </Box>
  );
};
