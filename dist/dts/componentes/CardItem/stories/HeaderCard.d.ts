/// <reference types="react" />
declare type PropsTypes = 'isFeatured' | 'isGold' | 'isPremium' | 'isFavorite';
declare type Props = Record<PropsTypes, boolean>;
export interface IHeaderCard extends Props {
  imageUrl: string;
}
declare function HeaderCard({
  imageUrl,
  isFeatured,
  isGold,
  isPremium,
  isFavorite,
}: IHeaderCard): JSX.Element;
export default HeaderCard;
