# Freelance Gig Marketplace - Modern React SPA

A production-ready, fully-featured React single-page application for browsing and applying to freelance gigs. Built with React, Tailwind CSS, and modern best practices.

## 🎯 Features

### Core Features
- **30+ Realistic Gigs** - Mock data with Indian freelance market context
- **Smart Search** - Debounced case-insensitive search across titles, descriptions, and companies
- **Multi-Category Filter** - Checkbox filtering with "Reset Categories" option
- **Budget Range Filter** - Min/max validation with error handling
- **Experience Level Filter** - Radio buttons (All/Beginner/Intermediate/Expert)
- **Smart Sorting** - Sort by newest, oldest, highest, or lowest budget
- **Responsive Grid** - 1 column mobile, 2 tablet, 3 desktop with smooth hover effects

### Advanced Features
- **Dark/Light Theme** - Toggle with localStorage persistence
- **Saved Jobs** - Bookmark gigs with localStorage sync
- **Gig Detail Modal** - Full descriptions with smooth animations (ESC to close)
- **Active Filter Tags** - Removable filter indicators with clear all button
- **Results Counter** - Shows "X of Y gigs" dynamically
- **Trending Categories** - Horizontal scroll section with smooth navigation
- **Skeleton Loaders** - 600ms loading states for better UX
- **Empty States** - Friendly illustrations when no gigs found
- **URL Query Sync** - Shareable filter states via URL parameters
- **Scroll-to-Top** - Floating button appears after scrolling
- **Keyboard Navigation** - ESC to close modal
- **Performance Optimized** - useMemo and useCallback throughout

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── GigCard.jsx       # Individual gig display card
│   ├── SearchBar.jsx     # Debounced search input
│   ├── FilterPanel.jsx   # Category, budget, experience filters
│   ├── SortDropdown.jsx  # Sort options selector
│   ├── GigModal.jsx      # Full-screen gig details modal
│   ├── FilterTags.jsx    # Active filter indicators
│   ├── SkeletonLoader.jsx# Loading state cards
│   ├── EmptyState.jsx    # No results message
│   ├── ResultsCounter.jsx# Gigs count display
│   ├── TrendingCategories.jsx # Scrollable trending section
│   ├── ScrollToTop.jsx   # Floating back-to-top button
│   └── index.js          # Component exports
├── pages/
│   └── JobBoardPage.jsx  # Main job board container
├── data/
│   └── gigs.js           # 30 mock gigs + categories
├── hooks/
│   ├── useFilters.js     # Filter state management
│   ├── useDebounce.js    # Debounce hook
│   ├── useLocalStorage.js # localStorage integration
│   ├── useTheme.js       # Dark/light theme toggle
│   └── index.js          # Hook exports
├── utils/
│   ├── filterUtils.js    # Filtering & sorting logic
│   ├── formatUtils.js    # Budget & text formatting
│   ├── dateUtils.js      # Date formatting (relative time)
│   └── urlUtils.js       # URL query parameter sync
├── App.jsx               # Root component with theme toggle
├── main.jsx              # React DOM entry point
└── index.css             # Tailwind + custom styles
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd freelance-gig-marketplace

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build locally
npm run preview
```

## 🎨 Design Features

### Mobile-First Responsive Design
- **Mobile**: 1-column grid, stacked filters
- **Tablet**: 2-column grid, sidebar filters
- **Desktop**: 3-column grid, permanent filter sidebar

### Visual Polish
- Smooth hover elevation effects on cards
- Color-coded badges (experience level)
- Gradient budget bars on each card
- Animated filter transitions
- Micro-interactions on buttons
- Dark mode with proper contrast

### Accessibility
- Semantic HTML structure
- ARIA labels on buttons
- Keyboard navigation (ESC to close modal)
- Focus visible indicators
- Color contrast compliance

## 🔧 Key Technologies

| Technology | Purpose | Version |
|-----------|---------|---------|
| React | UI library | 18.2.0 |
| Vite | Build tool | 4.4.11 |
| Tailwind CSS | Styling | 3.3.5 |
| React Hooks | State management | Built-in |

## 💾 Data Structure

### Gig Object
```javascript
{
  id: 1,
  title: "E-commerce Website Development",
  category: "Web Development",
  budget: 45000,              // in INR
  experienceLevel: "Expert",
  description: "...",
  clientName: "TechStartup India",
  location: "Bangalore",
  remote: true,
  postedDate: Date,
  applicants: 12,
  skills: ["React", "Node.js", "MongoDB"]
}
```

## 🎯 Core Hooks

### useFilters()
Manages all filter states with callbacks:
- `updateSearchTerm(term)`
- `toggleCategory(category)`
- `setCategories(categories)`
- `updateBudgetRange(min, max)`
- `updateExperienceLevel(level)`
- `clearAllFilters()`

### useDebounce(value, delay)
Returns debounced value after delay (default 300ms)

### useLocalStorage(key, initialValue)
Persists data to browser localStorage with error handling

### useTheme()
Manages dark/light mode with system preference detection

## 📊 Filtering Logic

The app applies filters in sequence:
1. Search filter (case-insensitive across multiple fields)
2. Category filter (matches any selected category)
3. Budget range (validates min < max)
4. Experience level (single selection)
5. Sorting applied to results

Results update in real-time with 300ms debounce on search.

## 🌐 URL Query Sync

Filters are synced to URL as query parameters for shareability:

```
?search=react&categories=Web%20Development,UI/UX%20Design&minBudget=20000&maxBudget=50000&experienceLevel=Intermediate&sortBy=highest-budget
```

Users can copy the URL to share filtered results.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (1 column grid)
- **Tablet**: 768px - 1024px (2 column grid)
- **Desktop**: > 1024px (3 column grid)

## 🔐 Best Practices Implemented

✅ Functional components with hooks
✅ Custom hooks for reusability
✅ Memoization (useMemo, useCallback) for performance
✅ Semantic HTML
✅ Mobile-first CSS
✅ Error handling (budget validation)
✅ Accessibility considerations
✅ Clean code with meaningful names
✅ DRY (Don't Repeat Yourself)
✅ Separation of concerns

## 🚀 Deployment Guide

### Deploy on Vercel (Recommended)

#### Option 1: Via GitHub

1. Push code to GitHub repository
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"

#### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Link to existing project (next deployments)
vercel --prod
```

