# Project Architecture & Development Guide

## Overview

This is a production-grade React SPA for freelance job browsing built with modern best practices. All state management uses React hooks with zero external dependencies for UI components.

## Key Decisions & Rationale

### 1. State Management
- **Chosen**: React Hooks (useState, useCallback, useMemo, useEffect)
- **Why**: Functional components with hooks are modern React standard
- **Scalability**: Custom hooks (useFilters, useDebounce) keep code DRY

### 2. Styling
- **Chosen**: Tailwind CSS (utility-first)
- **Why**: No UI library = full design control + smaller bundle
- **Dark Mode**: Implemented with CSS class strategy
- **Responsive**: Mobile-first with Tailwind breakpoints (md:, lg:)

### 3. Build Tool
- **Chosen**: Vite
- **Why**: Lightning-fast HMR, optimized builds, minimal config needed
- **Performance**: Code splitting via rollup configuration

### 4. Data Persistence
- **localStorage**: For theme preference and saved jobs
- **URL Query Params**: For filter state sharing
- **No Backend**: All data mocked locally for demo purposes

## Component Hierarchy

```
App (theme toggle)
├── JobBoardPage (main container)
│   ├── SearchBar (input field)
│   ├── TrendingCategories (horizontal scroll)
│   ├── FilterTags (active filters display)
│   ├── ResultsCounter (stats)
│   ├── Layout: 2 column
│   │   ├── FilterPanel (left sidebar)
│   │   │   ├── Experience Level (radio buttons)
│   │   │   ├── Budget Range (inputs)
│   │   │   └── Categories (checkboxes)
│   │   └── Gig Grid (right content)
│   │       ├── SkeletonLoader (loading state)
│   │       ├── GigCard[] (3-column grid)
│   │       │   └── onCardClick → Modal
│   │       └── EmptyState (no results)
│   ├── GigModal (detail view)
│   └── ScrollToTop (floating button)
```

## Data Flow

```
1. User Input (search, filter, sort)
   ↓
2. Update hooks (useFilters setState)
   ↓
3. Debounce (useDebounce for search)
   ↓
4. applyFilters() utility function
   ↓
5. sortGigs() utility function
   ↓
6. useMemo re-calculates and memoizes results
   ↓
7. Components re-render only when deps change
   ↓
8. updateQueryParams() syncs to URL
   ↓
9. localStorage updates (savedGigs, theme)
```

## Performance Optimizations

### Memoization
- `useMemo` for filtered/sorted gig list calculation
- `useCallback` for event handlers to prevent child re-renders

### Code Splitting
- Vite auto-splits vendor (React) and app code
- Lazy loading possible with React.lazy() in future

### Debouncing
- Search debounced at 300ms via custom hook
- Prevents excessive filter calculations

### Rendering
- SkeletonLoader simulates 300-600ms load for UX
- Conditional rendering (isLoading, isEmpty checks)

## Accessibility Features

1. **Semantic HTML**: Using proper tags (button, select, input)
2. **ARIA Labels**: aria-label on icon buttons, titles on hovers
3. **Focus Management**: Focus visible states on interactive elements
4. **Keyboard Navigation**: ESC key closes modal
5. **Color Contrast**: WCAG AA compliant color ratios
6. **Screen Readers**: Proper heading hierarchy and alt text

## Error Handling

### Form Validation
- Budget range: validates max >= min
- Shows inline error messages
- Prevents invalid states

### Edge Cases
- Empty search results → EmptyState component
- No filters selected → shows all gigs
- Modal close on backdrop click + ESC key
- Body scroll prevented when modal open

## Testing Strategy (When Implemented)

```javascript
// Example test structure
describe('useFilters', () => {
  test('should toggle category', () => {});
  test('should clear all filters', () => {});
})

describe('filterUtils', () => {
  test('searchGigs returns case-insensitive matches', () => {});
  test('filterByBudgetRange validates min < max', () => {});
})
```

## File Size Analysis

| File | Size | Purpose |
|------|------|---------|
| App.jsx | ~2KB | Root component |
| JobBoardPage.jsx | ~5KB | Main page logic |
| GigCard.jsx | ~3KB | Gig display |
| GigModal.jsx | ~4KB | Detail modal |
| FilterPanel.jsx | ~4KB | Filter controls |
| All hooks | ~3KB | State management |
| All utils | ~3KB | Business logic |
| **Total** | **~24KB** | Before compression |

## Deployment Checklist

- [ ] Environment variables set in .env.local
- [ ] `npm run build` produces no errors
- [ ] `npm run preview` works without issues
- [ ] All filters and search functional
- [ ] Dark/light mode toggle works
- [ ] Modal animations smooth on target device
- [ ] Mobile responsive tested on actual devices
- [ ] Accessibility tested with keyboard navigation
- [ ] Performance < 2s Largest Contentful Paint (LCP)

## Future Architecture Improvements

### When Adding Backend
1. Create API client: `src/api/client.js`
2. Create fetch hooks: `useGigs()`, `useApplications()`
3. Add error boundary component
4. Implement caching strategy (React Query/SWR)
5. Add loading and error states to hooks

### When Adding Complex State
1. Consider Context API for global state
2. Current hooks sufficient for single-page app
3. Redux only if: multiple async requests, complex interactions

### When Scaling Features
1. Split JobBoardPage into smaller components
2. Extract common patterns into custom hooks
3. Add route-based code splitting with React Router
4. Implement error boundaries for failover UI

## Common Patterns Used

### Pattern 1: Custom Hooks for Logic
```javascript
const filters = useFilters();
// Reusable, testable, composable
```

### Pattern 2: Memoized Computations
```javascript
const results = useMemo(() => {
  return expensiveOperation(deps);
}, [deps]);
```

### Pattern 3: Callback Optimization
```javascript
const handleClick = useCallback(() => {
  setAction(value);
}, [value]);
```

### Pattern 4: URL Sync for Shareable State
```javascript
updateQueryParams(state);
// User can share URL with exact same filters
```

## Debug Tips

Enable React DevTools:
- Install React Developer Tools browser extension
- Check component tree and prop values
- Use Profiler tab to find re-render issues

Check localStorage:
```javascript
// In browser console
localStorage.getItem('savedGigs')
localStorage.getItem('theme-preference')
```

Monitor Performance:
```javascript
console.time('filterOperation');
// ... code ...
console.timeEnd('filterOperation');
```

## Development Workflow

```bash
# 1. Start dev server
npm run dev

# 2. Make code changes (hot reload)
# 3. Test in browser (http://localhost:3000)
# 4. Check console for errors/warnings
# 5. Use React DevTools for debugging
# 6. Run tests (future)
npm run test

# 7. Build and preview
npm run build
npm run preview

# 8. Commit with conventional commits
git add .
git commit -m "feat(component): description"
git push origin feature/branch-name
```

---

**Last Updated**: March 2026
**React Version**: 18.2+
**Vite Version**: 4.4+
