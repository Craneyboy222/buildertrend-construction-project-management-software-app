import React from 'react';
import 'tailwindcss/tailwind.css';

interface FilterProps {
  options: Array<{ label: string; value: string }>;
  selected: string;
  onFilterChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onFilterChange }) => {
  return (
    <select
      value={selected}
      onChange={(e) => onFilterChange(e.target.value)}
      className="border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Filter Options"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Filter;
