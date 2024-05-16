/// <reference types="react" />
import React, { ChangeEventHandler, ReactNode, ReactElement } from 'react';
import { AlertProps } from '@mui/material/Alert';
import {
  LinkProps,
  PaperProps,
  AvatarProps as AvatarProps$1,
  ButtonProps as ButtonProps$1,
} from '@mui/material';
import { ButtonProps } from '@mui/material/Button';
import { ChipProps } from '@mui/material/Chip';
import { TextFieldProps } from '@mui/material/TextField';
import { ReactInputVerificationCodeProps } from 'react-input-verification-code';
import PropTypes from 'prop-types';
import { LinkProps as LinkProps$1 } from '@mui/material/Link';
import { ListProps } from '@mui/material/List';
import { ListItemProps } from '@mui/material/ListItem';
import { DrawerProps } from '@mui/material/Drawer';
import { AvatarProps as AvatarProps$2 } from '@mui/material/Avatar';
import { BoxProps } from '@mui/material/Box';
import { TypographyProps } from '@mui/material/Typography';
import { PaginationProps } from '@mui/material/Pagination';
import { DialogProps } from '@mui/material/Dialog';
import { RatingProps } from '@mui/material/Rating';
import { CircularProgressProps as CircularProgressProps$1 } from '@mui/material/CircularProgress';
import { GridProps } from '@mui/material/Grid';
import { DividerProps } from '@mui/material/Divider';
import { BottomNavigationProps } from '@mui/material/BottomNavigation';
import { Dayjs } from 'dayjs';
import { DateRange } from '@mui/x-date-pickers-pro';
import { StepperProps } from '@mui/material/Stepper';
import { SliderProps } from '@mui/material/Slider';
import { SwitchProps } from '@mui/material/Switch';
import { ButtonGroupProps } from '@mui/material/ButtonGroup';

interface ISelect {
  nameOfTheKeyWithTheValue: string;
  nameOfTheKeyWithTheLabel: string;
  concatLabel: string;
  placeholder: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  name: string;
  data:
    | string[]
    | {
        [P: string]: string | number;
      }[];
  error: boolean;
  campo: string;
  variant: 'standard' | 'outlined' | 'filled' | undefined;
  helperText: string;
}
declare function Select({
  nameOfTheKeyWithTheValue,
  nameOfTheKeyWithTheLabel,
  concatLabel,
  placeholder,
  value,
  onChange,
  name,
  data,
  error,
  campo,
  variant,
  helperText,
}: ISelect): JSX.Element;

declare function Alert(props: AlertProps): JSX.Element;

interface IBreadcrums {
  linkAttribute: LinkProps[];
  separator: string;
}
declare function Breadcrumbs({
  linkAttribute,
  separator,
}: IBreadcrums): JSX.Element;

declare function Buttons(props: ButtonProps): JSX.Element;

declare function Card(props: PaperProps): JSX.Element;

declare function Chip(props: ChipProps): JSX.Element;

declare function IconLabelButtons(props: ButtonProps): JSX.Element;

declare function Input(props: TextFieldProps): JSX.Element;

interface IInputCodigoVerificacion extends ReactInputVerificationCodeProps {
  disabled?: boolean;
  error?: boolean;
  value?: string;
  length?: number;
  id?: string;
}
declare function InputCodigoVerificacion({
  disabled,
  error,
  id,
  ...propsDefault
}: IInputCodigoVerificacion): JSX.Element;

declare const InputPassword: {
  (props: TextFieldProps): JSX.Element;
  propTypes: {
    onChange: PropTypes.Validator<(...args: any[]) => any>;
    value: PropTypes.Validator<any>;
  };
};

declare function Link(props: LinkProps$1): JSX.Element;

interface IItem extends ListItemProps {
  primaryContent?: ReactNode;
  secondaryContent?: ReactNode;
  avatar?: AvatarProps$1;
  secondaryAction?: ReactNode;
  primaryIcon?: ReactNode;
  outlined?: boolean;
}

interface ILists extends Omit<ListProps, 'title'> {
  content: IItem[];
  outlined?: boolean;
  title?: ReactNode | ReactElement;
}
declare function List({ title, content, outlined }: ILists): JSX.Element;

interface ILogoProps {
  anchor: 'none' | 'right' | 'bottom';
}
declare const Logo: ({ anchor, ...defaultProps }: ILogoProps) => JSX.Element;

