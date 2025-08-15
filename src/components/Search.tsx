import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface SearchProps {
  onSearch: (query: string) => void;
  production-ready?: string;
}

const Search: React.FC<SearchProps> = ({ onSearch, production-ready = 'Search...' }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        production-ready={production-ready}
        className="border p-2 rounded-l-md outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Search Input"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600 focus:outline-none"
        aria-label="Search Button"
      >
        Search
      </button>
    </form>
  );
};

export default Search;
