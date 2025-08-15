import React from 'react';
import { SvgIconProps } from '@mui/material';
import * as Icons from '@mui/icons-material';

interface IconProps extends SvgIconProps {
  iconName: keyof typeof Icons;
}

const Icon: React.FC<IconProps> = ({ iconName, ...props }) => {
  const IconComponent = Icons[iconName];
  return <IconComponent {...props} aria-hidden="true" />;
};

export default Icon;