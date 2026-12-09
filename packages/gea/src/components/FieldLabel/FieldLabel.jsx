import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { useTextSize } from "../../lib/Density";

/**
 * AAFieldLabel — título de un campo o de un grupo de campos (ej.
 * "Comodidades", "Dirección"), con el mismo estilo que el label de
 * labelPlacement="top" de Text Field / Autocomplete / Quantity Stepper:
 * 14/20 SemiBold text-primary, asterisco chip-error-text.
 *
 * @prop {string} htmlFor  si apunta a un input, se renderiza como <label>
 * @prop {string} id  para nombrar un grupo con aria-labelledby
 * @prop {boolean} required · disabled
 * @prop {ReactNode} action  a la derecha (ej. botón "Escribir con IA")
 * @prop {ReactNode} description  texto de ayuda debajo (12/16 text-secondary)
 */
export const AAFieldLabel = ({ children, htmlFor, id, required = false, disabled = false, action, description, sx }) => {
  const t = tokens;
  // comfortable (1.28.7): description 12/16 → 14/20.
  const tx = useTextSize();
  return (
    <Box sx={[{ mb: "8px" }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: "8px", minHeight: 20 }}>
        <Typography
          component={htmlFor ? "label" : "div"}
          htmlFor={htmlFor}
          id={id}
          sx={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, color: disabled ? t.text.disabled : t.text.primary }}
        >
          {children}
          {required && <Box component="span" aria-hidden sx={{ color: disabled ? t.text.disabled : t.chips.error.text }}> *</Box>}
        </Typography>
        {action && <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>{action}</Box>}
      </Stack>
      {description && (
        <Typography sx={{ mt: "2px", ...tx(12, 16), color: disabled ? t.text.disabled : t.text.secondary }}>
          {description}
        </Typography>
      )}
    </Box>
  );
};
