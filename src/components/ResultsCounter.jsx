import React from "react";

const ResultsCounter = ({ total, filtered, isDark }) => {
  return (
    <div className={`mb-4 rounded-lg border ${
      isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"
    } p-3 text-sm font-medium transition-colors`}>
      <span className={isDark ? "text-gray-300" : "text-gray-700"}>
        Showing{" "}
        <span className={`font-bold ${isDark ? "text-blue-400" : "text-blue-600"}`}>
          {filtered}
        </span>{" "}
        of{" "}
        <span className={`font-bold ${isDark ? "text-gray-200" : "text-gray-900"}`}>
          {total}
        </span>{" "}
        gigs
      </span>
    </div>
  );
};

export default ResultsCounter;
