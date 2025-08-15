import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded-md mb-2">
      <button
        onClick={toggleAccordion}
        className="w-full p-4 text-left bg-gray-100 hover:bg-gray-200 focus:outline-none"
        aria-expanded={isOpen}
      >
        {title}
      </button>
      {isOpen && <div className="p-4 bg-white">{children}</div>}
    </div>
  );
};

export default Accordion;
