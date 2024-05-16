/// <reference types="react" />
import { CircularProgressProps as CircularProgressPropsMUI } from '@mui/material/CircularProgress';
export interface CircularProgressProps extends CircularProgressPropsMUI {
  shape: 'circular' | 'linear';
}
export default function Progress({
  shape,
  ...props
}: CircularProgressProps): JSX.Element;
