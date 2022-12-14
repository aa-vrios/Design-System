import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress, {
  CircularProgressProps as CircularProgressPropsMUI,
} from '@mui/material/CircularProgress';

export interface CircularProgressProps extends CircularProgressPropsMUI {
  shape: 'circular' | 'linear';
}

export default function Progress({
  shape = 'linear',
  ...props
}: CircularProgressProps) {
  return shape === 'linear' ? (
    <LinearProgress {...props} />
  ) : (
    <CircularProgress {...props} />
  );
}
