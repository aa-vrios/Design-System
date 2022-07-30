/* eslint-disable @typescript-eslint/no-var-requires */
import React from 'react';
import { Container } from '@mui/material';
const logoNone: string = require('../../images/logo-none.svg').default;
const logoRight: string = require('../../images/logo-right.svg').default;
const logoBottom: string = require('../../images/logo-bottom.svg').default;

export interface ILogoProps {
  anchor: 'none' | 'right' | 'bottom';
}

const Logo = ({ anchor, ...defaultProps }: ILogoProps) => {
  const renderParameter = (anchor: ILogoProps['anchor']) => {
    switch (anchor) {
      case 'right':
        return logoRight;
      case 'bottom':
        return logoBottom;
      default:
        return logoNone;
    }
  };

  return (
    <Container component="div">
      <img
        {...defaultProps}
        src={renderParameter(anchor)}
        alt={`logo-aa-${anchor}`}
      />
    </Container>
  );
};

export default Logo;
