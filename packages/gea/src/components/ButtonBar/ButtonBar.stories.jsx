// Historias de Storybook. El componente vive en ./ButtonBar.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { useState } from "react";
import { Stack, Typography } from "@mui/material";
import {
  Home, HomeOutlined, Search, SearchOutlined, Favorite, FavoriteBorder,
  Notifications, NotificationsNone, Person, PersonOutlineOutlined,
} from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  NAV,
  STR,
  Item,
  AAButtonBar,
} from "./ButtonBar";

export default {
  title: "Actions/Button Bar",
  tags: ["autodocs"],
  excludeStories: ["AAButtonBar"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("20:1736") } } },
};

export const States = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <div>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.noSelection)}</Typography>
        <AAButtonBar defaultSelected={null} />
      </div>
      <div>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.selectedHome)}</Typography>
        <AAButtonBar defaultSelected={0} />
      </div>
      <div>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.disabledItem)}</Typography>
        <AAButtonBar defaultSelected={1} disabledItems={[3]} />
      </div>
    </Stack>
  );
};
States.storyName = "Estados";

export const Playground = () => <AAButtonBar />;
Playground.storyName = "Interactivo — haz clic en los ítems";

export const MobileBottomBar = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
      <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.mobileBottomBar)}</Typography>
      <AAButtonBar width={360} />
    </Stack>
  );
};
MobileBottomBar.storyName = "Bottom bar mobile";

// Ítems propios con selección controlada y ancho completo.
export const CustomItems = () => {
  const [value, setValue] = useState("panel");
  return (
    <AAButtonBar width="100%" aria-label="Navegación" value={value} onChange={setValue}
      items={[
        { key: "panel", label: "Panel", icon: HomeOutlined, iconSelected: Home },
        { key: "buscar", label: "Buscar", icon: SearchOutlined, iconSelected: Search },
        { key: "perfil", label: "Perfil", icon: PersonOutlineOutlined, iconSelected: Person, disabled: true },
      ]} />
  );
};
CustomItems.storyName = "Ítems propios";
