import React from 'react';
import { styled, useTheme } from '@mui/material';
import DialogMUI, { DialogProps as DialogMUIProps } from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '../../Typography';
import Grid from '../../Grid';

interface IStyleModal extends DialogMUIProps {
  width?: string;
  height?: string;
  paddingHead?: string;
  paddingContent?: string;
  fullScreen?: boolean;
}
export interface IModal extends IStyleModal {
  title: string;
  children: React.ReactNode;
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
    ${({ width, height }) =>
      useMediaQuery(useTheme().breakpoints.down('sm')) === false &&
      `min-width: 328px;
      max-width: 880px;
      ${width && `width: ${width};`}
      max-height: 768px;
      ${height && `height: ${height};`}
    `}
  }
  ,
  & .MuiBackdrop-root {
    background: rgba(0, 0, 0, 0.6);
  }
`;

const StyledCloseIcon = styled(CloseIcon)`
  fill: rgba(0, 0, 0, 0.54);
`;

interface IStyledHead {
  paddingHead: IStyleModal['paddingHead'];
}
interface IStyledContent {
  paddingContent: IStyleModal['paddingContent'];
}
const StyledHead = styled(Grid)`
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
  border-bottom: solid 1px rgba(0, 0, 0, 0.23);
  font-weight: 700;
  color: rgba(0, 0, 0, 0.87);
  padding: 16px;
`;
const StyledContent = styled(DialogContent)<IStyledContent>`
  padding: ${({ paddingContent }) =>
    paddingContent ? paddingContent : '24px'};
`;

const StyledTitle = styled(Typography)`
  font-size: 20px;
  font-weight: 700;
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
  fullScreen,
}: IModal) {
  return (
    <StyledModal
      open={open}
      scroll={'paper'}
      PaperProps={{ elevation: 24 }}
      width={width}
      height={height}
      fullScreen={fullScreen}
      onClose={handleClose}
    >
      <StyledHead container>
        <Grid item>
          <StyledTitle variant="h6" id={`${title}`}>
            {title}
          </StyledTitle>
        </Grid>
        <Grid item>
          <IconButton onClick={handleClose} color="inherit">
            <StyledCloseIcon />
          </IconButton>
        </Grid>
      </StyledHead>
      <StyledContent paddingContent={paddingContent}>{children}</StyledContent>
    </StyledModal>
  );
}
