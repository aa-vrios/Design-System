import React, { ReactElement } from 'react';
import {
  Dialog as DialogMUI,
  DialogProps as DialogMUIProps,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  styled,
} from '@mui/material';
import { styles } from './style';

export interface DialogProps extends DialogMUIProps {
  header: string;
  body: string;
  size: 'xs' | 'small' | 'medium' | 'large';
  actions: ReactElement[]; //En la prop actions se debe pasar un Array de componentes a renderizar (Por lo gral seran botones)
}

interface IStyledDialog {
  size: DialogProps['size'];
}
const DialogMUIStyled = styled(DialogMUI)(
  ({ size }: IStyledDialog) => styles[size],
);

const Dialog: React.FC<DialogProps> = ({
  header,
  body,
  size,
  actions,
  open,
}) => {
  return (
    <DialogMUIStyled open={open} size={size}>
      <DialogTitle id="alert-dialog-title">{header}</DialogTitle>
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

export default Dialog;
