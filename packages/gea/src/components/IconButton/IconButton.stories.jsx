// Historias de Storybook. El componente vive en ./IconButton.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Edit, FavoriteBorderOutlined, Favorite, NotificationsOutlined, Notifications, HomeOutlined, Home, ShareOutlined, Share } from "@mui/icons-material";
import { Button as AAButton } from "@mui/material";
import { AAStateIcon } from "../../lib/StateIcon";
import { AATabs } from "../Tab/Tab";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  SIZES,
  ICON_SIZES,
  TONE,
  none,
  line,
  brandStyle,
  styleFor,
  inverseStyle,
  AAIconButton,
} from "./IconButton";

export default {
  title: "Actions/Icon Button",
  tags: ["autodocs"],
  excludeStories: ["AAIconButton"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("14:655") } } },
  argTypes: {
    size: { control: "select", options: Object.keys(SIZES) },
    tone: { control: "select", options: Object.keys(TONE) },
    variant: { control: "select", options: ["primary", "secondary", "soft", "tertiary", "ghost"] },
    inverse: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: { size: "medium", tone: "brand", variant: "primary", inverse: false, disabled: false },
};

export const Variants = () => {
  const { t } = useLocale();
  const edit = t(STR.edit);
  return (
    <Stack spacing={3}>
      {Object.keys(TONE).map((tone) => (
        <Stack key={tone} spacing={1}>
          <Typography variant="overline" sx={{ color: "text.secondary" }}>{tone}</Typography>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            {["primary", "secondary", "soft", "tertiary", "ghost"].map((v) => (
              <AAIconButton key={v} tone={tone} variant={v} aria-label={`${edit} (${tone} ${v})`} />
            ))}
            <AAIconButton disabled aria-label={`${edit} (${t(STR.disabled)})`} />
          </Stack>
        </Stack>
      ))}
      <Stack spacing={1}>
        <Typography variant="overline" sx={{ color: "text.secondary" }}>{t(STR.sizes)}</Typography>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-end" }}>
          {Object.keys(SIZES).map((s) => <AAIconButton key={s} size={s} aria-label={`${edit} (${s})`} />)}
        </Stack>
      </Stack>
    </Stack>
  );
};
Variants.storyName = "5 variantes × 5 tonos";

// Inverse Color: Tertiary y Ghost sobre fondo oscuro (el hero con foto, el
// header comercial). Hover/Active con overlay blanco — ver inverseStyle.
export const Inverse = () => {
  const { t } = useLocale();
  const edit = t(STR.edit);
  return (
    <Stack direction="row" spacing={1.5} sx={{ p: 3, borderRadius: "12px", background: "#141414", alignItems: "center", width: "fit-content" }}>
      {Object.keys(SIZES).map((s) => (
        <React.Fragment key={s}>
          <AAIconButton size={s} variant="tertiary" inverse aria-label={`${edit} (inverse tertiary ${s})`} />
          <AAIconButton size={s} variant="ghost" inverse aria-label={`${edit} (inverse ghost ${s})`} />
        </React.Fragment>
      ))}
    </Stack>
  );
};
Inverse.storyName = "Inverse Color (fondo oscuro)";

export const Playground = (args) => <AAIconButton {...args} />;

// Regla del DS (2026-10-27): ícono Outlined en reposo y hover; Filled al
// presionar (Active) o cuando el control está seleccionado.
export const OutlinedToFilled = () => {
  const [fav, setFav] = useState(false);
  const [tab, setTab] = useState("home");
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <AAIconButton icon={FavoriteBorderOutlined} activeIcon={Favorite} selected={fav} onClick={() => setFav((f) => !f)} aria-label="Lorem ipsum" />
        <AAIconButton variant="secondary" icon={NotificationsOutlined} activeIcon={Notifications} aria-label="Lorem ipsum" />
        <AAButton variant="contained" startIcon={<AAStateIcon icon={HomeOutlined} activeIcon={Home} />}>Lorem ipsum</AAButton>
        <AAButton variant="secondary" startIcon={<AAStateIcon icon={ShareOutlined} activeIcon={Share} />}>Lorem ipsum</AAButton>
      </Stack>
      <AATabs value={tab} onChange={setTab} size="medium" items={[{ value: "home", label: "Lorem", icon: HomeOutlined, activeIcon: Home }, { value: "fav", label: "Ipsum", icon: FavoriteBorderOutlined, activeIcon: Favorite }]} />
      <Typography variant="caption" sx={{ color: "text.secondary" }}>Presiona los botones (Active) o elige una pestaña: el ícono pasa a Filled. En hover sigue Outlined.</Typography>
    </Stack>
  );
};
OutlinedToFilled.storyName = "Ícono Outlined → Filled (Active y seleccionado)";