declare const Drawer: React.FC<DrawerProps>;

interface IStyledAvatarProps {
  small?: boolean;
}

interface AvatarProps extends IStyledAvatarProps, AvatarProps$2 {
  badge?: boolean;
  testid?: string;
}
declare function Avatar({
  badge,
  small,
  testid,
  ...props
}: AvatarProps): JSX.Element;

interface IIconWithTextProps extends BoxProps {
  icon: ReactNode;
  children: string | ReactNode;
  anchor: 'left' | 'right' | 'bottom';
  testid?: string;
}
declare const IconWithText: ({
  icon,
  children,
  anchor,
  testid,
  ...defaultProps
}: IIconWithTextProps) => JSX.Element;

interface IconWithAnimatedTextProps {
  icon: React.ReactNode;
  children: string;
  anchor: 'left' | 'right';
  onClick: () => void;
}
declare function IconWithAnimatedText({
  icon,
  children,
  anchor,
  onClick,
}: IconWithAnimatedTextProps): JSX.Element;

interface IValoraciones {
  anchor: string;
  average: number;
  href?: string;
  children: number;
}
declare function Valoraciones(props: IValoraciones): JSX.Element;

declare function Typography(props: TypographyProps): JSX.Element;

declare function Pagination(props: PaginationProps): JSX.Element;

interface ILightBox {
  open: boolean;
  imagesList: ReactNode[];
  handleClose: () => void;
  gotoNext: () => void;
  gotoPrevious: () => void;
  active: number;
}
declare function LightBox({
  open,
  active,
  imagesList,
  handleClose,
  gotoPrevious,
  gotoNext,
}: ILightBox): JSX.Element;

interface IStyleModal extends DialogProps {
  width?: string;
  height?: string;
  paddingHead?: string;
  paddingContent?: string;
  fullScreen?: boolean;
}
interface IModal extends IStyleModal {
  title: string;
  children: React.ReactNode;
  handleClose: () => void;
  open: boolean;
  size?: never;
  actions?: never;
}

interface IDialog extends DialogProps {
  title: string;
  children: ReactNode;
  size: 'xs' | 'small' | 'medium' | 'large';
  open: boolean;
  actions: ReactElement[];
  handleClose?: never;
  width?: never;
  height?: never;
  paddingHead?: never;
  paddingContent?: never;
  fullScreen?: never;
}

declare enum VARIANTS {
  MODAL = 'modal',
  DIALOG = 'dialog',
}
declare type TModal =
  | ({
      variant: VARIANTS.DIALOG;
    } & IDialog)
  | ({
      variant: VARIANTS.MODAL;
    } & IModal);
declare function Modal({
  variant,
  title,
  children,
  handleClose,
  size,
  actions,
  open,
  width,
  height,
  paddingContent,
  fullScreen,
}: TModal): JSX.Element;

declare function Ratings(props: RatingProps): JSX.Element;

interface CircularProgressProps extends CircularProgressProps$1 {
  shape: 'circular' | 'linear';
}
declare function Progress({
  shape,
  ...props
}: CircularProgressProps): JSX.Element;

declare function Crown({ width, height, color }: IIconsProps$1): JSX.Element;

declare function AirCondition({
  width,
  height,
  color,
}: IIconsProps$1): JSX.Element;

declare function FireDepartment({
  width,
  height,
  color,
}: IIconsProps$1): JSX.Element;

declare function TikTok({ width, height, color }: IIconsProps$1): JSX.Element;

