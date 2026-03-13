import React, { useState, useRef, useEffect } from "react";
import { formatBudget } from "../utils/formatUtils";
import { formatRelativeTime } from "../utils/dateUtils";

const FeaturedCarousel = ({ gigs, isDark }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainer = useRef(null);

  const scroll = (direction) => {
    const container = scrollContainer.current;
    if (!container) return;

    const scrollAmount = 400;
    const newIndex = direction === "left" 
      ? Math.max(0, currentIndex - 1)
      : Math.min(gigs.length - 1, currentIndex + 1);
    
    setCurrentIndex(newIndex);
    container.scrollTo({
      left: newIndex * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className={`py-20 ${isDark ? "bg-gray-900" : "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h2 className={`text-4xl font-bold mb-2 ${isDark ? "text-gray-100" : "text-gray-900"}`}>
            ⭐ Featured Opportunities
          </h2>
          <p className={`text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Handpicked best-paying gigs you won't want to miss
          </p>
        </div>

        <div className="relative">
          {/* Left scroll button */}
          <button
            onClick={() => scroll("left")}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 transition-all duration-300 disabled:opacity-50 hover:scale-110 ${
              isDark
                ? "bg-gradient-to-br from-amber-900/50 to-orange-900/50 text-amber-400 hover:from-amber-800 hover:to-orange-800"
                : "bg-gradient-to-br from-amber-100 to-orange-100 text-amber-600 hover:from-amber-200 hover:to-orange-200"
            } shadow-lg`}
          >
            ‹
          </button>

          {/* Carousel */}
          <div
            ref={scrollContainer}
            className="flex gap-6 overflow-x-auto scroll-smooth px-16 pb-4"
            style={{ scrollBehavior: "smooth", scrollSnapType: "x mandatory" }}
          >
            {gigs.slice(0, 10).map((gig, idx) => (
              <div
                key={gig.id}
                className={`flex-shrink-0 w-96 rounded-2xl overflow-hidden group hover-lift cursor-pointer shadow-lg hover:shadow-2xl transition-smooth ${
                  isDark
                    ? "bg-gradient-to-br from-gray-800/80 to-gray-900/80 border border-gray-700/50"
                    : "bg-gradient-to-br from-white/90 to-gray-50/90 border border-amber-200/30"
                }`}
                style={{
                  animation: `scaleIn 0.4s ease-out ${idx * 0.05}s both`,
                }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-amber-500/15 to-orange-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 h-full flex flex-col p-6">
                  {/* Category badge */}
                  <div className="mb-4 inline-flex w-fit">
                    <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-shadow">
                      {gig.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`mb-3 text-xl font-bold line-clamp-2 group-hover:text-amber-600 transition-colors ${
                    isDark ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {gig.title}
                  </h3>

                  {/* Description */}
                  <p className={`mb-4 flex-1 text-sm line-clamp-2 leading-relaxed ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {gig.description}
                  </p>

                  {/* Budget - Big and prominent */}
                  <div className="mb-5">
                    <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Budget</div>
                    <div className="text-3xl font-bold gradient-text animate-text-glow">
                      {formatBudget(gig.budget)}
                    </div>
                  </div>

                  {/* Meta */}
                  <div className={`flex items-center justify-between text-xs font-medium ${
                    isDark ? "text-gray-500" : "text-gray-600"
                  }`}>
                    <span>⭐ {gig.experienceLevel}</span>
                    <span>{formatRelativeTime(gig.postedDate)}</span>
                  </div>

                  {/* CTA Button */}
                  <button className="mt-5 w-full rounded-lg gradient-button py-2.5 text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right scroll button */}
          <button
            onClick={() => scroll("right")}
            disabled={currentIndex === gigs.length - 1}
            className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 transition-all duration-300 disabled:opacity-50 hover:scale-110 ${
              isDark
                ? "bg-gradient-to-br from-amber-900/50 to-orange-900/50 text-amber-400 hover:from-amber-800 hover:to-orange-800"
                : "bg-gradient-to-br from-amber-100 to-orange-100 text-amber-600 hover:from-amber-200 hover:to-orange-200"
            } shadow-lg`}
          >
            ›
          </button>
        </div>

        {/* Enhanced indicators */}
        <div className="mt-8 flex justify-center gap-3 animate-fade-in">
          {gigs.slice(0, 10).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`rounded-full transition-all duration-300 hover:scale-125 ${
                idx === currentIndex
                  ? "w-8 h-3 bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg shadow-amber-500/50"
                  : isDark
                    ? "w-3 h-3 bg-gray-700 hover:bg-gray-600"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCarousel;
