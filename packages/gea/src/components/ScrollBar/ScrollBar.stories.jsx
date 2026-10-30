// Historias de Storybook. El componente vive en ./ScrollBar.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React from "react";
import { Stack, Typography } from "@mui/material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { useLocale } from "../../i18n/LocaleContext";

import {
  STR,
  AAScrollTrack,
} from "./ScrollBar";

export default {
  title: "Foundation/Scrollbar",
  tags: ["autodocs"],
  excludeStories: ["AAScrollTrack"],
  parameters: { docs: { description: { component: figmaLinkMarkdown("193:8080") } } },
};

export const ScrollBar = () => {
  const { t } = useLocale();
  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: "flex-start" }}>
      <AAScrollTrack />
      <div
        style={{
          width: 260,
          height: 220,
          overflowY: "scroll",
          border: `1px solid ${tokens.border.subtle}`,
          borderRadius: 8,
          padding: 12,
        }}
        className="aa-scroll-demo"
      >
        <style>{`
          .aa-scroll-demo::-webkit-scrollbar { width: 14px; }
          .aa-scroll-demo::-webkit-scrollbar-track { background: ${tokens.action.disabledBg}; border-radius: 8px; border: 4px solid transparent; background-clip: content-box; }
          .aa-scroll-demo::-webkit-scrollbar-thumb { background: ${tokens.action.disabledText}; border-radius: 8px; border: 4px solid transparent; background-clip: content-box; }
        `}</style>
        {Array.from({ length: 14 }).map((_, i) => (
          <Typography key={i} variant="body2" sx={{ py: 0.75, color: "text.secondary" }}>
            {t(STR.item)} {i + 1}
          </Typography>
        ))}
      </div>
    </Stack>
  );
};
ScrollBar.storyName = "Scroll bar";
