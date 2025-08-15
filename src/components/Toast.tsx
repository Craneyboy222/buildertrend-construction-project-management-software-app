import React from 'react';
import { Snackbar, SnackbarOrigin } from '@mui/material';

interface ToastProps {
  message: string;
  open: boolean;
  onClose: () => void;
  autoHideDuration?: number;
  position?: SnackbarOrigin;
}

const Toast: React.FC<ToastProps> = ({ message, open, onClose, autoHideDuration = 6000, position = { vertical: 'bottom', horizontal: 'center' } }) => {
  return (
    <Snackbar
      open={open}
      onClose={onClose}
      autoHideDuration={autoHideDuration}
      message={message}
      anchorOrigin={position}
      role="status"
    />
  );
};

export default Toast;