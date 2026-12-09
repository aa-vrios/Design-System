// Historias de Storybook. Los componentes viven en ./Marketing.jsx (es lo que
// exporta la librería @alquiler-argentina/gea).
import React, { useState } from "react";
import { Box, Stack, Button } from "@mui/material";
import { PaymentsOutlined, PersonOutlined, LocationOnOutlined, StarOutlined } from "@mui/icons-material";
import { varTokens as tokens } from "../../theme";
import { figmaLinkMarkdown } from "../../figma";
import { AAGoogleLogo } from "../BrandIcon/BrandIcon";
import { AACheckList, AAStatCard, AAStatGroup, AAFeatureCard, AAPlanCard, AAInfoBanner, SHADOW } from "./Marketing";

export default {
  title: "Marketing/Landing",
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "Piezas de landing: Check Item, Stat Card, Stat Group, Feature Card, Plan Card e Info Banner. " + figmaLinkMarkdown("1359:4") } } },
};

const STATS = [{ value: "0.000", label: "lorem ipsum dolor" }, { value: "$00.000", label: "sit amet consectetur" }, { value: "000", label: "adipiscing elit" }];

export const CheckItems = () => (
  <Stack direction="row" spacing={6}>
    <AACheckList items={["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"]} />
    <AACheckList tone="secondary" items={["Ut labore et dolore magna", "Ut enim ad minim veniam"]} />
  </Stack>
);
CheckItems.storyName = "Check Item (Primary y Secondary)";

export const Stats = () => (
  <Stack spacing={3}>
    <Stack direction="row" spacing={2}>
      <AAStatCard value="00.000" label="lorem ipsum dolor" sx={{ width: 240 }} />
      <AAStatCard value="0.000" label="sit amet consectetur" size="large" sx={{ width: 240 }} />
    </Stack>
    <AAStatGroup header="Lorem ipsum" stats={STATS} sx={{ width: 358 }} />
    <AAStatGroup header="Lorem ipsum" stats={STATS} direction="horizontal" />
  </Stack>
);
Stats.storyName = "Stat Card y Stat Group";

export const Features = () => (
  <Stack spacing={3}>
    <Stack direction="row" spacing={3}>
      <AAFeatureCard type="icon" icon={LocationOnOutlined} title="Lorem ipsum dolor sit amet" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore." sx={{ width: 320 }} />
      <AAFeatureCard type="iconCircle" variant="elevated" icon={PaymentsOutlined} title="Consectetur adipiscing" description="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip." sx={{ width: 320 }} />
      <AAFeatureCard type="iconCircle" variant="elevated" tone="secondary" icon={PersonOutlined} title="Sed do eiusmod tempor" description="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore." sx={{ width: 320 }} />
    </Stack>
    <Box sx={{ background: tokens.v["inverse-brand-surface"], p: 3, borderRadius: "16px", display: "flex", gap: 3, flexWrap: "wrap" }}>
      <AAFeatureCard type="step" variant="onBrand" number={1} title="Lorem ipsum dolor" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." sx={{ width: 300 }} />
      <AAFeatureCard type="step" variant="onBrand" layout="horizontal" number={2} title="Consectetur adipiscing elit" description="Sed do eiusmod tempor incididunt ut labore." sx={{ width: 358 }} />
    </Box>
  </Stack>
);
Features.storyName = "Feature Card (ícono, ícono en círculo y paso)";

export const StepsOnLight = () => (
  <Box sx={{ background: tokens.v["background-soft-hover-primary"], p: 3, borderRadius: "16px", display: "flex", gap: 3, flexWrap: "wrap" }}>
    {[1, 2, 3].map((n) => <AAFeatureCard key={n} type="step" variant="elevated" number={n} title="Lorem ipsum dolor" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit." sx={{ width: 300 }} />)}
    <AAFeatureCard type="step" variant="outline" layout="horizontal" number={4} title="Consectetur adipiscing elit" description="Sed do eiusmod tempor incididunt ut labore." sx={{ width: 358 }} />
  </Box>
);
StepsOnLight.storyName = "Feature Card paso · Elevated y Outline";

const ITEMS = ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor incididunt", "Ut labore et dolore magna aliqua", "Ut enim ad minim veniam"];
export const Plans = () => (
  <Stack direction="row" spacing={3} sx={{ pt: 2, alignItems: "flex-start" }}>
    <AAPlanCard name="Lorem ipsum" subtitle="Dolor sit amet" includesLabel="Lorem ipsum:" items={ITEMS} action={<Button variant="secondary" size="large" fullWidth>Button</Button>} sx={{ width: 320 }} />
    <AAPlanCard featured badgeLabel="Lorem ipsum" name="Lorem ipsum" subtitle="Dolor sit amet" includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 4)} action={<Button variant="contained" size="large" fullWidth>Button</Button>} sx={{ width: 320 }} />
    <AAPlanCard featured variant="elevated" badgeTone="secondary" badgeVariant="solid" badgeLabel="Lorem ipsum" name="Lorem ipsum" subtitle="Dolor sit amet" includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 3)} checkTone="secondary" sx={{ width: 320 }} />
  </Stack>
);
Plans.storyName = "Plan Card (normal, destacado y elevado)";

