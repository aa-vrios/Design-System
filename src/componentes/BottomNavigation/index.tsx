import React, { ReactElement } from 'react';
import {
  BottomNavigation as MaterialBottomNavigation,
  BottomNavigationAction,
  BottomNavigationProps,
} from '@mui/material';

interface IBottonNavigationOptions {
  label: string;
  icon: ReactElement;
}

interface IBottonNavigation extends BottomNavigationProps {
  options: IBottonNavigationOptions[];
}

export default function BottonNavigation({
  options,
  ...props
}: IBottonNavigation) {
  return (
    <MaterialBottomNavigation {...props}>
      {options.map(({ label, icon }) => (
        <BottomNavigationAction key={label} label={label} icon={icon} />
      ))}
    </MaterialBottomNavigation>
  );
}
