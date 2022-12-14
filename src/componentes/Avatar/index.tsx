import React from 'react';
import { AvatarProps as MUIAvatarProps } from '@mui/material/Avatar';
import { StyledBadge, StyledAvatar, IStyledAvatarProps } from './style';

export interface AvatarProps extends IStyledAvatarProps, MUIAvatarProps {
  badge?: boolean;
  testid?: string;
}

function Avatar({ badge, small, testid, ...props }: AvatarProps) {
  const defaultProps = {
    small,
    'data-testid': testid,
    ...props,
  };

  return badge ? (
    <StyledBadge
      overlap="circular"
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      variant="dot"
    >
      <StyledAvatar {...defaultProps} />
    </StyledBadge>
  ) : (
    <StyledAvatar {...defaultProps} />
  );
}

export default Avatar;
