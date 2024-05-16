import { ReactNode } from 'react';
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
export default function CardList({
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
export {};
