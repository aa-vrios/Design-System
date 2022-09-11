import React, { ReactNode } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogContent,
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
  width?: string;
  height?: string;
  size?: never;
  actions?: never;
}
interface IStyleModal extends DialogMUIProps {
  width?: string;
  height?: string;
}
const StyledModal = styled(DialogMUI)<IStyleModal>`
  & .MuiDialog-paper {
    border-radius: 8px;
    background-color: #ffffff;
    color: rgba(0, 0, 0, 0.54);
    ${({ fullScreen, width, height }) =>
      fullScreen === false &&
      `min-width: 328px;
      max-width: 880px;
      width: ${width && width};
      max-height: 768px;
      height: ${height && height};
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
  width,
  height,
}: IModal) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <StyledModal
      open
      fullScreen={isMobile}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
      width={width}
      height={height}
    >
      <StyledHead>
        <Typography variant="h6" fontWeight={700} id={`${title}`}>
          {title}
        </Typography>
        <StyledButton onClick={handleClose}>
          <CloseIcon />
        </StyledButton>
      </StyledHead>
      <DialogContent>{children}</DialogContent>
    </StyledModal>
  );
}
