import { ReactNode, ReactElement } from 'react';
import { DialogProps as DialogMUIProps } from '@mui/material/Dialog';
export interface IDialog extends DialogMUIProps {
  title: string;
  children: ReactNode;
  size: 'xs' | 'small' | 'medium' | 'large';
  open: boolean;
  actions: ReactElement[];
  handleClose?: never;
  width?: never;
  height?: never;
  paddingHead?: never;
  paddingContent?: never;
  fullScreen?: never;
}
export default function DialogVariant({
  title,
  children,
  size,
  actions,
  open,
}: IDialog): JSX.Element;
