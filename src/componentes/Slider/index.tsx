import React from 'react';
import { Slider as SliderMUI } from '@mui/material';
import type { SliderProps } from '@mui/material';

export default function Slider(props: SliderProps) {
  const propsDefault: SliderProps = {
    color: 'primary',
    ...props,
  };
  return <SliderMUI {...propsDefault} />;
}

/* The slider can be used to set the start and end of a range by supplying 
an array of values to the value prop. */
