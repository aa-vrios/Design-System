import React from 'react';
import { DialogProps as DialogMUIProps } from '@mui/material/Dialog';
interface IStyleModal extends DialogMUIProps {
  width?: string;
  height?: string;
  paddingHead?: string;
  paddingContent?: string;
  fullScreen?: boolean;
}
export interface IModal extends IStyleModal {
  title: string;
  children: React.ReactNode;
  handleClose: () => void;
  open: boolean;
  size?: never;
  actions?: never;
}
export default function ModalVariant({
  title,
  children,
  handleClose,
  open,
  width,
  height,
  paddingContent,
  fullScreen,
}: IModal): JSX.Element;
export {};
