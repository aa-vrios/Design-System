import React, { ReactNode } from 'react';
import {
  ListItem as ListItemMui,
  ListItemProps,
  AvatarProps,
  IconButtonProps,
  ListItemAvatar,
  Avatar,
  ListItemText,
  IconButton,
  ListItemSecondaryAction,
} from '@mui/material';

export interface IItem extends ListItemProps {
  children?: ReactNode;
  iconAvatar?: AvatarProps;
  secondaryIcon?: IconButtonProps;
}

export default function ListItem({
  children,
  iconAvatar,
  secondaryIcon,
}: IItem) {
  return (
    <ListItemMui>
      {iconAvatar && (
        <ListItemAvatar>
          <Avatar {...iconAvatar} />
        </ListItemAvatar>
      )}
      <ListItemText>{children} </ListItemText>
      {secondaryIcon && (
        <ListItemSecondaryAction>
          <IconButton {...secondaryIcon}></IconButton>
        </ListItemSecondaryAction>
      )}
    </ListItemMui>
  );
}
