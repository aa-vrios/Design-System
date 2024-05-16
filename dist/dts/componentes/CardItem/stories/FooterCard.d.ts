/// <reference types="react" />
export interface IFooterCard {
  priceWithDiscount?: number;
  price?: number;
  isSiro?: boolean;
  isFlexibleCancellation?: boolean;
  isFreeCancellation?: boolean;
  quantityTypologies: number;
  guestsPerNight: number;
}
export declare const formatPriceToArs: (price: number) => string;
declare const CardFooter: ({
  quantityTypologies,
  priceWithDiscount,
  price,
  guestsPerNight,
  isFlexibleCancellation,
  isFreeCancellation,
  isSiro,
}: IFooterCard) => JSX.Element;
export default CardFooter;
