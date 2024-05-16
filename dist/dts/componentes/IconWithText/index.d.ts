import { ReactNode } from 'react';
import { BoxProps } from '@mui/material/Box';
export interface IIconWithTextProps extends BoxProps {
  icon: ReactNode;
  children: string | ReactNode;
  anchor: 'left' | 'right' | 'bottom';
  testid?: string;
}
declare const IconWithText: ({
  icon,
  children,
  anchor,
  testid,
  ...defaultProps
}: IIconWithTextProps) => JSX.Element;
export default IconWithText;
