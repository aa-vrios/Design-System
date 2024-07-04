import React from 'react';
import { Snackbar as MuiSnackbar, SnackbarContent } from '@mui/material';
import Body from './components/Body';

interface SnackbarProps {
  open: boolean;
  onClose?: () => void;
  message: string;
  severity: 'success' | 'error';
  position?: 'left' | 'center' | 'right';
}

const Snackbar: React.FC<SnackbarProps> = ({
  open,
  onClose,
  message,
  severity,
  position,
}) => {
  return (
    <MuiSnackbar
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: position || 'left' }}
    >
      <SnackbarContent
        style={{ backgroundColor: 'transparent', boxShadow: 'none' }}
        message={<Body severity={severity}>{message}</Body>}
      />
    </MuiSnackbar>
  );
};

export default Snackbar;
