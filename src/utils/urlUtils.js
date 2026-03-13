/**
 * URL query utilities for syncing filters to URL
 */

export const getQueryParams = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    search: params.get("search") || "",
    categories: params.get("categories")?.split(",").filter(Boolean) || [],
    minBudget: params.get("minBudget") || "",
    maxBudget: params.get("maxBudget") || "",
    experienceLevel: params.get("experienceLevel") || "All",
    sortBy: params.get("sortBy") || "newest",
  };
};

export const updateQueryParams = (filters, sortBy) => {
  const params = new URLSearchParams();

  if (filters.searchTerm) params.set("search", filters.searchTerm);
  if (filters.selectedCategories?.length > 0) {
    params.set("categories", filters.selectedCategories.join(","));
  }
  if (filters.minBudget) params.set("minBudget", filters.minBudget);
  if (filters.maxBudget) params.set("maxBudget", filters.maxBudget);
  if (filters.experienceLevel && filters.experienceLevel !== "All") {
    params.set("experienceLevel", filters.experienceLevel);
  }
  if (sortBy && sortBy !== "newest") params.set("sortBy", sortBy);

  const queryString = params.toString();
  const newUrl = queryString
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname;
  window.history.replaceState(null, "", newUrl);
};
