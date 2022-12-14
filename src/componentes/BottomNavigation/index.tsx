import React, { ReactElement } from 'react';
import MaterialBottomNavigation, {
  BottomNavigationProps,
} from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';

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
      {options.map(({ label, icon }, key) => (
        <BottomNavigationAction key={key} label={label} icon={icon} />
      ))}
    </MaterialBottomNavigation>
  );
}