declare const iconsRenders: {
  Crown: typeof Crown;
  AirCondition: typeof AirCondition;
  FireDepartment: typeof FireDepartment;
  TikTok: typeof TikTok;
};
interface IIconsProps$1 {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
declare type IconsNames = keyof typeof iconsRenders;

interface IIconsProps {
  size?: number | 'small' | 'large' | 'default';
  color?: string | 'primary' | 'secondary';
  name: IconsNames;
}
declare function Icon({ size, color, name }: IIconsProps): JSX.Element;
declare namespace Icon {
  var defaultProps: {
    size: number;
    color: string;
  };
}

declare function Grid({ children, ...props }: GridProps): JSX.Element;

declare enum SIZE {
  FULLWIDTH = 'fullWidth',
  INSET = 'inset',
  MIDDLE = 'middle',
}
declare enum ORIENTATION {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}
interface IDividerProps extends DividerProps {
  orientation?: ORIENTATION;
  size?: SIZE;
  children?: string;
  margin?: string;
}
declare function Divider({
  orientation,
  size,
  children,
  margin,
}: IDividerProps): JSX.Element;

interface IBottomNavigationOptions {
  label: string;
  icon: ReactElement;
}
interface IBottomNavigation extends BottomNavigationProps {
  options: IBottomNavigationOptions[];
}
declare function BottomNavigation({
  options,
  ...props
}: IBottomNavigation): JSX.Element;

declare function Microsites({ width, height, color }: ISvgProps): JSX.Element;

declare function Confirmed({ width, height, color }: ISvgProps): JSX.Element;

declare function FlyingKite({ width, height, color }: ISvgProps): JSX.Element;

declare function Globalization({
  width,
  height,
  color,
}: ISvgProps): JSX.Element;

declare function HotelBooking({ width, height, color }: ISvgProps): JSX.Element;

declare function Journey({ width, height, color }: ISvgProps): JSX.Element;

declare function Notebook({ width, height, color }: ISvgProps): JSX.Element;

declare function OnlinePage({ width, height, color }: ISvgProps): JSX.Element;

declare function Photo({ width, height, color }: ISvgProps): JSX.Element;

declare function Relaxation({ width, height, color }: ISvgProps): JSX.Element;

declare function RoadTrip({ width, height, color }: ISvgProps): JSX.Element;

declare function SeeYouSoon({ width, height, color }: ISvgProps): JSX.Element;

declare function SetUpWizard({ width, height, color }: ISvgProps): JSX.Element;

declare function Travelers({ width, height, color }: ISvgProps): JSX.Element;

declare function Traveling({ width, height, color }: ISvgProps): JSX.Element;

declare function Trip({ width, height, color }: ISvgProps): JSX.Element;

declare function NoResults({ width, height, color }: ISvgProps): JSX.Element;

declare function PrintingInvoice({
  width,
  height,
  color,
}: ISvgProps): JSX.Element;

declare function Error500({ width, height, color }: ISvgProps): JSX.Element;

declare const illustrationsRenders: {
  readonly Microsites: typeof Microsites;
  readonly Confirmed: typeof Confirmed;
  readonly FliyingKite: typeof FlyingKite;
  readonly Globalization: typeof Globalization;
  readonly HotelBooking: typeof HotelBooking;
  readonly Journey: typeof Journey;
  readonly Nootebok: typeof Notebook;
  readonly OnlinePage: typeof OnlinePage;
  readonly Photo: typeof Photo;
  readonly Relaxation: typeof Relaxation;
  readonly RoadTrip: typeof RoadTrip;
  readonly SeeYouSoon: typeof SeeYouSoon;
  readonly SetUpWizard: typeof SetUpWizard;
  readonly Travelers: typeof Travelers;
  readonly Traveling: typeof Traveling;
  readonly Trip: typeof Trip;
  readonly NoResults: typeof NoResults;
  readonly PrintingInvoice: typeof PrintingInvoice;
  readonly Error500: typeof Error500;
};
interface ISvgProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
declare type IllustrationsNames = keyof typeof illustrationsRenders;

interface IllustrationSvgProps {
  size?: number | 'small' | 'large' | 'small';
  color?: string | 'primary' | 'secondary';
  name: IllustrationsNames;
}
declare function Illustration({
  size,
  color,
  name,
}: IllustrationSvgProps): JSX.Element;
declare namespace Illustration {
  var defaultProps: {
    size: number;
    color: string;
  };
}

interface IEmptyState {
  illustrationProps: IllustrationSvgProps;
  title: string;
  body: string | ReactNode[];
  variant?: 'start' | 'center' | 'end';
  buttonProps?: ButtonProps$1;
}
declare function EmptyState({
  illustrationProps,
  title,
  body,
  buttonProps,
  variant,
}: IEmptyState): JSX.Element;

interface IAccordionProps {
  title: string;
  subtitle: string;
  body: string | React.ReactNode;
}
interface IAccordion {
  accordionProps: IAccordionProps[];
}
declare function Accordion({ accordionProps }: IAccordion): JSX.Element;

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  blockedDays?: string[];
  onChange?: (e: DateRange<Dayjs>) => void;
  handleClose: (value: boolean) => void;
}
declare function Calendar({
  actions,
  startDate,
  endDate,
  blockedDays,
  onChange,
  handleClose,
}: ICalendar): JSX.Element;

