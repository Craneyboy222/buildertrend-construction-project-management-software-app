import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

const Loading = () => (
  <div className="flex justify-center items-center h-full" role="status" aria-live="polite">
    <CircularProgress />
    <span className="sr-only">Loading...</span>
  </div>
);

export default Loading;