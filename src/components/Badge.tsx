import React from 'react';

interface BadgeProps {
  content: number | string;
  max?: number;
  color?: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ content, max = 99, color = 'red', className }) => {
  const displayContent = typeof content === 'number' && content > max ? `${max}+` : content;

  return (
    <span
      className={`badge ${className}`}
      style={{ backgroundColor: color, padding: '0.25em 0.5em', borderRadius: '12px', color: 'white' }}
      role="status"
      aria-label={typeof content === 'number' ? `You have ${content} new notifications` : content}
    >
      {displayContent}
    </span>
  );
};

export default Badge;
