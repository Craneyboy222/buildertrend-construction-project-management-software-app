import React from 'react';
import { Snackbar, SnackbarContent } from '@material-ui/core';

export function showNotification(message: string, variant: 'success' | 'error'): JSX.Element {
  return (
    <Snackbar open autoHideDuration={6000}>
      <SnackbarContent message={message} style={{ backgroundColor: variant === 'success' ? 'green' : 'red' }} />
    </Snackbar>
  );
}

// Additional UI utilities could be added here.