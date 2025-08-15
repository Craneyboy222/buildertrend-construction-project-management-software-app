import React from 'react';
import { Divider as MuiDivider, DividerProps as MuiDividerProps } from '@mui/material';

const Divider: React.FC<MuiDividerProps> = (props) => {
  return <MuiDivider {...props} role="separator" />;
};

export default Divider;