interface ISelectPeople {
  typologyMaxCapacity: number;
  aceptaMascotas: boolean;
  capacity?: {
    adults: number | null;
    children: number | null;
    babies: number | null;
  };
  persons: {
    adults: number;
    children: number;
    babies: number;
    total: number;
    mascotas: boolean;
  };
  changeProps: (key: string, value: unknown) => void;
  handleClose: (value: boolean) => void;
}

declare enum PeopleOptions {
  ADULTS = 'adults',
  CHILDREN = 'children',
  BABIES = 'babies',
  MASCOTAS = 'mascotas',
  TOTAL = 'total',
}
declare function SelectPeople({
  typologyMaxCapacity,
  persons: { adults, children, babies, mascotas, total },
  aceptaMascotas,
  changeProps,
  handleClose,
}: ISelectPeople): JSX.Element;

interface IStepper extends StepperProps {
  activeStep: number;
  errorProps?: [number, string];
  steps: string[];
}
declare function Stepper({
  activeStep,
  errorProps,
  steps,
  ...props
}: IStepper): JSX.Element;

declare function Slider(props: SliderProps): JSX.Element;

declare function Switch(props: SwitchProps): JSX.Element;

declare function ButtonGroup({
  children,
  ...props
}: ButtonGroupProps): JSX.Element;

declare function MediaPlaceholderImage(): JSX.Element;

interface IThermometerProps {
  number: number;
}
declare function Thermometer({ number }: IThermometerProps): JSX.Element;

declare enum BadgeTypes {
  gold = 'gold',
  featured = 'featured',
  premium = 'premium',
  municipalAuthorization = 'municipalAuthorization',
  onlineBooking = 'onlineBooking',
  classic = 'classic',
  basic = 'basic',
}
interface IBadgeAnuncio {
  badge: BadgeTypes;
  text: ReactNode;
  background?: boolean;
  size?: 'small';
}
declare function BadgeAnuncio({
  badge,
  text,
  background,
  size,
}: IBadgeAnuncio): JSX.Element;

interface ICardList {
  image: ReactNode;
  title: string;
  subtitle: string;
  isGold?: boolean;
  isFeatured?: boolean;
  isPremium?: boolean;
  valoration?: number;
  priceWithDiscount?: number;
  price?: number;
  isFlexibleCancellation?: boolean;
  isFreeCancellation?: boolean;
  isNew?: boolean;
  quantityTypologies: number;
  capacity: number;
  guestsPerNight: number;
  openUrl: () => void;
  isFavorite?: boolean;
  setFavorite?: () => void;
  isSiro?: boolean;
  propertyType?: string;
}
declare function CardList({
  image,
  title,
  subtitle,
  isGold,
  isFeatured,
  isPremium,
  valoration,
  priceWithDiscount,
  price,
  isFlexibleCancellation,
  isFreeCancellation,
  quantityTypologies,
  capacity,
  guestsPerNight,
  isNew,
  openUrl,
  isFavorite,
  setFavorite,
  isSiro,
  propertyType,
}: ICardList): JSX.Element;

export {
  Accordion,
  Alert,
  Avatar,
  BadgeTypes as BADGE_TYPES,
  BadgeAnuncio,
  BottomNavigation,
  Breadcrumbs as Breadcrums,
  Buttons as Button,
  ButtonGroup,
  Calendar,
  Card,
  CardList,
  Chip,
  Divider,
  Drawer,
  EmptyState,
  Grid,
  Icon,
  IconLabelButtons as IconButton,
  IconWithAnimatedText,
  IconWithText,
  Illustration,
  Input,
  InputCodigoVerificacion,
  InputPassword,
  LightBox,
  Link,
  List,
  Logo,
  MediaPlaceholderImage,
  Modal,
  ORIENTATION as ORIENTARION_DIVIDER,
  Pagination,
  PeopleOptions,
  Progress,
  Ratings,
  SIZE as SIZE_DIVIDER,
  Select,
  SelectPeople,
  Slider,
  Stepper,
  Switch,
  Thermometer,
  Typography,
  VARIANTS as VARIANTS_MODAL,
  Valoraciones,
};
