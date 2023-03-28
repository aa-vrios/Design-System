import React, { ReactNode } from 'react';
import {
  AvatarProps,
  ListItemText,
  styled,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ListItemMui, { ListItemProps } from '@mui/material/ListItem';
import Avatar from '../../Avatar';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemSecondaryAction from '@mui/material/ListItemSecondaryAction';
import themeAA from '../../../styles/theme';
import Grid from '../../Grid';

export interface IItem extends ListItemProps {
  primaryContent?: ReactNode;
  secondaryContent?: ReactNode;
  avatar?: AvatarProps;
  secondaryAction?: ReactNode;
  primaryIcon?: ReactNode;
  outlined?: boolean;
}

const StyledListItemText = styled(ListItemText)`
  & * {
    font-family: ${themeAA.typography.fontFamily};
  }
`;

const StyledPrimaryIcon = styled(Grid)`
  display: flex;
  padding-inline-end: 16px;
  color: ${themeAA.palette.primary.main};
`;

const rightMobile = { right: '8px' };
const isOutlined = {
  paddingBlock: '24px',
  paddingInline: '16px',
  boxShadow: 'inset 0px -1px 0px rgba(0, 0, 0, 0.12)',
};
const notOutlined = {
  padding: '0px',
};

export default function ListItem({
  primaryContent,
  secondaryContent,
  avatar,
  primaryIcon,
  secondaryAction,
  outlined,
}: IItem) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <ListItemMui sx={outlined ? isOutlined : notOutlined}>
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
      {secondaryAction && (
        <ListItemSecondaryAction sx={outlined && isMobile ? rightMobile : null}>
          {secondaryAction}
        </ListItemSecondaryAction>
      )}
    </ListItemMui>
  );
}
