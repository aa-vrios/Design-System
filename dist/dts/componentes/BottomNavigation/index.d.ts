import { ReactElement } from 'react';
import { BottomNavigationProps } from '@mui/material/BottomNavigation';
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
}: IBottomNavigation): JSX.Element;
export {};
