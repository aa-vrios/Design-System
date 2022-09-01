import React, { ReactElement, ReactNode } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogContent,
  DialogContentText,
  styled,
  useMediaQuery,
  useTheme,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '../../Typography';
import Buttons from '../../Button';
export interface IModal extends DialogMUIProps {
  variant: 'modal';
  title: string;
  body: ReactNode | ReactElement;
  handleClose: () => void;
}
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
const HeadStyled = styled(Box)({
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
const ModalVariant = ({ title, body, handleClose }: IModal) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <ModalStyled
      open
      fullScreen={isMobile}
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
export default ModalVariant;
