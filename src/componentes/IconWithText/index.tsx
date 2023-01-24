import React, { ReactNode } from 'react';
import { styled } from '@mui/material';
import Box, { BoxProps } from '@mui/material/Box';

export interface IIconWithTextProps extends BoxProps {
  icon: ReactNode;
  children: string | ReactNode;
  anchor: 'left' | 'right' | 'bottom';
  testid?: string;
}

interface IStyledIconWithText {
  anchor: IIconWithTextProps['anchor'];
}

const StyledBox = styled(Box)<IStyledIconWithText>(
  ({ anchor }) => `
  & { 
    display: flex;
    gap: 0.25rem;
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
