import React from 'react';
import { Drawer as MUIDrawer, List, ListItem, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
}

const Drawer: React.FC<DrawerProps> = ({ open, onClose }) => {
  const location = useLocation();

  const navigationItems = [
    { text: 'Dashboard', path: '/' },
    { text: 'Projects', path: '/projects' },
    { text: 'Tasks', path: '/tasks' },
    { text: 'Messages', path: '/messages' },
    { text: 'Reports', path: '/reports' },
  ];

  return (
    <MUIDrawer open={open} onClose={onClose}>
      <List>
        {navigationItems.map((item) => (
          <ListItem button component={Link} to={item.path} key={item.text} selected={location.pathname === item.path}>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </MUIDrawer>
  );
};

export default Drawer;
