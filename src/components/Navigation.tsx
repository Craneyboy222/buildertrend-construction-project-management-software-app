import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-200 p-4">
      <ul className="flex space-x-4">
        <li><NavLink to="/" activeClassName="text-blue-600">Dashboard</NavLink></li>
        <li><NavLink to="/projects" activeClassName="text-blue-600">Projects</NavLink></li>
        <li><NavLink to="/tasks" activeClassName="text-blue-600">Tasks</NavLink></li>
        <li><NavLink to="/reports" activeClassName="text-blue-600">Reports</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;
