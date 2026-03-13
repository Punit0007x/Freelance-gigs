/**
 * Filter utilities for gig listing
 * Handle search, category filtering, budget filtering, and experience filtering
 */

export const searchGigs = (gigs, searchTerm) => {
  if (!searchTerm.trim()) return gigs;

  const lowerSearchTerm = searchTerm.toLowerCase();

  return gigs.filter(
    (gig) =>
      gig.title.toLowerCase().includes(lowerSearchTerm) ||
      gig.description.toLowerCase().includes(lowerSearchTerm) ||
      gig.category.toLowerCase().includes(lowerSearchTerm) ||
      gig.clientName.toLowerCase().includes(lowerSearchTerm)
  );
};

export const filterByCategories = (gigs, selectedCategories) => {
  if (!selectedCategories || selectedCategories.length === 0) return gigs;

  return gigs.filter((gig) => selectedCategories.includes(gig.category));
};

export const filterByBudgetRange = (gigs, minBudget, maxBudget) => {
  return gigs.filter((gig) => {
    const min = minBudget ? parseInt(minBudget) : 0;
    const max = maxBudget ? parseInt(maxBudget) : Infinity;
    return gig.budget >= min && gig.budget <= max;
  });
};

export const filterByExperienceLevel = (gigs, experienceLevel) => {
  if (!experienceLevel || experienceLevel === "All") return gigs;

  return gigs.filter((gig) => gig.experienceLevel === experienceLevel);
};

/**
 * Apply all filters in sequence
 */
export const applyFilters = (
  gigs,
  filters
) => {
  let filtered = [...gigs];

  // Apply search filter
  if (filters.searchTerm) {
    filtered = searchGigs(filtered, filters.searchTerm);
  }

  // Apply category filter
  if (filters.selectedCategories && filters.selectedCategories.length > 0) {
    filtered = filterByCategories(filtered, filters.selectedCategories);
  }

  // Apply budget filter
  filtered = filterByBudgetRange(
    filtered,
    filters.minBudget,
    filters.maxBudget
  );

  // Apply experience level filter
  if (filters.experienceLevel && filters.experienceLevel !== "All") {
    filtered = filterByExperienceLevel(filtered, filters.experienceLevel);
  }

  return filtered;
};

/**
 * Sort gigs based on sortType
 */
export const sortGigs = (gigs, sortType) => {
  const sortedGigs = [...gigs];

  switch (sortType) {
    case "newest":
      sortedGigs.sort(
        (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
      );
      break;
    case "oldest":
      sortedGigs.sort(
        (a, b) => new Date(a.postedDate) - new Date(b.postedDate)
      );
      break;
    case "highest-budget":
      sortedGigs.sort((a, b) => b.budget - a.budget);
      break;
    case "lowest-budget":
      sortedGigs.sort((a, b) => a.budget - b.budget);
      break;
    default:
      break;
  }

  return sortedGigs;
};

/**
 * Check if any filters are active
 */
export const hasActiveFilters = (filters) => {
  return (
    filters.searchTerm ||
    (filters.selectedCategories && filters.selectedCategories.length > 0) ||
    filters.minBudget ||
    filters.maxBudget ||
    (filters.experienceLevel && filters.experienceLevel !== "All")
  );
};

/**
 * Validate budget range
 */
export const validateBudgetRange = (minBudget, maxBudget) => {
  if (!minBudget && !maxBudget) return { valid: true };
  if (!minBudget) return { valid: true };
  if (!maxBudget) return { valid: true };

  const min = parseInt(minBudget);
  const max = parseInt(maxBudget);

  if (max < min) {
    return {
      valid: false,
      error: "Maximum budget cannot be less than minimum budget",
    };
  }

  return { valid: true };
};
