import React, { ReactNode } from 'react';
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
  title: string;
  children: ReactNode;
  handleClose: () => void;
  open: boolean;
  size?: never;
  actions?: never;
}

const StyledModal = styled(DialogMUI)`
  & .MuiDialog-paper {
    border-radius: 8px;
    background-color: #ffffff;
    color: rgba(0, 0, 0, 0.54);
    ${({ fullScreen }) =>
      fullScreen === false &&
      `max-width: 880px;
      max-height: 768px;
    `}
  }
  ,
  & .MuiBackdrop-root {
    background: rgba(0, 0, 0, 0.6);
  }
`;

const StyledHead = styled(Box)`
  & {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: solid 1px rgba(0, 0, 0, 0.23);
    padding: 16px;
    max-height: 7%;
    font-weight: 700;
    color: rgba(0, 0, 0, 0.87);
  }
`;
const StyledButton = styled(Buttons)`
  & {
    color: rgba(0, 0, 0, 0.54);
    transition: background 0.5s;
  }
  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;
export default function ModalVariant({
  title,
  children,
  handleClose,
  open,
}: IModal) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <StyledModal
      open={open}
      fullScreen={isMobile}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
    >
      <StyledHead>
        <Typography variant="h6" fontWeight={700} id={`${title}`}>
          {title}
        </Typography>
        <StyledButton onClick={handleClose}>
          <CloseIcon />
        </StyledButton>
      </StyledHead>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {children}
        </DialogContentText>
      </DialogContent>
    </StyledModal>
  );
}
