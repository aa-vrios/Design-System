import React from 'react';
export interface IconWithAnimatedTextProps {
  icon: React.ReactNode;
  children: string;
  anchor: 'left' | 'right';
  onClick: () => void;
}
declare function IconWithAnimatedText({
  icon,
  children,
  anchor,
  onClick,
}: IconWithAnimatedTextProps): JSX.Element;
export default IconWithAnimatedText;
