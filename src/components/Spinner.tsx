import React from 'react';
import { CircularProgress } from '@mui/material';

interface SpinnerProps {
  size?: number;
  color?: 'inherit' | 'primary' | 'secondary';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 40, color = 'primary' }) => {
  return <CircularProgress size={size} color={color} aria-label="Loading spinner" />;
};

export default Spinner;