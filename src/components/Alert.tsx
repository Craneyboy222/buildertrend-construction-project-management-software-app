import React from 'react';
import { Alert as MuiAlert, AlertProps as MuiAlertProps } from '@mui/material';

interface AlertProps extends MuiAlertProps {
  message: string;
}

const Alert: React.FC<AlertProps> = ({ message, severity = 'info', ...props }) => {
  return (
    <MuiAlert severity={severity} aria-live="assertive" role="alert" {...props}>
      {message}
    </MuiAlert>
  );
};

export default Alert;