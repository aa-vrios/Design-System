// QA: cada componente en todos sus tamaños con data-qa, para medir en el
// navegador y comparar contra el master de Figma (ver scripts de revisión).
import React from "react";
import { Box, Button, Switch, Stack } from "@mui/material";
import { Add, Search, CheckRounded, ExpandMore } from "@mui/icons-material";
import { AAIconButton } from "../IconButton/IconButton";
import { AAFab } from "../FloatingButton/FloatingButton";
import { AAChip } from "../Chip/Chip";
import { AABadge } from "../Badge/Badge";
import { AATab } from "../Tab/Tab";
import { AATextField } from "../TextField/TextField";
import { AAAutocomplete } from "../Autocomplete/Autocomplete";
import { Dot } from "../Dot/Dot";
import { AAQuantityStepper } from "../QuantityStepper/QuantityStepper";
import { AASearchBar } from "../Search/Search";
import { AAToast } from "../Toast/Toast";
import { AAAvatar } from "../Avatar/Avatar";
import { AAAccordion } from "../Accordion/Accordion";

export default { title: "QA/Medidas", parameters: { docs: { disable: true } } };

const Q = ({ id, children }) => <Box data-qa={id} sx={{ display: "inline-flex", "& > *": { flexShrink: 0 } }}>{children}</Box>;
const S4 = ["small", "medium", "large", "extraLarge"];
const S3 = ["small", "medium", "large"];

export const Todo = () => (
  <Stack spacing={2} sx={{ alignItems: "flex-start", p: 2 }}>
    <Stack direction="row" spacing={2}>{S4.map((s) => <Q key={s} id={`button-${s}`}><Button variant="contained" size={s}>Button</Button></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S4.map((s) => <Q key={s} id={`link-${s}`}><Button variant="link" size={s}>Link</Button></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S4.map((s) => <Q key={s} id={`iconbutton-${s}`}><AAIconButton size={s} aria-label="x" /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`fab-${s}`}><AAFab size={s} aria-label="x" /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`chip-${s}`}><AAChip size={s} label="Chip" /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`chipicon-${s}`}><AAChip size={s} variant="solid" label="Chip" icon={<CheckRounded />} /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`chiptrail-${s}`}><AAChip size={s} label="Chip" trailingIcon={ExpandMore} /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`badge-${s}`}><AABadge size={s}>Badge</AABadge></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`tab-${s}`}><AATab size={s} label="Tab" /></Q>)}</Stack>
    <Stack spacing={2}>{S4.map((s) => <Q key={s} id={`textfield-${s}`}><AATextField size={s} leadingIcon={Search} placeholder="Input" /></Q>)}</Stack>
    <Stack spacing={2}>{S4.map((s) => <Q key={s} id={`autocomplete-${s}`}><AAAutocomplete size={s} leadingIcon={Search} options={["a"]} /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{["small", "medium"].map((s) => <Q key={s} id={`dot-${s}`}><Dot size={s} /></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{["small", "medium"].map((s) => <Q key={s} id={`toggle-${s}`}><Switch size={s} defaultChecked /></Q>)}</Stack>
    <Q id="quantity"><AAQuantityStepper /></Q>
    <Q id="search"><AASearchBar /></Q>
    <Stack direction="row" spacing={2}>{["medium", "small"].map((s) => <Q key={s} id={`toast-${s}`}><AAToast size={s} tone="success" title="Title" autoDismissMs={null}>Este es un texto de marcador.</AAToast></Q>)}</Stack>
    <Stack direction="row" spacing={2}>{S3.map((s) => <Q key={s} id={`avatar-${s}`}><AAAvatar size={s} /></Q>)}{S3.map((s) => <Q key={s} id={`initials-${s}`}><AAAvatar size={s} type="initials" initials="AA" /></Q>)}</Stack>
    <Box sx={{ width: 260 }}><Q id="accordion-mobile"><Box sx={{ width: 260 }}><AAAccordion title="Title" badge="Badge" /></Box></Q></Box>
    <Box sx={{ width: 260 }}><Q id="accordion-desktop"><Box sx={{ width: 260 }}><AAAccordion title="Title" badge="Badge" breakpoint="desktop" /></Box></Q></Box>
  </Stack>
);
