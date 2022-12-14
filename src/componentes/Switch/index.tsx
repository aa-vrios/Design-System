import React from 'react';
import SwitchMUI, { SwitchProps } from '@mui/material/Switch';

export default function Switch(props: SwitchProps) {
  const propsDefault: SwitchProps = {
    color: 'primary',
    ...props,
  };
  return <SwitchMUI {...propsDefault} />;
}
