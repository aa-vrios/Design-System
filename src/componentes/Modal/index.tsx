import React from 'react';
import ModalVariant, { IModal } from './variants/ModalVariant';
import DialogVariant, { IDialog } from './variants/DialogVariant';

export enum VARIANTS {
  MODAL = 'modal',
  DIALOG = 'dialog',
}
export type TModal =
  | ({
      variant: VARIANTS.DIALOG;
    } & IDialog)
  | ({
      variant: VARIANTS.MODAL;
    } & IModal);

export default function Modal({
  variant,
  title,
  children,
  handleClose,
  size,
  actions,
  open,
  width,
  height,
  paddingHead,
  paddingContent,
  fullScreen,
}: TModal) {
  return variant === VARIANTS.MODAL ? (
    <ModalVariant
      open={open}
      title={title}
      handleClose={handleClose}
      width={width}
      height={height}
      paddingHead={paddingHead}
      paddingContent={paddingContent}
      fullScreen={fullScreen}
    >
      {children}
    </ModalVariant>
  ) : (
    <DialogVariant title={title} open={open} size={size} actions={actions}>
      {children}
    </DialogVariant>
  );
}
