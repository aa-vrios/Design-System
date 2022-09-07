import React, { ReactNode } from 'react';
import {
  List as ListMui,
  ListItemTextProps,
  AvatarProps,
  IconButtonProps,
  ListItemAvatar,
  Avatar,
  ListItemText,
  IconButton,
  ListItemSecondaryAction,
} from '@mui/material';
import ListItem from './ListItem';

interface ILists {
  content?: ReactNode[];
  title?: ReactNode;
  listItemText?: ListItemTextProps;
  iconAvatar?: AvatarProps;
  secondaryIcon?: IconButtonProps;
}

export default function List({
  title,
  content,
  listItemText,
  iconAvatar,
  secondaryIcon,
}: ILists) {
  return (
    <ListMui>
      {title && <ListItem>{title}</ListItem>}
      {content ? (
        content.length > 0 &&
        content.map((itemList) => <ListItem>{itemList}</ListItem>)
      ) : (
        <ListItem>
          {iconAvatar && (
            <ListItemAvatar>
              <Avatar {...iconAvatar} />
            </ListItemAvatar>
          )}
          <ListItemText {...listItemText} />
          {secondaryIcon && (
            <ListItemSecondaryAction>
              <IconButton {...secondaryIcon}></IconButton>
            </ListItemSecondaryAction>
          )}
        </ListItem>
      )}
    </ListMui>
  );
}
