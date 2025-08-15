import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, ...props }) => (
  <div className="mb-4 flex items-center">
    <input
      type="radio"
      name={name}
      className="mr-2 leading-tight"
      {...props}
    />
    <span className="text-gray-700 text-sm">
      {label}
    </span>
  </div>
);

export default Radio;