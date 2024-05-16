import { ReactNode } from 'react';
export declare enum BadgeTypes {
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
export default function BadgeAnuncio({
  badge,
  text,
  background,
  size,
}: IBadgeAnuncio): JSX.Element;
export {};
