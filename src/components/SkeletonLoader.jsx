import React from "react";

const SkeletonCard = ({ isDark }) => {
  return (
    <div
      className={`animate-pulse rounded-lg border ${
        isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"
      }`}
    >
      {/* Header */}
      <div className={`border-b space-y-2 p-4 ${isDark ? "border-gray-700" : "border-gray-200"}`}>
        <div className={`h-5 w-3/4 rounded ${
          isDark ? "bg-gray-700" : "bg-gray-300"
        }`} />
        <div className="flex gap-2">
          <div className={`h-6 w-20 rounded-full ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
          <div className={`h-6 w-24 rounded-full ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        <div className={`h-4 w-full rounded ${
          isDark ? "bg-gray-700" : "bg-gray-300"
        }`} />
        <div className={`h-4 w-5/6 rounded ${
          isDark ? "bg-gray-700" : "bg-gray-300"
        }`} />
        
        {/* Stats */}
        <div className="flex justify-between pt-2">
          <div className={`h-3 w-16 rounded ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
          <div className={`h-3 w-16 rounded ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
        </div>

        {/* Budget Bar */}
        <div className={`h-2 w-full rounded-full ${
          isDark ? "bg-gray-700" : "bg-gray-300"
        }`} />
      </div>

      {/* Footer */}
      <div className={`border-t space-y-2 p-4 ${isDark ? "border-gray-700" : "border-gray-200"}`}>
        <div className="flex justify-between">
          <div className={`h-6 w-20 rounded ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
          <div className={`h-4 w-24 rounded ${
            isDark ? "bg-gray-700" : "bg-gray-300"
          }`} />
        </div>
      </div>
    </div>
  );
};

const SkeletonLoader = ({ count = 6, isDark }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} isDark={isDark} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
