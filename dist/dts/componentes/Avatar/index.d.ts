/// <reference types="react" />
import { AvatarProps as MUIAvatarProps } from '@mui/material/Avatar';
import { IStyledAvatarProps } from './style';
export interface AvatarProps extends IStyledAvatarProps, MUIAvatarProps {
  badge?: boolean;
  testid?: string;
}
declare function Avatar({
  badge,
  small,
  testid,
  ...props
}: AvatarProps): JSX.Element;
export default Avatar;
