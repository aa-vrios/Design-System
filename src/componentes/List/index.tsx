import React from 'react';
import {
  List,
  ListItem as ListItemMui,
  ListItemText,
  Avatar,
  ListItemAvatar,
  IconButton,
  ListItemSecondaryAction,
  AvatarProps,
  IconButtonProps,
  ListItemTextProps,
} from '@mui/material';
interface IItems {
  listItemText?: ListItemTextProps;
  iconAvatar?: AvatarProps;
  secondaryIcon?: IconButtonProps;
}
interface ILists {
  content?: [IItems];
  title?: IItems;
}
const ListItem = (prop: IItems) => {
  const { iconAvatar, listItemText, secondaryIcon } = prop;
  return (
    <ListItemMui>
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
    </ListItemMui>
  );
};
export default function Lists(prop: ILists) {
  const { content, title } = prop;

  return (
    <List>
      {title && <ListItem {...title} />}
      {content && content.length > 0
        ? content.map((itemList) => {
            return <ListItem {...itemList} />;
          })
        : null}
    </List>
  );
}
