import React from "react";
import { BookingLogo, AirbnbLogo } from "../Cards/Cards";
import { GoogleBrandIcon } from "../Menu/Menu";
import googleG from "../../assets/brands/google-g.svg";

// Icon Brands — nodo 412:142 del Figma (página Icon): logos a color de
// Google (isotipo 2025 en degradado), Booking (#0C3B7C + punto #00BAFC),
// Airbnb (#FF5A5F) y Facebook (círculo #0866FF con la "f" blanca), 12px en
// el master. Se usan junto a texto (cuenta conectada, sincronización), por eso
// llevan nombre accesible propio salvo que se marquen como decorativos.
export const BRAND_ICON_LABEL = { google: "Google", booking: "Booking", airbnb: "Airbnb", facebook: "Facebook" };

// Facebook (Brand=Facebook del master): logo oficial de Meta, azul #0866FF.
const FacebookLogo = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block" }}>
    <path fill="#0866FF" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    <path fill="#FFFFFF" d="M16.671 15.563l.532-3.49h-3.328V9.809c0-.956.465-1.886 1.956-1.886h1.513V4.952s-1.374-.236-2.686-.236c-2.741 0-4.533 1.671-4.533 4.697v2.66H7.078v3.49h3.047V24a12.1 12.1 0 003.75 0v-8.437h2.796z" />
  </svg>
);

export const AABrandIcon = ({ brand = "google", size = 12, decorative = false }) => {
  const logo = {
    google: <GoogleBrandIcon size={size} />,
    booking: <BookingLogo color="#0c3b7c" dotColor="#00bafc" size={size} />,
    airbnb: <AirbnbLogo color="#ff5a5f" size={size * 11 / 12} />,
    facebook: <FacebookLogo size={size} />,
  }[brand];
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : BRAND_ICON_LABEL[brand]}
      aria-hidden={decorative || undefined}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size, height: size, flexShrink: 0 }}
    >
      {logo}
    </span>
  );
};

// Google Logo — set 1370:7867 del Figma (página Apple & Google badges),
// para menciones tipo "aparece en Google". Type=Logotype (wordmark 2015,
// SVG oficial 272x92) o G (isotipo 2025 en degradado, SVG oficial de
// Wikimedia en assets/brands/google-g.svg; se usa como <img> para que los
// ids de sus degradados no choquen entre instancias). Variantes
// Full Color (fondos claros) y White (fondos oscuros o de marca). Escala
// proporcional por `height`; no se recolorea.
const GOOGLE_PATHS = [
  ["#EA4335", "M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"],
  ["#FBBC05", "M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"],
  ["#4285F4", "M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"],
  ["#34A853", "M225 3v65h-9.5V3h9.5z"],
  ["#EA4335", "M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"],
  ["#4285F4", "M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"],
];
// Silueta de la G 2025 (el clipPath del SVG oficial), para la variante White.
const GOOGLE_G_SILHOUETTE = "M371.3784 193.2406H237.0825v53.4375h77.167c-1.2405 7.5627-4.0259 15.0024-8.1049 21.7862-4.6734 7.7723-10.4511 13.6895-16.373 18.1957-17.7389 13.4983-38.42 16.2584-52.7828 16.2584-36.2824 0-67.2833-23.2865-79.2844-54.9287-.4843-1.1482-.8059-2.3344-1.1975-3.5068-2.652-8.0533-4.101-16.5825-4.101-25.4474 0-9.226 1.5691-18.0575 4.4301-26.3985 11.2851-32.8967 42.9849-57.4674 80.1789-57.4674 7.4811 0 14.6854.8843 21.5173 2.6481 15.6135 4.0309 26.6578 11.9698 33.4252 18.2494l40.834-39.7111c-24.839-22.616-57.2194-36.3201-95.8444-36.3201-30.8782-.00066-59.3863 9.55308-82.7477 25.6992-18.9454 13.0941-34.4833 30.6254-44.9695 50.9861-9.75366 18.8785-15.09441 39.7994-15.09441 62.2934 0 22.495 5.34891 43.6334 15.10261 62.3374v.126c10.3023 19.8567 25.3678 36.9537 43.6783 49.9878 15.9962 11.3866 44.6789 26.5516 84.0307 26.5516 22.6301 0 42.6867-4.0517 60.3748-11.6447 12.76-5.4775 24.0655-12.6217 34.3012-21.8036 13.5247-12.1323 24.1168-27.1388 31.3465-44.4041 7.2297-17.2654 11.097-36.7895 11.097-57.957 0-9.858-.9971-19.8694-2.6881-28.9684Z";
const G_RATIO = 268.1522 / 273.8827;
export const AAGoogleLogo = ({ type = "logotype", color = "fullColor", height = 32, decorative = false }) => {
  const a11y = { role: decorative ? undefined : "img", "aria-label": decorative ? undefined : "Google", "aria-hidden": decorative || undefined };
  const style = { display: "block", flexShrink: 0 };
  if (type === "g") {
    const width = height * G_RATIO;
    if (color !== "white") return <img src={googleG} height={height} width={width} alt={decorative ? "" : "Google"} aria-hidden={decorative || undefined} style={style} />;
    return (
      <svg viewBox="0 0 268.1522 273.8827" height={height} width={width} {...a11y} style={style}>
        <path fill="#FFFFFF" transform="matrix(0.957922,0,0,0.985255,-90.17436,-78.85577)" d={GOOGLE_G_SILHOUETTE} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 272 92" height={height} width={(height * 272) / 92} {...a11y} style={style}>
      {GOOGLE_PATHS.map(([fill, d], i) => <path key={i} fill={color === "white" ? "#FFFFFF" : fill} d={d} />)}
    </svg>
  );
};
