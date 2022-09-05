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
const ModalStyled = styled(DialogMUI)(
  (props) => `
  & .MuiDialog-paper {
    border-radius: 8px;
    background-color: #ffffff;
    color: rgba(0, 0, 0, 0.54);
    ${
      props.fullScreen === false &&
      `max-width: 880px;
      max-height: 768px;
    `
    } 
 },
 & .MuiBackdrop-root	{
  background: rgba(0, 0, 0, 0.6);
 } 
`,
);
const HeadStyled = styled(Box)`
  & {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: solid 1px rgba(0, 0, 0, 0.23);
    padding: 16px;
    max-height: 7%;
  }
`;
const ButtonStyled = styled(Buttons)`
  & {
    color: rgba(0, 0, 0, 0.54);
  }
`;
export default function ModalVariant({ title, body, handleClose }: IModal) {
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
}
