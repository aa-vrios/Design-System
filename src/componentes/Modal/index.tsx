import React, { useMemo } from 'react';
import ModalVariant, { IModal } from './variants/ModalVariant';
import DialogVariant, { IDialog } from './variants/DialogVariant';

function Modal(props: IModal | IDialog) {
  const { variant, title, body } = props;
  const memory = useMemo(() => {
    if (variant === 'modal') {
      const { handleClose, open } = props;
      return (
        <ModalVariant
          open={open}
          title={title}
          body={body}
          variant={'modal'}
          handleClose={handleClose}
        />
      );
    } else {
      const { size, actions } = props;
      return (
        <DialogVariant
          variant={'dialog'}
          title={title}
          body={body}
          open
          size={size}
          actions={actions}
        />
      );
    }
  }, [variant, title, body]);
  return memory;
}
export default Modal;
