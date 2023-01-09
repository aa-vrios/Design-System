import React from 'react';
import { AvatarProps, ListItemText, styled } from '@mui/material';
import ListItemMui, { ListItemProps } from '@mui/material/ListItem';
import Avatar from '../../Avatar';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemSecondaryAction from '@mui/material/ListItemSecondaryAction';
import themeAA from '../../../styles/theme';
import Grid from '../../Grid';
import { IOutlined } from '..';

export interface IItem extends ListItemProps {
  primaryContent?: React.ReactNode;
  secondaryContent?: React.ReactNode;
  avatar?: AvatarProps;
  secondaryIcon?: React.ReactNode;
  primaryIcon?: React.ReactNode;
  outlined?: boolean;
}

const StyledListItem = styled(ListItemMui)<IOutlined>(
  ({ outlined }) => `
  padding: 0px 16px 8px 16px;
  ${
    outlined
      ? `padding-block: 24px;
  padding-inline: 16px;
  box-shadow: inset 0px -1px 0px rgba(0, 0, 0, 0.12);
  ${themeAA.breakpoints.up('sm')} {
    padding-block: 28px;
    padding-inline: 16px;
  }`
      : null
  }
`,
);

const StyledListItemText = styled(ListItemText)`
  & * {
    font-family: ${themeAA.typography.fontFamily};
  }
`;

const StyledPrimaryIcon = styled(Grid)`
  color: ${themeAA.palette.primary.main};
  padding-inline-end: 16px;
`;

export default function ListItem({
  primaryContent,
  secondaryContent,
  avatar,
  primaryIcon,
  secondaryIcon,
  outlined,
}: IItem) {
  return (
    <StyledListItem outlined={outlined ? 1 : 0}>
      {avatar && (
        <ListItemAvatar>
          <Avatar {...avatar} />
        </ListItemAvatar>
      )}
      {primaryIcon && !avatar ? (
        <StyledPrimaryIcon>{primaryIcon}</StyledPrimaryIcon>
      ) : null}
      <StyledListItemText
        primary={primaryContent}
        secondary={secondaryContent}
      />
      {secondaryIcon && (
        <ListItemSecondaryAction>{secondaryIcon}</ListItemSecondaryAction>
      )}
    </StyledListItem>
  );
}
