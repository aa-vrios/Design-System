import React, { ReactNode } from 'react';
import { ListItem as ListItemMui, ListItemProps } from '@mui/material';

export interface IItem extends ListItemProps {
  children?: ReactNode;
}
export default function ListItem({ children }: IItem) {
  return <ListItemMui>{children}</ListItemMui>;
}
