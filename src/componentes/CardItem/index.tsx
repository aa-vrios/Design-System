import { BoxProps, styled, Box } from '@mui/material';
import React, { ReactNode, memo } from 'react';
import Divider, { ORIENTATION } from '../Divider';

type LayoutProps =
  | Record<'headerProps' | 'bodyProps' | 'footerProps', BoxProps>
  | undefined;

type Components = Record<'firstComponent' | 'secondComponent', ReactNode>;
interface ICardItem extends Components, BoxProps {
  thirdComponent?: ReactNode;
  layout?: LayoutProps;
  direction?: 'row' | 'column';
}

const StyledContainerCard = styled(Box)`
  display: flex;
  border: 1px solid rgba(0, 0, 0, 0.23);
  border-radius: 8px;
  overflow: hidden;
`;

const convertLayout = (align?: string) => {
  const { HORIZONTAL, VERTICAL } = ORIENTATION;
  if (!align || align === 'column') return HORIZONTAL;
  if (align === 'row') return VERTICAL;
};

function CardItem({
  firstComponent,
  secondComponent,
  thirdComponent,
  direction,
  layout,
  ...contanainerProps
}: ICardItem) {
  return (
    <StyledContainerCard
      flexDirection={direction ? direction : 'column'}
      {...contanainerProps}
    >
      <Box display="flex" {...layout?.headerProps}>
        {firstComponent}
      </Box>
      <Divider orientation={convertLayout(direction)} />
      <Box display="flex" {...layout?.bodyProps}>
        {secondComponent}
      </Box>
      {!!thirdComponent && (
        <>
          <Divider orientation={convertLayout(direction)} />
          <Box display="flex" {...layout?.footerProps}>
            {thirdComponent}
          </Box>
        </>
      )}
    </StyledContainerCard>
  );
}

export default memo(CardItem);
