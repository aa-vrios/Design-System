import React from 'react';
import { IllustrationsNames, illustrationsRenders } from './constants';

export interface IllustrationSvgProps {
  size?: number | 'small' | 'large' | 'small';
  color?: string | 'primary' | 'secondary';
  name: IllustrationsNames;
}

const defaultProps = {
  size: 360,
  color: '#00ACC1',
};

export default function Illustration({
  size,
  color,
  name,
}: IllustrationSvgProps) {
  const renderSize = (size: IllustrationSvgProps['size']) => {
    switch (size) {
      case 'large':
        return (size = 500);
      case 'small':
        return (size = 260);
      default:
        return size;
    }
  };
  const renderColor = (color: IllustrationSvgProps['color']) => {
    switch (color) {
      case 'primary':
        return (color = '#00ACC1');
      case 'secondary':
        return (color = '#FBC02D');
      default:
        return color;
    }
  };
  const IllustrationsRenders = illustrationsRenders[name];
  return (
    <IllustrationsRenders
      width={renderSize(size)}
      height={renderSize(size)}
      color={renderColor(color)}
    />
  );
}

Illustration.defaultProps = defaultProps;
