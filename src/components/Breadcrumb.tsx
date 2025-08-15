import React from 'react';
import { Breadcrumbs, Link } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface BreadcrumbProps {
  links: Array<{ label: string, href: string }>
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ links }) => {
  return (
    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
      {links.map((link, index) => (
        <Link key={index} color="inherit" href={link.href} aria-label={`Breadcrumb link to ${link.label}`}>
          {link.label}
        </Link>
      ))}
    </Breadcrumbs>
  );
};

export default Breadcrumb;
