import React from 'react';
import { LinearProgress, CircularProgress } from '@mui/material';

interface ProgressProps {
  type?: 'linear' | 'circular';
  value?: number;
  variant?: 'determinate' | 'indeterminate';
}

const Progress: React.FC<ProgressProps> = ({ type = 'linear', value, variant = 'indeterminate' }) => {
  if (type === 'circular') {
    return <CircularProgress variant={variant} value={value} aria-label="Loading progress" />;
  }
  return <LinearProgress variant={variant} value={value} aria-label="Loading progress" />;
};

export default Progress;