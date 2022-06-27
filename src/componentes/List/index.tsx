import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Avatar,
  ListItemAvatar,
  IconButton,
  ListItemSecondaryAction,
  AvatarProps,
  IconButtonProps,
  ListItemTextProps,
} from '@mui/material';

interface ILists {
  iconAvatar?: AvatarProps;
  listItemText?: ListItemTextProps;
  secondaryIcon?: IconButtonProps;
}

export default function Lists(prop: ILists) {
  return (
    <List>
      <ListItem>
        {prop.iconAvatar && (
          <ListItemAvatar>
            <Avatar {...prop.iconAvatar} />
          </ListItemAvatar>
        )}
        <ListItemText {...prop.listItemText} />
        {prop.secondaryIcon && (
          <ListItemSecondaryAction>
            <IconButton {...prop.secondaryIcon}></IconButton>
          </ListItemSecondaryAction>
        )}
      </ListItem>
    </List>
  );
}
