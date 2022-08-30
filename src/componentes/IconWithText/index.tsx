import React, { ReactNode } from 'react';
import Link from '../Link';
import { Box, styled } from '@mui/material';
import styles from './style';
import type { LinkProps } from '@mui/material';
export interface IIconWithTextProps {
  icon: ReactNode;
  children: string | ReactNode;
  anchor: 'left' | 'right' | 'bottom';
  linkAttributes?: LinkProps;
  testid?: string;
}

interface IStyledIconWithText {
  anchor: IIconWithTextProps['anchor'];
}

const StyledBox = styled(Box)(({ anchor }: IStyledIconWithText) => {
  let anchorDirection;
  switch (anchor) {
    case 'right':
      anchorDirection = styles.right;
      break;
    case 'bottom':
      anchorDirection = styles.bottom;
      break;
    default:
      anchorDirection = styles.left;
  }
  return anchorDirection;
});

const IconWithText = ({
  icon,
  children,
  anchor,
  linkAttributes,
  testid,
  ...defaultProps
}: IIconWithTextProps) => {
  return (
    <StyledBox anchor={anchor} {...defaultProps} data-testid={testid}>
      {icon}
      <Link {...linkAttributes}>{children}</Link>
    </StyledBox>
  );
};

export default IconWithText;