#### Option 3: Drag & Drop

1. Build the project: `npm run build`
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag the `dist` folder into the upload area
4. Done! Get instant URL

### Deploy on Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# For production
netlify deploy --prod
```

Or connect your GitHub repo:
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Select your repository
4. Default settings work (auto-detects Vite)
5. Deploy!

### Environment Variables

Create `.env.local` (not committed):
```
VITE_API_URL=your_api_url_here
VITE_APP_NAME=Freelance Gig Marketplace
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📝 Git Commit Guide

Recommended commit structure:

```bash
# Feature commits
git commit -m "feat: Add gig detail modal with smooth animations"
git commit -m "feat: Implement trending categories horizontal scroll"

# Bug fixes
git commit -m "fix: Budget validation error message not showing"
git commit -m "fix: Dark mode not persisting on page reload"

# Improvements
git commit -m "refactor: Extract filter logic to custom hook"
git commit -m "perf: Add memoization to GigCard component"

# Style/documentation
git commit -m "style: Format code with Prettier"
git commit -m "docs: Add deployment guide to README"
```

### Suggested Workflow

```bash
# Create feature branch
git checkout -b feature/add-saved-jobs

# Make changes and commit
git add .
git commit -m "feat: Add saved jobs with localStorage"

# Push to remote
git push origin feature/add-saved-jobs

# Create Pull Request on GitHub
# Merge to main after review

# Local cleanup
git checkout main
git pull origin main
git branch -d feature/add-saved-jobs
```

## 🧪 Testing (Future Enhancement)

```bash
# Add Vitest for unit testing
npm install -D vitest @testing-library/react

# Run tests
npm run test
```

## 📚 Component API Reference

### GigCard
```jsx
<GigCard
  gig={gigObject}
  onCardClick={(gig) => console.log(gig)}
  isDark={boolean}
/>
```

### SearchBar
```jsx
<SearchBar
  searchTerm={string}
  onSearchChange={(term) => {}}
  isDark={boolean}
/>
```

### FilterPanel
```jsx
<FilterPanel
  categories={[string]}
  selectedCategories={[string]}
  onCategoryToggle={(cat) => {}}
  experienceLevel="All"
  onExperienceLevelChange={(level) => {}}
  minBudget={string}
  maxBudget={string}
  onBudgetChange={(min, max) => {}}
  isDark={boolean}
/>
```

### GigModal
```jsx
<GigModal
  gig={gigObject}
  isOpen={boolean}
  onClose={() => {}}
  isDark={boolean}
/>
```

## 🎓 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Web Accessibility (a11y)](https://www.w3.org/WAI/fundamentals/)

## 🐛 Known Limitations

- Mock data only (no backend integration)
- No real authentication
- No actual job application functionality
- No email notifications

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication & profiles
- [ ] Real job applications with messaging
- [ ] Job alerts and notifications
- [ ] Advanced analytics dashboard
- [ ] Video interviews support
- [ ] Payment integration
- [ ] Review & ratings system
- [ ] Job recommendations algorithm
- [ ] Advanced filters (skills, time zone, etc.)
- [ ] Mobile app version (React Native)

## 📄 License

MIT License - feel free to use for personal and commercial projects

## 🤝 Contributing

Contributions welcome! Follow the commit guide above and create detailed pull requests.

## 📧 Support

For issues or questions, create an issue on GitHub or contact the maintainers.

---

**Built with ❤️ for the freelance community**

Last Updated: March 12, 2026
Version: 1.0.0
