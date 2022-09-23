import React, { ReactNode } from 'react';
import { Box, styled } from '@mui/material';

export interface IIconWithTextProps {
  icon: ReactNode;
  children: string | ReactNode;
  anchor: 'left' | 'right' | 'bottom';
  testid?: string;
}

interface IStyledIconWithText {
  anchor: IIconWithTextProps['anchor'];
}

/* const StyledBox = styled(Box)(({ anchor }: IStyledIconWithText) => {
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
}); */
const StyledBox = styled(Box)<IStyledIconWithText>(
  ({ anchor }) => `
  & { 
    display: inline-flex;
    gap: 0.3rem;
    align-items: center;
    ${
      anchor === 'left'
        ? `
    flex-direction: row;
    justify-content: flex-start;
    `
        : anchor === 'bottom'
        ? `
    flex-direction: column;
    justify-content: flex-end;
    `
        : anchor === 'right'
        ? `
    flex-direction: row-reverse;
    justify-content: flex-start;
    `
        : ''
    }
  }
`,
);

const IconWithText = ({
  icon,
  children,
  anchor,
  testid,
  ...defaultProps
}: IIconWithTextProps) => {
  return (
    <StyledBox anchor={anchor} {...defaultProps} data-testid={testid}>
      {icon}
      {children}
    </StyledBox>
  );
};

export default IconWithText;
/*  */
