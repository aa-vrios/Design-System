import React from 'react';
import { LinearProgress, CircularProgress } from '@mui/material';
import type {
  LinearProgressProps as LinearProgressPropsMUI,
  CircularProgressProps as CircularProgressPropsMUI,
} from '@mui/material';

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
