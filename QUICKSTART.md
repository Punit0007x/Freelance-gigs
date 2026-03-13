# Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will open at **http://localhost:3000** automatically!

## 📱 What You Get

- **30+ Realistic Gigs** - Indian freelance market data
- **Full Search** - Real-time case-insensitive search with debouncing
- **Smart Filters** - Category, budget, and experience level filtering
- **Sorting** - Sort by newest, oldest, highest, or lowest budget
- **Dark Mode** - Toggle between light and dark themes
- **Saved Gigs** - Bookmark your favorite opportunities
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Smooth Animations** - Polished hover effects and transitions

## 🎯 Try These Features

1. **Search**: Type "React" in the search bar (notice the 300ms debouncing)
2. **Filter**: Select multiple categories on the left sidebar
3. **Sort**: Change the sort order from newest to highest budget
4. **Budget**: Set a min/max budget range (watch validation)
5. **Modal**: Click any gig card to see full details
6. **Save**: Click the bookmark icon to save gigs
7. **Dark Mode**: Toggle the theme in the top-right corner
8. **URL Sync**: Notice the URL changes as you filter (shareable!)

## 🛠️ Common Commands

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build optimized version
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Check for linting errors
npm run format       # Format code with Prettier
```

## 📚 Project Structure

```
src/
├── components/     # React components (SearchBar, FilterPanel, etc.)
├── pages/          # Full page components (JobBoardPage)
├── hooks/          # Custom React hooks (useFilters, useDebounce, etc.)
├── utils/          # Helper functions (filterUtils, formatUtils, etc.)
├── data/           # Mock data (gigs.js with 30 realistic jobs)
├── App.jsx         # Root component with theme toggle
├── main.jsx        # React entry point
└── index.css       # Tailwind CSS setup
```

## 🎨 Key Features Explained

### Real-Time Search
Search is **debounced by 300ms** to avoid excessive filtering:
- Type anywhere in title, description, or client name
- Case-insensitive matching
- Clear button appears when typing

### Smart Filtering
Apply multiple filters simultaneously:
- **Categories**: Select multiple categories
- **Budget Range**: Set min and max (with validation)
- **Experience Level**: Choose All, Beginner, Intermediate, or Expert

### Sorted Results
View results in different orders:
- 📅 **Newest First** - Recently posted gigs
- 📅 **Oldest First** - Earlier postings
- 💰 **Highest Budget** - Premium opportunities
- 💰 **Lowest Budget** - Affordable tasks

### Dark/Light Mode
Theme preference is **saved automatically** to localStorage

### Saved Gigs
Bookmark gigs with the **bookmark icon** (saved to localStorage)

## 🔗 URL Sharing

All your filters are synced to the URL! Copy-paste to share:

```
http://localhost:3000/?search=react&categories=Web%20Development&minBudget=20000&experienceLevel=Intermediate
```

Someone can open this URL and see your **exact same filtered view** ✨

## 📊 Mock Data

The app comes with **30 realistic freelance gigs**:
- Various categories (Web Dev, UI/UX, Content, etc.)
- Budget: ₹5,000 - ₹50,000 (Indian market)
- Different experience levels
- Mix of remote and on-site locations

## ❓ FAQ

**Q: Can I add more gigs?**
A: Edit `src/data/gigs.js` and add more objects to the `GIGS_DATA` array.

**Q: How do I change the default sort?**
A: In `JobBoardPage.jsx`, change `const [sortBy, setSortBy] = useState("newest")` to any other value.

**Q: Where is the backend?**
A: This is a **frontend-only demo**. To add backend:
1. Create API endpoints
2. Replace mock data with API calls
3. Use `useEffect` to fetch data
4. Handle loading/error states

**Q: Can I deploy this?**
A: Yes! See [README.md](README.md) for deployment guides on Vercel, Netlify, or GitHub Pages.

## 🚀 Next Steps

1. **Explore the UI** - Click around, try all filters
2. **Read the Code** - Comments explain complex logic
3. **Customize** - Change colors, add more data, modify layout
4. **Deploy** - Push to GitHub and deploy on Vercel (free!)
5. **Build Backend** - Connect to real job listings API

## 💡 Tips

- Use React DevTools browser extension for debugging
- Check browser console (F12) for any warnings
- Use Vite's built-in HMR: code changes auto-reload!
- Dark mode preference saved even after closing browser

## 🎓 Learning Resources

- [React Hooks Guide](https://react.dev/reference/react)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

---

**Have fun building! 🚀**

Need help? Check README.md for detailed documentation.
