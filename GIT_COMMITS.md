# Git Commit Guidelines

## Commit Types

Using Conventional Commits format for clarity and automated changelog generation.

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, semicolons, etc.)
- **refactor**: Code refactoring without changing functionality
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Build process, dependencies, tooling

### Examples

#### Features
```bash
git commit -m "feat(filter): Add budget range validation with error messages"
git commit -m "feat(modal): Implement gig detail modal with ESC key support"
git commit -m "feat(theme): Add dark/light mode toggle with localStorage persistence"
git commit -m "feat(search): Implement 300ms debounced search across all fields"
```

#### Bug Fixes
```bash
git commit -m "fix(filter): Prevent max budget < min budget validation error"
git commit -m "fix(modal): Fix body scroll overflow when modal is open"
git commit -m "fix(theme): Resolve theme not persisting on page reload"
```

#### Performance
```bash
git commit -m "perf(gig-card): Add useMemo to prevent unnecessary re-renders"
git commit -m "perf(filter): Optimize filter state updates with useCallback"
```

#### Refactoring
```bash
git commit -m "refactor(filters): Extract filter logic to custom useFilters hook"
git commit -m "refactor(utils): Consolidate date formatting functions"
```

## Commit Best Practices

1. **Atomic Commits**: One logical change per commit
2. **Clear Messages**: Use present tense ("Add feature" not "Added feature")
3. **Reference Issues**: Include issue numbers when applicable
4. **Meaningful Scope**: Use folder/feature names in parentheses
5. **Detailed Body**: Explain why, not what (for complex changes)

## Branching Strategy

### Branch Naming Convention
```
<type>/<feature-name>

Examples:
feature/add-saved-jobs
fix/budget-validation
docs/update-readme
```

### Main Branches
- `main` - Production-ready code
- `develop` - Integration branch for features

### Feature Workflow

```bash
# 1. Start from main
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/add-trending-categories

# 3. Make changes
# ... make your changes ...

# 4. Commit with meaningful messages
git add .
git commit -m "feat(trending): Add horizontal scrolling trending categories"

# 5. Push to remote
git push origin feature/add-trending-categories

# 6. Create Pull Request on GitHub
# - Write clear PR description
# - Link related issues
# - Request review

# 7. After approval, merge and cleanup
git checkout main
git pull origin main
git merge feature/add-trending-categories
git push origin main
git branch -d feature/add-trending-categories
```

## Pull Request Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issue
Closes #123

## Testing
How to test these changes:
1. Step one
2. Step two

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass (if applicable)
```

## Commits in This Project

### Initial Setup
```bash
git commit -m "init: Initialize React + Vite + Tailwind project"
git commit -m "feat: Create project folder structure and base configuration"
```

### Data & Utilities
```bash
git commit -m "feat(data): Add 30 realistic Indian market gigs mock data"
git commit -m "feat(utils): Implement filter, sort, and validation utilities"
git commit -m "feat(utils): Add date and format formatting helpers"
git commit -m "feat(utils): Add URL query parameter sync utilities"
```

### Hooks
```bash
git commit -m "feat(hooks): Create useFilters custom hook for state management"
git commit -m "feat(hooks): Create useDebounce hook for search optimization"
git commit -m "feat(hooks): Create useLocalStorage hook for persistence"
git commit -m "feat(hooks): Create useTheme hook for dark/light mode"
```

### Components
```bash
git commit -m "feat(components): Create GigCard component with hover effects"
git commit -m "feat(components): Create SearchBar with debounced input"
git commit -m "feat(components): Create FilterPanel with category/budget/level filters"
git commit -m "feat(components): Create SortDropdown component"
git commit -m "feat(components): Create GigModal with smooth animations"
git commit -m "feat(components): Create FilterTags for active filter display"
git commit -m "feat(components): Create SkeletonLoader for loading states"
git commit -m "feat(components): Create EmptyState for no results"
git commit -m "feat(components): Create ResultsCounter display"
git commit -m "feat(components): Create TrendingCategories scroll section"
git commit -m "feat(components): Create ScrollToTop floating button"
```

### Pages & App
```bash
git commit -m "feat(pages): Create JobBoardPage with full filtering logic"
git commit -m "feat(app): Create App root component with theme toggle"
git commit -m "feat(styles): Add Tailwind CSS configuration and custom utilities"
```

### Configuration
```bash
git commit -m "chore: Add Vite configuration with React plugin"
git commit -m "chore: Configure Tailwind CSS with dark mode support"
git commit -m "chore: Add PostCSS configuration for Tailwind"
git commit -m "chore: Set up package.json with dependencies and scripts"
```

### Documentation
```bash
git commit -m "docs: Add comprehensive README with deployment guide"
git commit -m "docs: Add git commit guidelines and workflow"
```

## Useful Git Commands

```bash
# View commit history
git log --oneline -10

# View changes in a specific file
git log -p src/components/GigCard.jsx

# Amend last commit
git commit --amend --no-edit

# Revert a commit
git revert <commit-hash>

# Stash changes temporarily
git stash
git stash pop

# Interactive rebase (clean up commits before PR)
git rebase -i HEAD~5

# Check status
git status

# View diff
git diff

# Stage specific files
git add src/components/
git add src/utils/filterUtils.js
```

---

Follow these guidelines to maintain clean, organized commit history!
