import React from "react";

const EmptyState = ({ isDark }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {/* Illustration */}
      <div className="mb-6 text-6xl">🔍</div>

      <h2 className={`mb-2 text-2xl font-bold ${
        isDark ? "text-gray-100" : "text-gray-900"
      }`}>
        No Gigs Found
      </h2>

      <p className={`mb-6 max-w-md text-center ${
        isDark ? "text-gray-400" : "text-gray-600"
      }`}>
        We couldn't find any gigs matching your current filters. Try adjusting
        your search criteria or clear the filters to see all available gigs.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button className={`rounded-lg px-6 py-2 font-semibold transition-colors ${
          isDark
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}>
          Clear Filters
        </button>
        <button className={`rounded-lg px-6 py-2 font-semibold transition-colors border ${
          isDark
            ? "border-gray-700 text-gray-300 hover:bg-gray-800"
            : "border-gray-300 text-gray-700 hover:bg-gray-50"
        }`}>
          Browse All Gigs
        </button>
      </div>
    </div>
  );
};

export default EmptyState;
