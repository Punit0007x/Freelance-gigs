import React from "react";

const FilterTags = ({
  filters,
  categories,
  onRemoveCategory,
  onClearAll,
  isDark,
}) => {
  const activeTags = [];

  // Build active filter tags
  if (filters.searchTerm) {
    activeTags.push({
      id: "search",
      label: `Search: "${filters.searchTerm}"`,
      removable: true,
    });
  }

  filters.selectedCategories?.forEach((category) => {
    activeTags.push({
      id: `cat-${category}`,
      label: category,
      removable: true,
      onRemove: () => onRemoveCategory(category),
    });
  });

  if (filters.minBudget || filters.maxBudget) {
    activeTags.push({
      id: "budget",
      label: `Budget: ₹${filters.minBudget || "0"}-${filters.maxBudget || "∞"}`,
      removable: false,
    });
  }

  if (filters.experienceLevel && filters.experienceLevel !== "All") {
    activeTags.push({
      id: "exp",
      label: `${filters.experienceLevel} Level`,
      removable: false,
    });
  }

  if (activeTags.length === 0) return null;

  return (
    <div className={`mb-4 rounded-lg border ${
      isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"
    } p-4`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`text-sm font-semibold ${
          isDark ? "text-gray-400" : "text-gray-600"
        }`}>
          Active Filters:
        </span>
        {activeTags.map((tag) => (
          <div
            key={tag.id}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
              isDark
                ? "bg-blue-900/30 text-blue-300"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            {tag.label}
            {tag.removable && tag.onRemove && (
              <button
                onClick={tag.onRemove}
                className="ml-1 hover:opacity-70"
                title="Remove this filter"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        {/* Clear All Button */}
        {activeTags.length > 0 && (
          <button
            onClick={onClearAll}
            className={`ml-auto text-xs font-semibold transition-colors ${
              isDark
                ? "text-gray-400 hover:text-gray-200"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Clear All ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterTags;
