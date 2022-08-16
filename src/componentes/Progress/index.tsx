import React from 'react';
import { LinearProgress, CircularProgress } from '@mui/material';
import type {
  LinearProgressProps as LinearProgressPropsMUI,
  CircularProgressProps as CircularProgressPropsMUI,
} from '@mui/material';

export interface LinearProgressProps extends LinearProgressPropsMUI {
  shape: 'circular' | 'linear';
}

export interface CircularProgressProps extends CircularProgressPropsMUI {
  shape: 'circular' | 'linear';
}

export default function Progress(props: CircularProgressProps) {
  return props.shape === 'linear' ? (
    <LinearProgress {...props} />
  ) : (
    <CircularProgress {...props} />
  );
}
