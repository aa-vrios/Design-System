import React, { ReactElement } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogContent,
  DialogContentText,
  DialogActions,
  styled,
  useMediaQuery,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '../Typography';
import Buttons from '../Button';
import { styles, stylesModal } from './style';
type Screen = 'xs' | 'small' | 'medium' | 'large';
type Body = string | ReactElement;
interface DialogProps extends DialogMUIProps {
  variant: 'dialog';
  title: string;
  body: Body;
  size: Screen;
  actions: ReactElement[]; //En la prop actions se debe pasar un Array de componentes a renderizar (Por lo gral seran botones)
}
interface ModalProps extends DialogMUIProps {
  variant: 'modal';
  title: string;
  body: Body;
  handleClose: () => void;
}
interface IStyledDialog {
  size: DialogProps['size'];
}
const DialogMUIStyled = styled(DialogMUI)(
  ({ size }: IStyledDialog) => styles[size],
);

const Dialog: React.FC<DialogProps> = ({ title, body, size, actions }) => {
  return (
    <DialogMUIStyled open size={size}>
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
const ModalCom: React.FC<ModalProps> = ({ title, body, handleClose }) => {
  const matches = useMediaQuery('(min-width:600px)');
  const { container, header, bodyContent, desk } = stylesModal;
  return (
    <DialogMUI
      open
      sx={matches ? { container, desk } : container}
      fullScreen={!matches}
      scroll={'paper'}
    >
      <DialogContent sx={header}>
        <Typography variant="h6" fontWeight={700} id="alert-dialog-title">
          {title}
        </Typography>
        <Buttons children={<CloseIcon />} onClick={handleClose}></Buttons>
      </DialogContent>
      <DialogContent sx={bodyContent}>
        <DialogContentText id="alert-dialog-description">
          {body}
        </DialogContentText>
      </DialogContent>
    </DialogMUI>
  );
};
const Modal: React.FC<ModalProps | DialogProps> = (
  props: ModalProps | DialogProps,
) => {
  const { variant } = props;
  if (variant === 'modal') {
    const { title, body, handleClose }: ModalProps = props;
    return (
      <ModalCom
        title={title}
        body={body}
        open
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
