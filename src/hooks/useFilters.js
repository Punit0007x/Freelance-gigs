import { useState, useCallback } from "react";
import { updateQueryParams } from "../utils/urlUtils";

const useFilters = (initialFilters = {}) => {
  const [filters, setFilters] = useState({
    searchTerm: initialFilters.searchTerm || "",
    selectedCategories: initialFilters.selectedCategories || [],
    minBudget: initialFilters.minBudget || "",
    maxBudget: initialFilters.maxBudget || "",
    experienceLevel: initialFilters.experienceLevel || "All",
  });

  const updateSearchTerm = useCallback((searchTerm) => {
    setFilters((prev) => ({ ...prev, searchTerm }));
  }, []);

  const toggleCategory = useCallback((category) => {
    setFilters((prev) => {
      const categories = prev.selectedCategories.includes(category)
        ? prev.selectedCategories.filter((c) => c !== category)
        : [...prev.selectedCategories, category];
      return { ...prev, selectedCategories: categories };
    });
  }, []);

  const setCategories = useCallback((categories) => {
    setFilters((prev) => ({ ...prev, selectedCategories: categories }));
  }, []);

  const updateBudgetRange = useCallback((minBudget, maxBudget) => {
    setFilters((prev) => ({ ...prev, minBudget, maxBudget }));
  }, []);

  const updateExperienceLevel = useCallback((level) => {
    setFilters((prev) => ({ ...prev, experienceLevel: level }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilters({
      searchTerm: "",
      selectedCategories: [],
      minBudget: "",
      maxBudget: "",
      experienceLevel: "All",
    });
  }, []);

  return {
    ...filters,
    updateSearchTerm,
    toggleCategory,
    setCategories,
    updateBudgetRange,
    updateExperienceLevel,
    clearAllFilters,
  };
};

export default useFilters;
