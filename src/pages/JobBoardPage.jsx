import React, { useMemo, useCallback, useState, useEffect } from "react";
import {
  GigCard,
  SearchBar,
  FilterPanel,
  SortDropdown,
  GigModal,
  FilterTags,
  SkeletonLoader,
  EmptyState,
  ResultsCounter,
  TrendingCategories,
  ScrollToTop,
  HeroSection,
  FeaturedCarousel,
  SkillsShowcase,
  TestimonialsSection,
} from "../components";
import { GIGS_DATA, CATEGORIES } from "../data/gigs";
import {
  applyFilters,
  sortGigs,
  hasActiveFilters,
} from "../utils/filterUtils";
import { updateQueryParams, getQueryParams } from "../utils/urlUtils";
import { useFilters, useDebounce } from "../hooks";

const JobBoardPage = ({ isDark }) => {
  const filters = useFilters();
  const debouncedSearchTerm = useDebounce(filters.searchTerm, 300);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedGig, setSelectedGig] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Handle URL query params on mount
  useEffect(() => {
    const params = getQueryParams();
    filters.updateSearchTerm(params.search);
    filters.setCategories(params.categories);
    filters.updateExperienceLevel(params.experienceLevel);
    filters.updateBudgetRange(params.minBudget, params.maxBudget);
    setSortBy(params.sortBy);
    
    // Simulate initial loading
    setTimeout(() => {
      setIsInitialLoading(false);
    }, 600);
  }, []);

  // Update URL when filters change
  useEffect(() => {
    updateQueryParams(
      {
        searchTerm: debouncedSearchTerm,
        selectedCategories: filters.selectedCategories,
        minBudget: filters.minBudget,
        maxBudget: filters.maxBudget,
        experienceLevel: filters.experienceLevel,
      },
      sortBy
    );
  }, [debouncedSearchTerm, filters.selectedCategories, filters.minBudget, filters.maxBudget, filters.experienceLevel, sortBy]);

  // Apply filters and sorting
  const filteredAndSortedGigs = useMemo(() => {
    setIsLoading(true);
    
    // Simulate network delay for better UX
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    const filtered = applyFilters(GIGS_DATA, {
      searchTerm: debouncedSearchTerm,
      selectedCategories: filters.selectedCategories,
      minBudget: filters.minBudget,
      maxBudget: filters.maxBudget,
      experienceLevel: filters.experienceLevel,
    });

    const sorted = sortGigs(filtered, sortBy);

    return sorted;
  }, [debouncedSearchTerm, filters.selectedCategories, filters.minBudget, filters.maxBudget, filters.experienceLevel, sortBy]);

  const handleCategoryToggle = useCallback((category) => {
    if (category === "__reset__") {
      filters.setCategories([]);
    } else {
      filters.toggleCategory(category);
    }
  }, [filters]);

  const handleTrendingCategoryClick = useCallback((category) => {
    filters.setCategories([category]);
  }, [filters]);

  const handleRemoveCategory = useCallback(
    (category) => {
      filters.toggleCategory(category);
    },
    [filters]
  );

  const handleClearAllFilters = useCallback(() => {
    filters.clearAllFilters();
    setSortBy("newest");
  }, [filters]);

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
      {/* Hero Section */}
      <HeroSection isDark={isDark} />

      {/* Featured Carousel */}
      <FeaturedCarousel gigs={GIGS_DATA} isDark={isDark} />

      {/* Header */}
      <div className={`sticky top-0 z-30 border-b ${
        isDark ? "border-gray-800 bg-gray-900/95" : "border-gray-200 bg-white/95"
      } backdrop-blur-sm`}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="mb-4">
            <h1 className={`text-3xl font-bold ${
              isDark ? "text-gray-100" : "text-gray-900"
            }`}>
              💼 Freelance Gig Marketplace
            </h1>
            <p className={`mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Discover and apply for amazing remote opportunities
            </p>
          </div>
          <SearchBar
            searchTerm={filters.searchTerm}
            onSearchChange={filters.updateSearchTerm}
            isDark={isDark}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Trending Categories */}
        {!debouncedSearchTerm && filters.selectedCategories.length === 0 && (
          <TrendingCategories
            onCategoryClick={handleTrendingCategoryClick}
            isDark={isDark}
          />
        )}

        {/* Active Filters */}
        {hasActiveFilters(filters) && (
          <FilterTags
            filters={filters}
            categories={CATEGORIES}
            onRemoveCategory={handleRemoveCategory}
            onClearAll={handleClearAllFilters}
            isDark={isDark}
          />
        )}

        {/* Results Counter and Sort */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <ResultsCounter
            total={GIGS_DATA.length}
            filtered={filteredAndSortedGigs.length}
            isDark={isDark}
          />
          <div className="w-full md:w-48">
            <SortDropdown
              sortBy={sortBy}
              onSortChange={setSortBy}
              isDark={isDark}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <FilterPanel
              categories={CATEGORIES}
              selectedCategories={filters.selectedCategories}
              onCategoryToggle={handleCategoryToggle}
              experienceLevel={filters.experienceLevel}
              onExperienceLevelChange={filters.updateExperienceLevel}
              minBudget={filters.minBudget}
              maxBudget={filters.maxBudget}
              onBudgetChange={filters.updateBudgetRange}
              isDark={isDark}
            />
          </div>

          {/* Gig Grid */}
          <div className="md:col-span-3">
            {isInitialLoading ? (
              <SkeletonLoader count={6} isDark={isDark} />
            ) : isLoading ? (
              <SkeletonLoader count={6} isDark={isDark} />
            ) : filteredAndSortedGigs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredAndSortedGigs.map((gig) => (
                  <GigCard
                    key={gig.id}
                    gig={gig}
                    onCardClick={setSelectedGig}
                    isDark={isDark}
                  />
                ))}
              </div>
            ) : (
              <EmptyState isDark={isDark} />
            )}
          </div>
        </div>
      </div>

      {/* Gig Detail Modal */}
      {selectedGig && (
        <GigModal
          gig={selectedGig}
          isOpen={!!selectedGig}
          onClose={() => setSelectedGig(null)}
          isDark={isDark}
          allGigs={GIGS_DATA}
        />
      )}

      {/* Scroll to Top Button */}
      <ScrollToTop isDark={isDark} />

      {/* Skills Section */}
      <SkillsShowcase isDark={isDark} />

      {/* Testimonials Section */}
      <TestimonialsSection isDark={isDark} />
    </div>
  );
};

export default JobBoardPage;
