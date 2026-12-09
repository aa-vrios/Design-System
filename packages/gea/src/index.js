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
export { useDensity as useAADensity } from "./lib/Density";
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
export { AASpeedDial } from "./components/FloatingButton/SpeedDial";
export { AASplitButton } from "./components/SplitButton/SplitButton";
export { AAButtonGroup, AAToggleButtonGroup } from "./components/ButtonGroup/ButtonGroup";
export { AAMenubar } from "./components/Menubar/Menubar";
export { AATransferList } from "./components/TransferList/TransferList";
export { AATimePicker, timeOptions } from "./components/TimePicker/TimePicker";
export { AAButtonBar } from "./components/ButtonBar/ButtonBar";

// ── Data display ────────────────────────────────────────────────────────
export { AAAccordion } from "./components/Accordion/Accordion";
export { AAAvatar, AAAvatarListItem } from "./components/Avatar/Avatar";
export { AABadge } from "./components/Badge/Badge";
export { AAChip, AAStatusChip, STATUS_SPEC as AA_STATUS_SPEC } from "./components/Chip/Chip";
export { AAEmptyState } from "./components/EmptyState/EmptyState";
export { AAIllustration, ILLUSTRATION_NAMES as AA_ILLUSTRATION_NAMES, preloadIllustration as aaPreloadIllustration } from "./components/Illustration/Illustration";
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

export { AAAvatarGroup } from "./components/Avatar/AvatarGroup";
export { AACountBadge } from "./components/Badge/CountBadge";
export { AATimeline } from "./components/Timeline/Timeline";
export { AATreeView } from "./components/TreeView/TreeView";
export { AAMasonry } from "./components/Layout/Masonry";

// ── Feedback ────────────────────────────────────────────────────────────
export { AAToast } from "./components/Toast/Toast";
export { AAAuthModal } from "./components/AuthModal/AuthModal";
export { AAModal, AAModalCard } from "./components/Modal/Modal";
export { AADrawer } from "./components/Drawer/Drawer";
export { AAProgressBar } from "./components/Progress/Progress";
export { AASpinner } from "./components/Spinner/Spinner";
export { AAAutosaveStatus } from "./components/AutosaveStatus/AutosaveStatus";

export { AASkeleton, AASkeletonGroup } from "./components/Skeleton/Skeleton";
export { AAProgressCircle } from "./components/Progress/ProgressCircle";
export { AABackdrop, AAPopover } from "./components/Overlay/Overlay";
export { AACoachmark } from "./components/Coachmark/Coachmark";

// ── Inputs ──────────────────────────────────────────────────────────────
export { AATextField, AAHelperText } from "./components/TextField/TextField";
export { AAAIAssistField } from "./components/AIAssistField/AIAssistField";
export { AAFieldList } from "./components/FieldList/FieldList";
export { AAListItem } from "./components/ListItem/ListItem";
export { AADescriptionList } from "./components/DescriptionList/DescriptionList";
export { AAListingPreviewCard } from "./components/ListingPreviewCard/ListingPreviewCard";
export { AASearchResultCard } from "./components/SearchResultCard/SearchResultCard";
export { AAChipGroup } from "./components/Chip/ChipGroup";
export { AAAmenityPicker } from "./components/AmenityPicker/AmenityPicker";
export { AAAutocomplete } from "./components/Autocomplete/Autocomplete";
export { AASearchBar, AASearchForm, AANewSearch } from "./components/Search/Search";
export { AASelectableCard } from "./components/SelectableCard/SelectableCard";
export { AAQuantityStepper } from "./components/QuantityStepper/QuantityStepper";
export { AASlider } from "./components/Slider/Slider";
export { AAFileUploader } from "./components/FileUploader/FileUploader";
export { AAFileUploaderItem, formatFileSize as aaFormatFileSize } from "./components/FileUploader/FileUploaderItem";
export { AAPhotoThumbnail } from "./components/PhotoAlbum/PhotoThumbnail";
export { AAPhotoAlbum } from "./components/PhotoAlbum/PhotoAlbum";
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
export { AAHeader, NotificationButton as AANotificationButton, MenuButton as AAMenuButton, BackButton as AABackButton, AccountButton as AAAccountButton } from "./components/Header/Header";
export { AAMenu, AAMobileMenu } from "./components/Menu/Menu";
export { AAFooter, AAStoreBadge, AASocialIcon, AALegalLogos } from "./components/Footer/Footer";

