import React, { ReactNode, ReactElement } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogContent,
  DialogContentText,
  DialogActions,
  styled,
} from '@mui/material';
import Typography from '../../Typography';

export interface IDialog extends DialogMUIProps {
  title: string;
  children: ReactNode;
  size: 'xs' | 'small' | 'medium' | 'large';
  open: boolean;
  actions: ReactElement[]; //En la prop actions se debe pasar un Array de componentes a renderizar (Por lo gral seran botones)
  handleClose?: never;
  width?: never;
  height?: never;
  paddingHead?: never;
  paddingContent?: never;
  fullScreen?: never;
}
interface IStyledDialog {
  size: IDialog['size'];
}
const number = {
  xs: 444,
  small: 600,
  medium: 900,
  large: 1200,
};
const StyledDialog = styled(DialogMUI)<IStyledDialog>(
  ({ size }) => `
  & .MuiPaper-root {
    width: ${number[size]}px; 
    max-width: ${number[size]}px}
  `,
);
export default function DialogVariant({
  title,
  children,
  size,
  actions,
  open,
}: IDialog) {
  return (
    <StyledDialog open={open} size={size}>
      <DialogContent id={`${title}`}>
        <Typography variant="h6">{title}</Typography>
      </DialogContent>
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {children}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        {actions.map((action, index) => (
          <div key={index}>{action}</div>
        ))}
      </DialogActions>
    </StyledDialog>
  );
}
