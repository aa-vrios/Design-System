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
//interfaces star/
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
//interfaces end/
//styles star/
const DialogMUIStyled = styled(DialogMUI)(({ size }: IStyledDialog) => {
  const styles = {
    xs: { '& .MuiPaper-root': { width: '444px', maxWidth: '444px' } },
    small: { '& .MuiPaper-root': { width: '600px', maxWidth: '600px' } },
    medium: { '& .MuiPaper-root': { width: '900px', maxWidth: '900px' } },
    large: { '& .MuiPaper-root': { width: '1200px', maxWidth: '1200px' } },
  };
  return styles[size];
});
const ModalStyled = styled(DialogMUI)((props) => ({
  desk: props.fullScreen === false ?? {
    '& .MuiPaper-root': { width: 328, maxWidth: 880, maxHeight: 768 },
  },
  backdrop: {
    '& .MuiBackdrop-root': {
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
  },
  container: {
    '& .MuiPaper-root': {
      borderRadius: '8px',
      backgroundColor: '#FFFFFF',
      color: 'rgba(0, 0, 0, .54)',
    },
  },
}));
const HeadStyled = styled(DialogContent)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: 'solid 1px  rgba(0, 0, 0, 0.23)',
  padding: '16px',
  overflowY: 'hidden',
  maxHeight: '7%',
});
const ButtonStyled = styled(Buttons)({
  '& ': {
    color: 'rgba(0, 0, 0, .54)',
  },
  '&:hover': {
    background: 'rgba(0, 0, 0, .09)',
  },
});
//styles end/
//components Dialog ModalCom and Modal /
const Dialog = ({ title, body, size, actions }: IDialog) => {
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
const ModalCom = ({ title, body, handleClose }: IModal) => {
  const matches = useMediaQuery('(min-width:600px)');
  return (
    <ModalStyled
      open
      fullScreen={!matches}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
    >
      <HeadStyled>
        <Typography variant="h6" fontWeight={700} id="alert-dialog-title">
          {title}
        </Typography>
        <ButtonStyled children={<CloseIcon />} onClick={handleClose} />
      </HeadStyled>
      <DialogContent>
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
