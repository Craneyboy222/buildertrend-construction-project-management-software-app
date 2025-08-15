import React from 'react';

interface AvatarProps {
  src: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt = 'User Avatar', size = 'medium', className }) => {
  const sizeClass = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }[size];

  return (
    <img
      className={`rounded-full ${sizeClass} ${className}`}
      src={src}
      alt={alt}
      aria-label={alt}
    />
  );
};

export default Avatar;
