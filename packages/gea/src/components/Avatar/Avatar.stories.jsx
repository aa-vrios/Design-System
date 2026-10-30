// Historias de Storybook. El componente vive en ./Avatar.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PersonOutlineOutlined from "@mui/icons-material/PersonOutlineOutlined";
import Verified from "@mui/icons-material/Verified";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";
import photoAndrea from "../../assets/avatars/andrea.png";
import photoCaroline from "../../assets/avatars/caroline.png";
import photoDaisy from "../../assets/avatars/daisy.png";
import photoJane from "../../assets/avatars/jane.png";
import photoJim from "../../assets/avatars/jim.png";
import photoJohn from "../../assets/avatars/john.png";
import photoLiu from "../../assets/avatars/liu.png";
import photoMark from "../../assets/avatars/mark.png";

import {
  PHOTOS,
  PHOTO_NAMES,
  STR,
  SIZES,
  AAAvatar,
  LIST_SIZES,
  AVATAR_PX,
  VerifiedBadge,
  AAAvatarListItem,
} from "./Avatar";

export default {
  title: "Data Display/Avatar",
  component: AAAvatar,
  tags: ["autodocs"],
  excludeStories: ["AAAvatar", "AAAvatarListItem"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("22:1152") } } },
  argTypes: {
    size:     { control: "inline-radio", options: ["small", "medium", "large"] },
    type:     { control: "inline-radio", options: ["avatar", "initials", "image"] },
    initials: { control: "text", if: { arg: "type", eq: "initials" } },
    photo:    { control: "select", options: PHOTO_NAMES, if: { arg: "type", eq: "image" } },
  },
  args: { size: "medium", type: "avatar", initials: "MM", photo: "Andrea" },
};

export const AllVariants = () => {
  const { t } = useLocale();
  const typeLabel = { avatar: STR.avatarIconType, initials: STR.initialsType, image: STR.imageType };
  return (
  <Stack spacing={3}>
    {["avatar", "initials", "image"].map((type) => (
      <Box key={type}>
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4 }}>
          {t(typeLabel[type])}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {Object.entries(SIZES).map(([size, s]) => (
            <Box key={size} sx={{ textAlign: "center" }}>
              <AAAvatar size={size} type={type} initials="LG" photo="Andrea" />
              <Typography variant="caption" sx={{ display: "block", mt: 0.5 }}>{s.outer}px</Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    ))}
  </Stack>
  );
};
AllVariants.storyName = "All variants";

export const Photos = () => (
  <Stack direction="row" spacing={2.5} useFlexGap sx={{ flexWrap: "wrap" }}>
    {PHOTO_NAMES.map((name) => (
      <Stack key={name} spacing={1} sx={{ alignItems: "center" }}>
        <AAAvatar size="large" type="image" photo={name} />
        <Typography variant="caption" sx={{ color: "text.secondary" }}>{name}</Typography>
      </Stack>
    ))}
  </Stack>
);
Photos.storyName = "Fotos (nodo 715:612)";

export const AllVariantsListItem = () => {
  const { t } = useLocale();
  return (
  <Stack spacing={4}>
    {[
      { layout: "stacked", label: t(STR.model1) },
      { layout: "inline",  label: t(STR.model2) },
    ].map(({ layout, label }) => (
      <Box key={layout}>
        <Typography sx={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "text.secondary", mb: 1.5 }}>
          {label}
        </Typography>
        <Stack spacing={2.5}>
          {["extraSmall", "small", "medium", "large"].map((size) => (
            <Stack key={size} direction="row" spacing={4} sx={{ alignItems: "center" }}>
              <Typography sx={{ fontSize: 11, color: "text.disabled", width: 72, textTransform: "capitalize" }}>
                {size === "extraSmall" ? "Extra small" : size}
              </Typography>
              <AAAvatarListItem
                size={size}
                layout={layout}
                name={t(STR.userName)}
                supportingText={layout === "stacked" ? "email@email.com" : undefined}
                verified
              />
              <AAAvatarListItem
                size={size}
                layout={layout}
                name={t(STR.userName)}
                supportingText={layout === "stacked" ? "email@email.com" : undefined}
                weight="semibold"
              />
            </Stack>
          ))}
        </Stack>
      </Box>
    ))}
  </Stack>
  );
};
AllVariantsListItem.storyName = "All variants — List Item";

export const Playground = (args) => <AAAvatar {...args} />;

export const PlaygroundListItem = ({ name, supportingText, size, layout, verified, weight, hasAvatar }) => (
  <AAAvatarListItem name={name} supportingText={supportingText} size={size} layout={layout} verified={verified} weight={weight} hasAvatar={hasAvatar} />
);
PlaygroundListItem.storyName = "Playground — List Item";
PlaygroundListItem.argTypes = {
  name: { control: "text" },
  supportingText: { control: "text" },
  size: { control: "select", options: ["extraSmall", "small", "medium", "large"] },
  layout: { control: "inline-radio", options: ["stacked", "inline"] },
  verified: { control: "boolean" },
  hasAvatar: { control: "boolean" },
  weight: { control: "inline-radio", options: ["regular", "semibold"] },
};
PlaygroundListItem.args = {
  hasAvatar: true,
  name: "Laura García",
  supportingText: "Propietaria · Córdoba",
  size: "small",
  layout: "stacked",
  verified: true,
  weight: "semibold",
};

export const ListItem = () => {
  const { t } = useLocale();
  return (
    <Stack spacing={2}>
      <AAAvatarListItem name="Laura García" supportingText={t(STR.owner)} verified weight="semibold" />
      <AAAvatarListItem name="Martín Rodríguez" supportingText={t(STR.guestSince)} />
      <AAAvatarListItem name="Sofía Pérez" supportingText={t(STR.host)} verified />
      <AAAvatarListItem name="Juan López" supportingText={t(STR.activeListings)} weight="semibold" />
    </Stack>
  );
};
ListItem.storyName = "Avatar list item (con verificado)";

export const ListItemInline = () => (
  <Stack spacing={1.5}>
    <AAAvatarListItem name="Laura García" layout="inline" verified weight="semibold" size="medium" />
    <AAAvatarListItem name="Martín Rodríguez" layout="inline" size="medium" />
    <AAAvatarListItem name="Sofía Pérez" layout="inline" verified size="medium" />
  </Stack>
);
ListItemInline.storyName = "Avatar list item — inline (Model 2)";
