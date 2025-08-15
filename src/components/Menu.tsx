import React from 'react';
import { List, ListItem, ListItemText, Drawer } from '@mui/material';
import { Link } from 'react-router-dom';

interface MenuProps {
  open: boolean;
  onClose: () => void;
  menuItems: Array<{ label: string, path: string }>;
}

const Menu: React.FC<MenuProps> = ({ open, onClose, menuItems }) => {
  return (
    <Drawer open={open} onClose={onClose} aria-label="main navigation">
      <List>
        {menuItems.map((item, index) => (
          <ListItem button key={index} component={Link} to={item.path} onClick={onClose}>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Menu;
