import React from 'react';
import Container from '@mui/material/Container';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
import logoNone from '../../images/logo-none.svg';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
import logoRight from '../../images/logo-right.svg';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
import logoBottom from '../../images/logo-bottom.svg';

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
