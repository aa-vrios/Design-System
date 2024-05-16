import { ReactNode } from 'react';
import { AvatarProps } from '@mui/material';
import { ListItemProps } from '@mui/material/ListItem';
export interface IItem extends ListItemProps {
  primaryContent?: ReactNode;
  secondaryContent?: ReactNode;
  avatar?: AvatarProps;
  secondaryAction?: ReactNode;
  primaryIcon?: ReactNode;
  outlined?: boolean;
  lastItem?: boolean;
}
export default function ListItem({
  primaryContent,
  secondaryContent,
  avatar,
  primaryIcon,
  secondaryAction,
  outlined,
  lastItem,
}: IItem): JSX.Element;
