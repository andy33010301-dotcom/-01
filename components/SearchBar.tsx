import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isSearching }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md relative z-20">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-white rounded-full shadow-xl">
          <input
            type="text"
            className="flex-1 p-4 pl-6 text-gray-700 bg-transparent rounded-full focus:outline-none placeholder-gray-400"
            placeholder="What are you craving? (e.g. Sushi)"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={isSearching}
          />
          <button
            type="submit"
            disabled={isSearching}
            className={`p-2 mr-2 rounded-full transition-all duration-300 ${
              value.trim() && !isSearching
                ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-md transform hover:scale-105'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isSearching ? (
               <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
            ) : (
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
               </svg>
            )}
          </button>
        </div>
      </div>
      
      {/* Quick Suggestions Tags */}
      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        {['Pizza', 'Café', 'Ramen', 'Tacos', 'Vegetarian'].map((tag) => (
            <button
                key={tag}
                type="button"
                onClick={() => onSearch(tag)}
                disabled={isSearching}
                className="px-4 py-1.5 text-sm bg-white border border-gray-200 text-gray-600 rounded-full hover:border-orange-300 hover:text-orange-500 hover:bg-orange-50 transition-colors shadow-sm"
            >
                {tag}
            </button>
        ))}
      </div>
    </form>
  );
};

export default SearchBar;
