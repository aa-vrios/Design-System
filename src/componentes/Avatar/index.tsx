import React from 'react';
import {
  Avatar as MUIAvatar,
  AvatarProps as MUIAvatarProps,
} from '@mui/material';
import { StyledBadge, styles } from './style';

export interface AvatarProps extends MUIAvatarProps {
  badge?: boolean | number;
  small?: boolean | number;
  testid?: string;
}

const Avatar: React.FC<AvatarProps> = (props) => {
  const { badge, small, testid } = props;

  const defaultProps = {
    css: small ? styles.small : null,
    'data-testid': testid,
    ...props,
  };

  return (
    <>
      {badge ? (
        <StyledBadge
          overlap="circular"
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          variant="dot"
        >
          <MUIAvatar {...defaultProps} />
        </StyledBadge>
      ) : (
        <MUIAvatar {...defaultProps} />
      )}
    </>
  );
};

export default Avatar;
