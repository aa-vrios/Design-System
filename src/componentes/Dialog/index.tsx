import React, { ReactElement, ReactNode } from 'react';
import {
  Dialog as DialogMUI,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  styled,
} from '@mui/material';
import Close from '@mui/icons-material/Close';

interface IDialog {
  actions?: ReactElement[];
  children: ReactNode;
  size?: 'mobile' | 'small' | 'medium' | 'large';
  open: boolean;
  onClose: VoidFunction;
  title: string;
}

interface IStyledDialog {
  size: IDialog['size'];
}

const sizeNumbers = {
  mobile: '100%',
  small: '38rem',
  medium: '55rem',
  large: '75rem',
};

const StyledDialog = styled(DialogMUI)<IStyledDialog>(
  ({ size = 'medium' }) => `
  & .MuiPaper-root {
    width: ${sizeNumbers[size]}; 
    max-width: ${sizeNumbers[size]}; 
  }`,
);

const StyledTitle = styled(DialogTitle)(
  ({ theme }) => `
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.25rem;
    ${theme.breakpoints.up('lg')} {
      font-size: 1.25rem;
      font-weight: 700;
      line-height: 2rem;  
    }
  `,
);

const StyledCloseButton = styled(IconButton)`
  color: rgba(0, 0, 0, 0.541);
  padding: 0;
  position: absolute;
  right: 1.5rem;
  top: 1rem;
`;

const Dialog = ({
  actions,
  children,
  open = true,
  size = 'medium',
  title,
  onClose,
}: IDialog) => {
  return (
    <StyledDialog
      aria-labelledby="dialog-title"
      aria-describedby="dialog-content"
      data-testid="dialog"
      open={open}
      role="dialog"
      size={size}
    >
      <StyledTitle id="dialog-title" p="1.5rem">
        {title}
      </StyledTitle>
      <StyledCloseButton aria-label="Cerrar diálogo" onClick={onClose}>
        <Close />
      </StyledCloseButton>
      <DialogContent dividers id="dialog-content" sx={{ overflowX: 'hidden' }}>
        {children}
      </DialogContent>
      <DialogActions sx={{ padding: '1rem 1.5rem' }}>
        {actions?.map((action, index) => (
          <div key={index}>{action}</div>
        ))}
      </DialogActions>
    </StyledDialog>
  );
};

export default Dialog;
