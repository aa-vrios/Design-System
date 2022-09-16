import React, { ReactNode } from 'react';
import {
  ListItem as ListItemMui,
  ListItemProps,
  AvatarProps,
  IconButtonProps,
  ListItemAvatar,
  Avatar,
  IconButton,
  ListItemSecondaryAction,
  styled,
} from '@mui/material';

export interface IItem extends ListItemProps {
  children?: ReactNode;
  iconAvatar?: AvatarProps;
  secondaryIcon?: IconButtonProps;
}
const StyledListItem = styled(ListItemMui)`
  padding: 0px 16px 8px 16px;
`;
export default function ListItem({
  children,
  iconAvatar,
  secondaryIcon,
}: IItem) {
  return (
    <StyledListItem>
      {iconAvatar && (
        <ListItemAvatar>
          <Avatar {...iconAvatar} />
        </ListItemAvatar>
      )}
      {children}
      {secondaryIcon && (
        <ListItemSecondaryAction>
          <IconButton {...secondaryIcon}></IconButton>
        </ListItemSecondaryAction>
      )}
    </StyledListItem>
  );
}
