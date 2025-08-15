import React from 'react';
import 'tailwindcss/tailwind.css';

interface SortProps {
  options: Array<{ label: string; value: string }>;
  selected: string;
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onSortChange }) => {
  return (
    <select
      value={selected}
      onChange={(e) => onSortChange(e.target.value)}
      className="border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Sort Options"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;
