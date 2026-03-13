import React from "react";

const SortDropdown = ({ sortBy, onSortChange, isDark }) => {
  const sortOptions = [
    { value: "newest", label: "📅 Newest First", icon: "↓" },
    { value: "oldest", label: "📅 Oldest First", icon: "↑" },
    { value: "highest-budget", label: "💰 Highest Budget", icon: "↓" },
    { value: "lowest-budget", label: "💰 Lowest Budget", icon: "↑" },
  ];

  const currentSort = sortOptions.find((opt) => opt.value === sortBy);

  return (
    <div className={`relative inline-block w-full ${isDark ? "bg-gray-800" : "bg-white"}`}>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={`w-full appearance-none rounded-lg border px-4 py-2.5 pr-10 text-sm font-medium transition-all focus:outline-none focus:ring-2 cursor-pointer ${
          isDark
            ? "border-gray-700 bg-gray-800 text-gray-100 focus:ring-blue-500/30"
            : "border-gray-300 bg-white text-gray-900 focus:ring-blue-500/30"
        }`}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {/* Custom dropdown icon */}
      <svg
        className={`pointer-events-none absolute right-3 top-3 h-5 w-5 ${
          isDark ? "text-gray-400" : "text-gray-600"
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 14l-7 7m0 0l-7-7m7 7V3"
        />
      </svg>
    </div>
  );
};

export default SortDropdown;
