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
  itempadding?: string;
}
const StyledListItem = styled(ListItemMui)<IItem>`
  ${({ itempadding }) =>
    itempadding &&
    `& {
    padding: ${itempadding};
  }`}
`;

export default function ListItem({
  children,
  iconAvatar,
  secondaryIcon,
  itempadding,
}: IItem) {
  return (
    <StyledListItem itempadding={itempadding}>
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
