import React, { useCallback } from "react";
import { validateBudgetRange } from "../utils/filterUtils";

const FilterPanel = ({
  categories,
  selectedCategories,
  onCategoryToggle,
  experienceLevel,
  onExperienceLevelChange,
  minBudget,
  maxBudget,
  onBudgetChange,
  isDark,
}) => {
  const [budgetError, setBudgetError] = React.useState("");

  const handleBudgetChange = useCallback(
    (field, value) => {
      const newMin = field === "min" ? value : minBudget;
      const newMax = field === "max" ? value : maxBudget;

      const validation = validateBudgetRange(newMin, newMax);
      setBudgetError(validation.error || "");

      onBudgetChange(newMin, newMax);
    },
    [minBudget, maxBudget, onBudgetChange]
  );

  const bgClass = isDark ? "bg-gray-800" : "bg-white";
  const textClass = isDark ? "text-gray-100" : "text-gray-900";
  const labelClass = isDark ? "text-gray-300" : "text-gray-700";
  const borderClass = isDark ? "border-gray-700" : "border-gray-200";

  return (
    <div className={`rounded-lg border ${borderClass} p-4 ${bgClass}`}>
      {/* Experience Level Filter */}
      <div className="border-b border-gray-200 pb-4 dark:border-gray-700">
        <h3 className={`mb-3 font-semibold ${textClass}`}>Experience Level</h3>
        <div className="space-y-2">
          {["All", "Beginner", "Intermediate", "Expert"].map((level) => (
            <label
              key={level}
              className={`flex items-center cursor-pointer transition-colors ${
                isDark
                  ? "hover:bg-gray-700/50"
                  : "hover:bg-gray-100"
              } p-2 rounded`}
            >
              <input
                type="radio"
                name="experience"
                value={level}
                checked={experienceLevel === level}
                onChange={(e) => onExperienceLevelChange(e.target.value)}
                className="h-4 w-4 text-blue-600 cursor-pointer"
              />
              <span className={`ml-3 text-sm ${labelClass}`}>{level}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget Range Filter */}
      <div className="border-b border-gray-200 py-4 dark:border-gray-700">
        <h3 className={`mb-3 font-semibold ${textClass}`}>Budget Range (₹)</h3>
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="flex-1">
              <input
                type="number"
                placeholder="Min"
                value={minBudget}
                onChange={(e) => handleBudgetChange("min", e.target.value)}
                className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  isDark
                    ? "border-gray-600 bg-gray-700 text-gray-100 focus:ring-blue-500/30"
                    : "border-gray-300 bg-gray-50 text-gray-900 focus:ring-blue-500/30"
                }`}
              />
            </div>
            <div className="flex-1">
              <input
                type="number"
                placeholder="Max"
                value={maxBudget}
                onChange={(e) => handleBudgetChange("max", e.target.value)}
                className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  isDark
                    ? "border-gray-600 bg-gray-700 text-gray-100 focus:ring-blue-500/30"
                    : "border-gray-300 bg-gray-50 text-gray-900 focus:ring-blue-500/30"
                }`}
              />
            </div>
          </div>
          {budgetError && (
            <p className="text-xs text-red-500">⚠️ {budgetError}</p>
          )}
          {(minBudget || maxBudget) && !budgetError && (
            <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              ₹{minBudget || "0"} - ₹{maxBudget || "∞"}
            </p>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="pt-4">
        <h3 className={`mb-3 font-semibold ${textClass}`}>Categories</h3>
        <div className="max-h-64 space-y-2 overflow-y-auto">
          {categories.map((category) => (
            <label
              key={category}
              className={`flex items-center cursor-pointer transition-colors ${
                isDark
                  ? "hover:bg-gray-700/50"
                  : "hover:bg-gray-100"
              } p-2 rounded`}
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => onCategoryToggle(category)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 cursor-pointer"
              />
              <span className={`ml-3 text-sm ${labelClass}`}>{category}</span>
              <span className={`ml-auto text-xs ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}>
                {/* Optional: Add count logic here */}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Categories */}
      {selectedCategories.length > 0 && (
        <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
          <button
            onClick={() => onCategoryToggle("__reset__")}
            className={`w-full rounded px-3 py-2 text-sm font-medium transition-colors ${
              isDark
                ? "bg-gray-700 text-gray-100 hover:bg-gray-600"
                : "bg-gray-100 text-gray-900 hover:bg-gray-200"
            }`}
          >
            Reset Categories
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
