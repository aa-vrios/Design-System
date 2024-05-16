import { BoxProps } from '@mui/material';
import React, { ReactNode } from 'react';
declare type LayoutProps = Record<
  'headerProps' | 'bodyProps' | 'footerProps',
  BoxProps
>;
declare type Components = Record<
  'firstComponent' | 'secondComponent',
  ReactNode
>;
interface ICardItem extends Components, BoxProps {
  thirdComponent?: ReactNode;
  layout?: LayoutProps;
  direction?: 'row' | 'column';
}
declare function CardItem({
  firstComponent,
  secondComponent,
  thirdComponent,
  direction,
  layout,
  ...contanainerProps
}: ICardItem): JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CardItem>;
export default _default;
