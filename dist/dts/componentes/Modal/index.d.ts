/// <reference types="react" />
import { IModal } from './variants/ModalVariant';
import { IDialog } from './variants/DialogVariant';
export declare enum VARIANTS {
  MODAL = 'modal',
  DIALOG = 'dialog',
}
export declare type TModal =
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
  paddingContent,
  fullScreen,
}: TModal): JSX.Element;
