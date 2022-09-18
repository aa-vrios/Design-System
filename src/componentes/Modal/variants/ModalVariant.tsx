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

interface IStyleModal extends DialogMUIProps {
  width?: string;
  height?: string;
  paddingHead?: string;
  paddingContent?: string;
}
export interface IModal extends IStyleModal {
  title: string;
  children: ReactNode;
  handleClose: () => void;
  open: boolean;
  size?: never;
  actions?: never;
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
      ${width && `width: ${width};`};
      max-height: 768px;
      ${height && `height: ${height};`};
    `}
  }
  ,
  & .MuiBackdrop-root {
    background: rgba(0, 0, 0, 0.6);
  }
`;
interface IStyledHead {
  paddingHead: IStyleModal['paddingHead'];
}
interface IStyledContent {
  paddingContent: IStyleModal['paddingContent'];
}
const StyledHead = styled(Box)<IStyledHead>`
  & {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: solid 1px rgba(0, 0, 0, 0.23);
    padding: ${({ paddingHead }) => (paddingHead ? paddingHead : '16px')};
    max-height: 7%;
    font-weight: 700;
    color: rgba(0, 0, 0, 0.87);
  }
`;
const StyledContent = styled(DialogContent)<IStyledContent>`
  padding: ${({ paddingContent }) =>
    paddingContent ? paddingContent : '24px'};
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
  width,
  height,
  paddingHead,
  paddingContent,
}: IModal) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <StyledModal
      open={open}
      fullScreen={isMobile}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
      width={width}
      height={height}
      paddingHead={paddingHead}
    >
      <StyledHead paddingHead={paddingHead}>
        <Typography variant="h6" fontWeight={700} id={`${title}`}>
          {title}
        </Typography>
        <StyledButton onClick={handleClose}>
          <CloseIcon />
        </StyledButton>
      </StyledHead>
      <StyledContent paddingContent={paddingContent}>{children}</StyledContent>
    </StyledModal>
  );
}
