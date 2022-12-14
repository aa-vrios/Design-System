import React from 'react';
import SliderMUI, { SliderProps } from '@mui/material/Slider';

export default function Slider(props: SliderProps) {
  const propsDefault: SliderProps = {
    color: 'primary',
    ...props,
  };
  return <SliderMUI {...propsDefault} />;
}

/* The slider can be used to set the start and end of a range by supplying 
an array of values to the value prop. */
