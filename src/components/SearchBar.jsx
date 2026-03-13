import React, { useCallback, useState } from "react";
import useDebounce from "../hooks/useDebounce";

const SearchBar = ({ searchTerm, onSearchChange, isDark }) => {
  const [inputValue, setInputValue] = useState(searchTerm);
  const debouncedValue = useDebounce(inputValue, 300);

  // Update parent when debounced value changes
  React.useEffect(() => {
    onSearchChange(debouncedValue);
  }, [debouncedValue, onSearchChange]);

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleClear = useCallback(() => {
    setInputValue("");
  }, []);

  return (
    <div className={`relative mb-6 ${isDark ? "bg-gray-800" : "bg-white"}`}>
      <div className="relative">
        <svg
          className={`absolute left-4 top-3.5 h-5 w-5 ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search gigs by title, skills, company..."
          value={inputValue}
          onChange={handleChange}
          className={`w-full rounded-lg border py-3 pl-12 pr-10 text-sm transition-all duration-200 placeholder-gray-400 focus:outline-none focus:ring-2 ${
            isDark
              ? "border-amber-600/50 bg-gray-900 text-gray-100 focus:border-amber-500 focus:ring-amber-500/30"
              : "border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 text-gray-900 focus:border-orange-500 focus:ring-orange-400/30"
          }`}
        />

        {inputValue && (
          <button
            onClick={handleClear}
            className={`absolute right-3 top-3.5 p-0.5 transition-colors ${
              isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"
            }`}
            title="Clear search"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {inputValue && (
        <p className={`mt-2 text-xs ${
          isDark ? "text-gray-400" : "text-gray-500"
        }`}>
          💡 Searching case-insensitive across titles, descriptions, and companies
        </p>
      )}
    </div>
  );
};

export default SearchBar;
