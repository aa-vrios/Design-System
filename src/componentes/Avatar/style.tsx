import { styled } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';

export const StyledBadge: any = styled(Badge)(() => ({
  '& .MuiBadge-badge': {
    position: 'absolute',
    bottom: '0.31rem',
    right: '0.31rem',
    backgroundColor: 'hsla(123, 46%, 34%, 1)',
    boxShadow: `0 0 0 .13rem white`,
  },
}));

export interface IStyledAvatarProps {
  small?: boolean;
}
export const StyledAvatar: any = styled(Avatar)<IStyledAvatarProps>(
  ({ small }) =>
    small
      ? {
          width: '2rem',
          height: '2rem',
        }
      : {},
);
