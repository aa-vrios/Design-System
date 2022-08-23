import React, { ReactElement } from 'react';
import {
  BottomNavigation as MaterialBottomNavigation,
  BottomNavigationAction,
  BottomNavigationProps,
} from '@mui/material';

interface IBottomNavigationOptions {
  label: string;
  icon: ReactElement;
}

interface IBottomNavigation extends BottomNavigationProps {
  options: IBottomNavigationOptions[];
}

export default function BottomNavigation({
  options,
  ...props
}: IBottomNavigation) {
  return (
    <MaterialBottomNavigation {...props}>
      {options.map(({ label, icon }) => (
        <BottomNavigationAction key={label} label={label} icon={icon} />
      ))}
    </MaterialBottomNavigation>
  );
}
