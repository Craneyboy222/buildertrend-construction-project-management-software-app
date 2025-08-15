import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <div className="mb-4 flex items-center">
    <input
      type="checkbox"
      className="mr-2 leading-tight"
      {...props}
    />
    <span className="text-gray-700 text-sm">
      {label}
    </span>
  </div>
);

export default Checkbox;