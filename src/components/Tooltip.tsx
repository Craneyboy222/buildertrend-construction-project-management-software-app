import React from 'react';
import { Tooltip as MuiTooltip } from '@mui/material';

interface TooltipProps {
  title: string;
  children: React.ReactElement;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ title, children, placement = 'top', className }) => {
  return (
    <MuiTooltip title={title} placement={placement} className={className} arrow>
      {children}
    </MuiTooltip>
  );
};

export default Tooltip;
