import React from 'react';
import { Snackbar, SnackbarContent } from '@mui/material';

interface NotificationProps {
  message: string;
  open: boolean;
  onClose: () => void;
  type?: 'success' | 'error' | 'info' | 'warning';
}

const Notification: React.FC<NotificationProps> = ({ message, open, onClose, type = 'info' }) => {
  const backgroundColor = {
    success: '#4caf50',
    error: '#f44336',
    info: '#2196f3',
    warning: '#ff9800',
  }[type];

  return (
    <Snackbar open={open} onClose={onClose} autoHideDuration={6000} role="alert">
      <SnackbarContent style={{ backgroundColor }} message={message} />
    </Snackbar>
  );
};

export default Notification;