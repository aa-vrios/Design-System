// @alquiler-argentina/gea — punto de entrada de la librería.
//
// Todo lo que se ve en el Storybook de Alquiler Argentina sale de acá: los
// componentes viven en src/components/<Nombre>/<Nombre>.jsx y las historias
// solo los importan. Un cambio en un componente se ve en el Storybook y llega
// a los proyectos con la siguiente versión publicada del paquete.
//
// Uso:
//   import { AAProvider, AAButton, AATable } from "@alquiler-argentina/gea";
//   <AAProvider mode="auto" locale="es"><App /></AAProvider>

// ── Base: proveedor, tema, tokens, idioma ───────────────────────────────
export { AAProvider } from "./lib/AAProvider";
export { AARadio } from "./lib/AARadio";
export { AAStateIcon } from "./lib/StateIcon";
export { aaTheme, aaThemeDark, tokens, tokensDark, varTokens, tokenCssVars, MOTION as AA_MOTION, motionCssVars } from "./theme";
export { LocaleProvider as AALocaleProvider, useLocale as useAALocale } from "./i18n/LocaleContext";
export { FIGMA_FILE_URL, figmaNodeUrl } from "./figma";

// ── Componentes estilados por el tema (MUI + overrides del DS) ──────────
// Button: variant contained=Primary · secondary · soft · outlined=Tertiary ·
// text=Ghost · link; color primary/error/warning/success/info/inverse;
// size small/medium/large/extraLarge.
export {
  Button as AAButton,
  Checkbox as AACheckbox,
  Link as AALink,
  Switch as AASwitch,
  Tooltip as AATooltip,
} from "@mui/material";

// ── Actions ─────────────────────────────────────────────────────────────
export { AAIconButton } from "./components/IconButton/IconButton";
export { AAFab } from "./components/FloatingButton/FloatingButton";
export { AAButtonBar } from "./components/ButtonBar/ButtonBar";

// ── Data display ────────────────────────────────────────────────────────
export { AAAccordion } from "./components/Accordion/Accordion";
export { AAAvatar, AAAvatarListItem } from "./components/Avatar/Avatar";
export { AABadge } from "./components/Badge/Badge";
export { AAChip, AAStatusChip, STATUS_SPEC as AA_STATUS_SPEC } from "./components/Chip/Chip";
export { AAEmptyState } from "./components/EmptyState/EmptyState";
export { AAReveal, AACountUp, AAWordReveal, aaZoomSx, useAAInView, useAAReducedMotion } from "./components/Motion/Motion";
export { AACarousel } from "./components/Carousel/Carousel";
export { Dot as AADot } from "./components/Dot/Dot";
export { AARating, AARatingSummary, AAReviewCard } from "./components/Feedback/Feedback";
export { AATable } from "./components/Table/Table";
export {
  ReservationsCard as AAReservationsCard,
  AmountSummaryCard as AAAmountSummaryCard,
  QuestionsCard as AAQuestionsCard,
  BrandBadge as AASyncBadge,
} from "./components/Cards/Cards";

// ── Feedback ────────────────────────────────────────────────────────────
export { AAToast } from "./components/Toast/Toast";
export { AAAuthModal } from "./components/AuthModal/AuthModal";
export { AAModal, AAModalCard } from "./components/Modal/Modal";
export { AAProgressBar } from "./components/Progress/Progress";
export { AASpinner } from "./components/Spinner/Spinner";

// ── Inputs ──────────────────────────────────────────────────────────────
export { AATextField, AAHelperText } from "./components/TextField/TextField";
export { AAChipGroup } from "./components/Chip/ChipGroup";
export { AAAutocomplete } from "./components/Autocomplete/Autocomplete";
export { AASearchBar, AANewSearch } from "./components/Search/Search";
export { AASelectableCard } from "./components/SelectableCard/SelectableCard";
export { AAQuantityStepper } from "./components/QuantityStepper/QuantityStepper";
export { AASlider } from "./components/Slider/Slider";
export { AAFileUploader } from "./components/FileUploader/FileUploader";
export { AAAvailabilityCalendar, AARangeCalendar, DayCell as AACalendarDay } from "./components/Calendar/Calendar";
export {
  OptionRow as AAMenuOption,
  Card as AAContextMenu,
  BottomSheetModal as AABottomSheet,
} from "./components/Select/Select";

// ── Navigation ──────────────────────────────────────────────────────────
export { AATab, AATabs } from "./components/Tab/Tab";
export { AABreadcrumb } from "./components/Breadcrumb/Breadcrumb";
export { AAStepper } from "./components/Stepper/Stepper";
export { AAFormFooter } from "./components/FormFooter/FormFooter";
export { AAPagination, AATablePagination, AAPaginationBar } from "./components/Pagination/Pagination";
export { AAHeader, NotificationButton as AANotificationButton, MenuButton as AAMenuButton, BackButton as AABackButton } from "./components/Header/Header";
export { AAMenu, AAMobileMenu } from "./components/Menu/Menu";
export { AAFooter, AAStoreBadge, AASocialIcon, AALegalLogos } from "./components/Footer/Footer";

// ── Foundation ──────────────────────────────────────────────────────────
export { Isotype as AAIsotype, Logo as AAWordmark, Logotype as AALogotype } from "./components/Logo/Logo";
export { AAScrollTrack } from "./components/ScrollBar/ScrollBar";
export { AADivider } from "./components/Divider/Divider";
export { AABrandIcon, AAGoogleLogo } from "./components/BrandIcon/BrandIcon";
export { AAFieldLabel } from "./components/FieldLabel/FieldLabel";
export { AASocialLoginButton } from "./components/SocialLoginButton/SocialLoginButton";
export { AACheckItem, AACheckList, AAStatCard, AAStatGroup, AAFeatureCard, AAPlanCard, AAInfoBanner, SHADOW as AA_SHADOWS } from "./components/Marketing/Marketing";
