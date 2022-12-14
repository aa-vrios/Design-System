import React, { ReactNode } from 'react';
import { styled } from '@mui/material';
import ListItemMui, { ListItemProps } from '@mui/material/ListItem';
import Avatar, { AvatarProps } from '@mui/material/Avatar';
import IconButton, { IconButtonProps } from '@mui/material/IconButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemSecondaryAction from '@mui/material/ListItemSecondaryAction';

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
