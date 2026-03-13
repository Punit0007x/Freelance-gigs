import React, { useState, useEffect } from "react";
import { CATEGORIES } from "../data/gigs";

const TrendingCategories = ({ onCategoryClick, isDark }) => {
  const [scrollPosition, setScrollPosition] = useState(0);

  const trendingCategories = CATEGORIES.slice(0, 10);

  const scroll = (direction) => {
    const container = document.getElementById("trending-scroll");
    if (!container) return;

    const scrollAmount = 300;
    const newPosition =
      direction === "left"
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;

    container.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });
    setScrollPosition(newPosition);
  };

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className={`text-lg font-bold ${
          isDark ? "text-gray-100" : "text-gray-900"
        }`}>
          🔥 Trending Categories
        </h2>
      </div>

      <div className="relative">
        {/* Left scroll button */}
        <button
          onClick={() => scroll("left")}
          className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 transition-all ${
            isDark
              ? "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200"
              : "bg-white text-gray-600 hover:bg-gray-100 shadow"
          }`}
        >
          ‹
        </button>

        {/* Scrollable container */}
        <div
          id="trending-scroll"
          className="flex gap-3 overflow-x-auto scroll-smooth px-10"
          style={{ scrollBehavior: "smooth" }}
        >
          {trendingCategories.map((category, index) => (
            <button
              key={category}
              onClick={() => onCategoryClick(category)}
              className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-medium transition-all transform hover:scale-105 active:scale-95 ${
                isDark
                  ? "border border-gray-700 bg-gray-800 text-gray-300 hover:border-blue-500 hover:text-blue-400"
                  : "border border-gray-300 bg-white text-gray-700 hover:border-blue-500 hover:text-blue-600"
              }`}
            >
              {["🌐", "📱", "🎨", "✍️", "📊", "📈", "🎬", "🔐", "👨‍💻", "⚙️"][
                index % 10
              ]}{" "}
              {category}
            </button>
          ))}
        </div>

        {/* Right scroll button */}
        <button
          onClick={() => scroll("right")}
          className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 transition-all ${
            isDark
              ? "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200"
              : "bg-white text-gray-600 hover:bg-gray-100 shadow"
          }`}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default TrendingCategories;
