import React from 'react';
import { Switch as SwitchMUI } from '@mui/material';
import type { SwitchProps } from '@mui/material';

export default function Switch(props: SwitchProps) {
  const propsDefault: SwitchProps = {
    color: 'primary',
    ...props,
  };
  return <SwitchMUI {...propsDefault} />;
}