export { AABottomNavigation } from "./components/BottomNavigation/BottomNavigation";

// ── Foundation ──────────────────────────────────────────────────────────
export { Isotype as AAIsotype, Logo as AAWordmark, Logotype as AALogotype } from "./components/Logo/Logo";
export { AAScrollTrack } from "./components/ScrollBar/ScrollBar";
export { AAScrollArea } from "./components/ScrollArea/ScrollArea";
export { AADivider } from "./components/Divider/Divider";
export { AABrandIcon, AAGoogleLogo } from "./components/BrandIcon/BrandIcon";
export { AAFieldLabel } from "./components/FieldLabel/FieldLabel";
export { AASocialLoginButton } from "./components/SocialLoginButton/SocialLoginButton";
export { AACheckItem, AACheckList, AAStatCard, AAStatGroup, AAFeatureCard, AAPlanCard, AAInfoBanner, SHADOW as AA_SHADOWS } from "./components/Marketing/Marketing";

// ── Reserva y búsqueda (1.28.8, auditoría de alquilerargentina.com) ─────
export { AAPriceBreakdown } from "./components/Booking/PriceBreakdown";
export { AAPrice } from "./components/Booking/Price";
export { AABookingCard, AABookingBar } from "./components/Booking/BookingCard";
export { AADateRangePicker } from "./components/Booking/DateRangePicker";
export { AAGuestsPicker, guestsSummary as aaGuestsSummary } from "./components/Booking/GuestsPicker";
export { AAUnitOptionCard } from "./components/Booking/UnitOptionCard";
export { AAPolicySection, AAPolicyItem } from "./components/Booking/PolicyBlock";
export { AAFilterPanel, AAFilterSection, AAFilterHighlight, AAFilterCheckboxGroup, AAFilterCounter, AAFilterToggle, AAPriceRangeFilter } from "./components/Filters/FilterPanel";
export { AAFilterBar } from "./components/Filters/FilterBar";
export { AAListingGallery, AAGalleryModal } from "./components/Listing/ListingGallery";
export { AAHighlightsBar, AAExpandableText, AAHostCard, AARatingBreakdown, AAAISummaryCard, AALocationMap, AABookingSummaryCard } from "./components/Listing/ListingParts";
export { AAAmenityGrid, AAAmenitiesModal } from "./components/Listing/Amenities";
export { AAAnnouncementBar, AALoginPrompt, AANewsletterCard, AAAppPromoCard, AAHero, AADestinationCard, AARegionCard, AAPromoCard, AAResultsToolbar, AAMapPreview, AAMapMarker, AASearchSummary, AALinkGrid, AAOfferCard } from "./components/Discovery/Discovery";
export { AADestinationsMenu, AADestinationsMenuButton, AASortControl, aaDestinationOptions } from "./components/Discovery/DestinationsMenu";
export { AATestimonialSlider, AAArticleCard, AAArticleMeta, AAProse, AAStepSection } from "./components/Discovery/Content";
export { AAOfferTable, AAPhotoStrip } from "./components/Discovery/OfferTable";
export { AACommentForm } from "./components/Discovery/CommentForm";

// ── Data (1.29.0, relevado de la Central de Datos de AA) ────────────────
export { AAKpiCard } from "./components/Data/KpiCard";
export { AABarChart } from "./components/Data/BarChart";
export { AADelta } from "./components/Data/Delta";
export { AASegmentedControl } from "./components/Data/SegmentedControl";
export { AADataTable } from "./components/Data/DataTable";
export { aaFormat, aaFormatNumber, aaFormatCompact, aaFormatCurrency, aaFormatPercent, aaFormatDelta, aaFormatMultiplier } from "./lib/format";
export { useAAFormat } from "./lib/useAAFormat";
export { AALineChart } from "./components/Data/LineChart";
export { AASparkline, AATrendCard } from "./components/Data/Sparkline";
export { AAComboChart } from "./components/Data/ComboChart";
export { AAHeatmap } from "./components/Data/Heatmap";
export { AADonutChart, AAGauge } from "./components/Data/DonutChart";
export { AAScatterChart } from "./components/Data/ScatterChart";
export { AARangeBar } from "./components/Data/RangeBar";
export { AADataFreshness } from "./components/Data/DataFreshness";
export { AADateRangeShortcuts, dataRangePresets } from "./components/Data/DateRangeShortcuts";
export { AASideNav } from "./components/Data/SideNav";
