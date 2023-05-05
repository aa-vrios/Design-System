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
  lastItem?: boolean;
}

const StyledListItemText = styled(ListItemText)`
  & * {
    font-family: ${themeAA.typography.fontFamily};
  }
`;

const StyledPrimaryIcon = styled(Grid)`
  display: flex;
  padding-inline-end: 1rem;
  color: ${themeAA.palette.primary.main};
`;

const ListItemMuiOutlined = styled(ListItemMui)(
  ({ theme }) => `
  padding-block: 1.5rem;
  padding-inline: 1rem;
  box-shadow: inset 0px -1px 0px rgba(0, 0, 0, 0.12);
  padding-right: 1.5rem;
  ${theme.breakpoints.up('sm')}{
    padding-right: 2rem;
    &:hover{
      cursor: pointer;
      background-color: rgba(0, 172, 193, 0.05);
    }
  }
`,
);

export default function ListItem({
  primaryContent,
  secondaryContent,
  avatar,
  primaryIcon,
  secondaryAction,
  outlined,
  lastItem,
}: IItem) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <>
      {outlined ? (
        <ListItemMuiOutlined sx={lastItem ? { boxShadow: 'none' } : null}>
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
            <ListItemSecondaryAction sx={isMobile ? { right: '8px' } : null}>
              {secondaryAction}
            </ListItemSecondaryAction>
          )}
        </ListItemMuiOutlined>
      ) : (
        <ListItemMui>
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
            <ListItemSecondaryAction>{secondaryAction}</ListItemSecondaryAction>
          )}
        </ListItemMui>
      )}
    </>
  );
}
