// Historias de Storybook. El componente vive en ./Calendar.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { useState } from "react";
import { Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  DayCell,
  RangeMonthGrid,
  AAAvailabilityCalendar,
  AARangeCalendar,
  DEMO_MONTH,
  DEMO_TODAY,
  demoDayStatus,
} from "./Calendar";

export default {
  title: "Inputs/Calendar",
  tags: ["autodocs"],
  excludeStories: ["RangeMonthGrid", "AAAvailabilityCalendar", "AARangeCalendar", "DEMO_MONTH", "DEMO_TODAY", "demoDayStatus"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("758:8609") } } },
};

export const Estados = () => {
  const { locale } = useLocale();
  return (
    <Stack spacing={2}>
      {STR.states[locale].map(([status, label]) => (
        <Stack key={status} direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <DayCell day="00" status={status} size={40} />
          <Typography variant="body2" sx={{ color: "text.secondary" }}>{label}</Typography>
        </Stack>
      ))}
    </Stack>
  );
};
Estados.storyName = "Estados del día";

// AAAvailabilityCalendar con el mismo mes del master (julio 2025).
const demo = { month: DEMO_MONTH, today: DEMO_TODAY, getDayStatus: demoDayStatus };
export const Desktop = () => <AAAvailabilityCalendar {...demo} breakpoint="desktop" />;
Desktop.storyName = "Disponibilidad — Desktop (52px)";

export const Mobile = () => <AAAvailabilityCalendar {...demo} breakpoint="mobile" />;
Mobile.storyName = "Disponibilidad — Mobile (28px)";

// Con fechas reales: mes actual, hoy marcado, días pasados deshabilitados.
export const CurrentMonth = () => {
  const [value, setValue] = useState({ start: null, end: null });
  return (
    <Stack spacing={4}>
      <AAAvailabilityCalendar />
      <AARangeCalendar value={value} onChange={setValue} />
    </Stack>
  );
};
CurrentMonth.storyName = "Mes actual (fechas reales)";

// Tamaños reales del master (nodo 758:8580, verificado vía API): 52 desktop,
// 40 mobile — antes una única story a 48px sin distinguir breakpoint.
export const RangeSelectionDesktop = () => <AARangeCalendar month={DEMO_MONTH} today={DEMO_TODAY} breakpoint="desktop" />;
RangeSelectionDesktop.storyName = "Selector de rango — Desktop (52px)";

export const RangeSelectionMobile = () => <AARangeCalendar month={DEMO_MONTH} today={DEMO_TODAY} breakpoint="mobile" />;
RangeSelectionMobile.storyName = "Selector de rango — Mobile (40px)";
