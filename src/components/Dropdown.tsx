import React, { useState } from 'react';
import { Menu, MenuItem, Button } from '@mui/material';

interface DropdownProps {
  options: Array<{ label: string, value: any }>;
  onSelect: (value: any) => void;
  label: string;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect, label, className }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className={className}>
      <Button aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick} variant="contained">
        {label}
      </Button>
      <Menu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {options.map((option, index) => (
          <MenuItem key={index} onClick={() => { onSelect(option.value); handleClose(); }}>
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};

export default Dropdown;