// price + badgeIcon: precio con período y Badge con ícono.
export const PlansWithPrice = () => (
  <Stack direction="row" spacing={3} sx={{ pt: 2, alignItems: "flex-start" }}>
    <AAPlanCard name="Lorem ipsum" subtitle="Dolor sit amet" price={{ amount: "$00.000", period: "/lorem" }} includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 3)} action={<Button variant="secondary" size="large" fullWidth>Button</Button>} sx={{ width: 320 }} />
    <AAPlanCard featured badgeLabel="Lorem ipsum" badgeIcon={StarOutlined} name="Lorem ipsum" subtitle="Dolor sit amet" price={{ amount: "$00.000", period: "/lorem", note: "Lorem ipsum dolor" }} includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 3)} action={<Button variant="contained" size="large" fullWidth>Button</Button>} sx={{ width: 320 }} />
  </Stack>
);
PlansWithPrice.storyName = "Plan Card con precio e ícono en el badge";

// En una grilla las cards se estiran al alto de la fila y el botón queda al
// pie aunque tengan distinta cantidad de ítems.
export const PlansAlignedActions = () => (
  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 320px)", gap: 3, pt: 2 }}>
    {[5, 3, 2].map((n, i) => (
      <AAPlanCard key={n} featured={i === 1} badgeLabel="Lorem ipsum" name="Lorem ipsum" subtitle="Dolor sit amet" includesLabel="Lorem ipsum:" items={ITEMS.slice(0, n)}
        action={<Button variant={i === 1 ? "contained" : "secondary"} size="large" fullWidth>Button</Button>} sx={{ height: "100%" }} />
    ))}
  </Box>
);
PlansAlignedActions.storyName = "Plan Card en fila con botones alineados";

export const SelectablePlans = () => {
  const [plan, setPlan] = useState("b");
  return (
    <Stack role="radiogroup" aria-label="Lorem ipsum" direction="row" spacing={3} sx={{ pt: 2, alignItems: "flex-start" }}>
      {[["a", false], ["b", true], ["c", false]].map(([v, featured]) => (
        <AAPlanCard key={v} selectable inputName="plan" value={v} checked={plan === v} onChange={() => setPlan(v)} featured={featured} badgeLabel="Lorem ipsum"
          name="Lorem ipsum" subtitle="Dolor sit amet" includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 3)} sx={{ width: 320 }} />
      ))}
    </Stack>
  );
};
SelectablePlans.storyName = "Plan Card seleccionable (radiogroup)";

const BANNER = { title: "Lorem ipsum dolor sit amet", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.", badge: "Lorem ipsum" };
export const InfoBanner = () => (
  <Stack spacing={3}>
    <AAInfoBanner {...BANNER} media={<AAGoogleLogo height={48} />} />
    <AAInfoBanner {...BANNER} layout="vertical" media={<AAGoogleLogo height={28} />} sx={{ width: 358 }} />
  </Stack>
);
InfoBanner.storyName = "Info Banner (horizontal y vertical)";

// badgeTone, badgeVariant y badgeIcon: el Badge del banner con otro tono.
export const InfoBannerBadge = () => (
  <AAInfoBanner {...BANNER} badgeTone="success" badgeVariant="solid" badgeIcon={StarOutlined} media={<AAGoogleLogo height={48} />} />
);
InfoBannerBadge.storyName = "Info Banner con Badge de otro tono";

export const BarShadows = () => (
  <Stack spacing={4} sx={{ py: 2 }}>
    <Box sx={{ height: 64, background: tokens.v["background-surface"], boxShadow: SHADOW.barTop, display: "flex", alignItems: "center", px: 3 }}>Shadow/Bar Top: barra fija superior</Box>
    <Box sx={{ height: 64, background: tokens.v["background-surface"], boxShadow: SHADOW.barBottom, display: "flex", alignItems: "center", px: 3 }}>Shadow/Bar Bottom: barra fija inferior</Box>
  </Stack>
);
BarShadows.storyName = "Sombras de barras fijas";

// density="compact" (1.28.2): padding 20 y gaps más chicos, mismos textos.
// Para 3 planes seleccionables en fila en pantallas bajas (≤ 720) y mobile.
export const PlansCompact = () => {
  const [plan, setPlan] = useState("b");
  return (
    <Stack direction="row" spacing={2} role="radiogroup" aria-label="Plan" sx={{ pt: 2, alignItems: "stretch" }}>
      {["a", "b", "c"].map((p, i) => (
        <AAPlanCard key={p} density="compact" selectable inputName="plan-compact" value={p} checked={plan === p} onChange={() => setPlan(p)} featured={i === 1}
          name="Lorem ipsum" subtitle="Dolor sit amet" price={{ amount: "$00.000", period: "/lorem" }} includesLabel="Lorem ipsum:" items={ITEMS.slice(0, 4)} sx={{ width: 300, height: "100%" }} />
      ))}
    </Stack>
  );
};
PlansCompact.storyName = "Plan Card compacta (density)";
