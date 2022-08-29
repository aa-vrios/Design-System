import React, { ReactElement } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogContent,
  DialogContentText,
  DialogActions,
  styled,
  useMediaQuery,
  Backdrop,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '../Typography';
import Buttons from '../Button';
import { styles, stylesModal } from './style';
type Screen = 'xs' | 'small' | 'medium' | 'large';
type Body = string | ReactElement;
interface IDialog extends DialogMUIProps {
  variant: 'dialog';
  title: string;
  body: Body;
  size: Screen;
  actions: ReactElement[]; //En la prop actions se debe pasar un Array de componentes a renderizar (Por lo gral seran botones)
}
interface IModal extends DialogMUIProps {
  variant: 'modal';
  title: string;
  body: Body;
  handleClose: () => void;
}
interface IStyledDialog {
  size: IDialog['size'];
}
const DialogMUIStyled = styled(DialogMUI)(
  ({ size }: IStyledDialog) => styles[size],
);

const ModalStyled = styled(DialogMUI)((backdrop) => stylesModal.backdrop);
const Dialog = ({ title, body, size, actions }: IDialog) => {
  const { backdrop } = stylesModal;
  return (
    <DialogMUIStyled open size={size} sx={backdrop}>
      <DialogContent id="alert-dialog-title">
        <Typography variant="h6">{title}</Typography>
      </DialogContent>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {body}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        {actions.map((action, index) => (
          <div key={index}>{action}</div>
        ))}
      </DialogActions>
    </DialogMUIStyled>
  );
};
const ModalCom = ({ title, body, handleClose }: IModal) => {
  const matches = useMediaQuery('(min-width:600px)');
  const { container, header, bodyContent, desk, button } = stylesModal;
  return (
    <ModalStyled
      open
      sx={matches ? { container, desk } : { container }}
      fullScreen={!matches}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
    >
      <DialogContent sx={header}>
        <Typography variant="h6" fontWeight={700} id="alert-dialog-title">
          {title}
        </Typography>
        <Buttons
          sx={button}
          children={<CloseIcon />}
          onClick={handleClose}
        ></Buttons>
      </DialogContent>
      <DialogContent sx={bodyContent}>
        <DialogContentText id="alert-dialog-description">
          {body}
        </DialogContentText>
      </DialogContent>
    </ModalStyled>
  );
};
const Modal = (props: IModal | IDialog) => {
  const { variant } = props;
  if (variant === 'modal') {
    const { title, body, handleClose }: IModal = props;
    return (
      <ModalCom
        open
        title={title}
        body={body}
        variant={'modal'}
        handleClose={handleClose}
      />
    );
  } else {
    const { title, body, size, actions } = props;
    return (
      <Dialog
        variant={'dialog'}
        title={title}
        body={body}
        open
        size={size}
        actions={actions}
      />
    );
  }
};
export default Modal;
