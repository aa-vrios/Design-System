import React from "react";
import { ButtonBase, Box } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { GoogleBrandIcon } from "../Menu/Menu";
import { useLocale } from "../../i18n/LocaleContext";

export const STR = {
  google: { es: "Continuar con Google", en: "Continue with Google" },
};

// Social Login Button — master "Social Login Button" (página Button,
// 2026-10-21). Sigue la guía de marca de Google: fondo, borde y texto fijos
// (variables Social/Google/*, claro #FFFFFF / #747775 / #1F1F1F y oscuro
// #131314 / #8E918F / #E3E3E3), hover #F8F9FA / #252627 y el logo G a color.
// Medidas: Medium 40 de alto, padding 12, logo 20, gap 10, texto 14/20
// SemiBold; Large 52, padding 16, logo 24, gap 12, texto 16/24. Radio 6 /
// 8 (button-radius-md/lg) y borde interior de 1px, como Button.
const SIZES = {
  medium: { h: 40, px: 12, icon: 20, gap: 10, fs: 14, lh: 20, r: 6 },
  large:  { h: 52, px: 16, icon: 24, gap: 12, fs: 16, lh: 24, r: 8 },
};

export const AASocialLoginButton = ({ provider = "google", size = "medium", fullWidth = false, disabled, onClick, children, sx, ...rest }) => {
  const { t } = useLocale();
  const s = SIZES[size] ?? SIZES.medium;
  const V = tokens.v;
  return (
    <ButtonBase
      onClick={onClick}
      disabled={disabled}
      {...rest}
      sx={[{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: `${s.gap}px`,
        height: s.h, px: `${s.px - 1}px`, width: fullWidth ? "100%" : "auto", boxSizing: "border-box",
        borderRadius: `${s.r}px`, border: `1px solid ${V["social-google-border"]}`,
        background: V["social-google-bg"], color: V["social-google-text"],
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: s.fs, lineHeight: `${s.lh}px`, fontWeight: 600,
        transition: "background-color 150ms ease",
        "&:hover": { background: V["social-google-bg-hover"] },
        "&.Mui-focusVisible": { outline: `2px solid ${V["border-focus"]}`, outlineOffset: "2px" },
        "&.Mui-disabled": { opacity: 0.38 },
      }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {provider === "google" && <GoogleBrandIcon size={s.icon} />}
      <Box component="span">{children ?? t(STR.google)}</Box>
    </ButtonBase>
  );
};
