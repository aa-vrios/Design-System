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
  variant: 'dialog';
  title: string;
  body: ReactNode | ReactElement;
  size: 'xs' | 'small' | 'medium' | 'large';
  actions: ReactElement[]; //En la prop actions se debe pasar un Array de componentes a renderizar (Por lo gral seran botones)
}
interface IStyledDialog {
  size: IDialog['size'];
}
const DialogMUIStyled = styled(DialogMUI)(({ size }: IStyledDialog) => {
  const styles = {
    xs: `& .MuiPaper-root { width: 444px; max-width: 444px }`,
    small: `& .MuiPaper-root { width: 600px; max-width: 600px }`,
    medium: `& .MuiPaper-root { width: 900px; max-width: 900px }`,
    large: `& .MuiPaper-root { width: 1200px; max-width: 1200px }`,
  };
  return styles[size];
});
export default function DialogVariant({ title, body, size, actions }: IDialog) {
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
}
