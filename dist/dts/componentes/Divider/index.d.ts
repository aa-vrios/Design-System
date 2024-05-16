/// <reference types="react" />
import { DividerProps } from '@mui/material/Divider';
export declare enum SIZE {
  FULLWIDTH = 'fullWidth',
  INSET = 'inset',
  MIDDLE = 'middle',
}
export declare enum ORIENTATION {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}
interface IDividerProps extends DividerProps {
  orientation?: ORIENTATION;
  size?: SIZE;
  children?: string;
  margin?: string;
}
export default function Divider({
  orientation,
  size,
  children,
  margin,
}: IDividerProps): JSX.Element;
export {};
