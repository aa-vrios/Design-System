import React from 'react';
import { IconsNames, iconsRenders } from './constants';

interface IIconsProps {
  size?: number | 'small' | 'large' | 'default';
  color?: string | 'primary' | 'secondary';
  name: IconsNames;
}

const defaultProps = {
  size: 24,
  color: 'black',
};

export default function Icon({ size, color, name }: IIconsProps) {
  const renderSize = (size: IIconsProps['size']) => {
    switch (size) {
      case 'large':
        return (size = 35);
      case 'small':
        return (size = 20);
      case 'default':
        return (size = 24);
      default:
        return size;
    }
  };
  const renderColor = (color: IIconsProps['color']) => {
    switch (color) {
      case 'primary':
        return (color = '#00ACC1');
      case 'secondary':
        return (color = '#FBC02D');
      default:
        return color;
    }
  };
  const IconsRender = iconsRenders[name];
  return (
    <IconsRender
      width={renderSize(size)}
      height={renderSize(size)}
      color={renderColor(color)}
    />
  );
}

Icon.defaultProps = defaultProps;
