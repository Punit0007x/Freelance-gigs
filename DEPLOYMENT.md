# 🚀 Deployment Guide

Complete step-by-step instructions for deploying your Freelance Gig Marketplace.

---

## Option 1: Vercel (Recommended) ⭐

Vercel is the creator of Vite and Next.js. Best for React + Vite projects.

### Prerequisites
- GitHub account (free)
- Vercel account (free)

### Step 1: Push to GitHub

```bash
# Initialize git repo
git init
git add .
git commit -m "init: Initial commit - Freelance Gig Marketplace"

# Create repository on GitHub (github.com/new)
git remote add origin https://github.com/YOUR_USERNAME/freelance-gig-marketplace.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Visit [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Select **"Import Git Repository"**
4. Paste your GitHub repo URL
5. Click **"Import"**
6. Vercel auto-detects Vite configuration
7. Click **"Deploy"**

**Done!** Your app is live in ~60 seconds. You'll get a URL like:
```
https://your-project-name.vercel.app
```

### Step 3: Auto-Deployments (Optional but Recommended)

After initial deployment, every push to `main` branch auto-deploys! No additional setup needed.

```bash
# Make changes
git add .
git commit -m "feat: Add new feature"
git push origin main
# Vercel automatically deploys!
```

### Step 4: Custom Domain (Optional)

1. Go to your Vercel project dashboard
2. Click **"Domains"**
3. Enter your custom domain
4. Update DNS records (instructions provided)

---

## Option 2: Netlify

Similar to Vercel, Netlify offers simple React deployments.

### Via Git Connection (Recommended)

1. Visit [netlify.com](https://netlify.com)
2. Click **"Add new site"**
3. Select **"Connect to Git"**
4. Choose GitHub and authorize
5. Select your repository
6. Configure build:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
7. Click **"Deploy site"**

### Via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod

# Follow prompts to link/create new site
```

### Via Drag & Drop

```bash
# Build locally first
npm run build

# Then drag the `dist/` folder to netlify.com/drop
```

---

## Option 3: GitHub Pages (Free)

Good for portfolios, minimal setup.

### Prerequisites
- GitHub account with a public repository

### Step 1: Update Vite Config

Edit `vite.config.js`:

```javascript
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/freelance-gig-marketplace/', // Change to your repo name
  server: {
    port: 3000,
    open: true
  }
})
```

### Step 2: Build & Push

```bash
npm run build
git add dist/
git commit -m "build: Production build for GitHub Pages"
git push origin main
```

### Step 3: Configure GitHub Pages

1. Go to your GitHub repository
2. Click **"Settings"**
3. Scroll to **"Pages"**
4. Select **"Deploy from a branch"**
5. Choose `main` branch, `/root` folder
6. Click **"Save"**

Your site will be live at:
```
https://YOUR_USERNAME.github.io/freelance-gig-marketplace/
```

---

## Option 4: Manual Static Hosting

Works with AWS S3, CloudFlare Pages, or any static host.

### Build for Production

```bash
npm run build
```

This creates a `dist/` folder with static files ready to serve.

### AWS S3

```bash
# Install AWS CLI
brew install awscli

# Configure credentials
aws configure

# Sync build folder
aws s3 sync dist/ s3://your-bucket-name

# Enable static website hosting in S3 settings
# Your site will be available at the S3 endpoint URL
```

### CloudFlare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Click **"Create a project"**
3. Connect your GitHub repository
4. Build settings:
   - **Framework**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Click **"Save and Deploy"**

---

## Option 5: Docker Deployment

For more advanced hosting scenarios.

### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Docker Compose (Optional)

```yaml
version: '3.9'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

### Build & Run Locally

```bash
docker build -t freelance-marketplace .
docker run -p 3000:3000 freelance-marketplace
```

### Deploy to Docker Hub or Registry

```bash
docker tag freelance-marketplace YOUR_USERNAME/freelance-marketplace:latest
docker push YOUR_USERNAME/freelance-marketplace:latest
```

---

## Environment Variables

For deploying with configurations:

### Create `.env.local` (Local Only)

```env
VITE_API_URL=http://localhost:3001
VITE_DEBUG_MODE=false
```

### In Vercel

1. Go to project settings
2. Click **"Environment Variables"**
3. Add variables:
   - `VITE_API_URL` = `https://api.example.com`
   - `VITE_DEBUG_MODE` = `false`

### In Netlify

1. Go to **"Site settings"**
2. Click **"Build & deploy"**
3. Edit **"Build environment"**
4. Add same environment variables

### Use in Code

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const debugMode = import.meta.env.VITE_DEBUG_MODE === 'true';
```

---

## Post-Deployment Checklist

After deploying, verify everything works:

- [ ] App loads without errors (open browser console with F12)
- [ ] All gigs display on the page
- [ ] Search bar works (type something)
- [ ] Filters work (select a category)
- [ ] Sorting dropdown changes gig order
- [ ] Click a gig card → modal opens
- [ ] Modal closes with ESC key or backdrop click
- [ ] Dark/light theme toggle works
- [ ] Click bookmark → saves gig
- [ ] Scroll down → scroll-to-top button appears
- [ ] No broken images or styling
- [ ] Responsive on mobile (use browser dev tools F12)
- [ ] Performance good (Google Lighthouse score > 90)

---

## Performance Optimization

### Enable Compression

Most hosting providers auto-enable gzip. Verify:
- Vercel: ✅ Auto-enabled
- Netlify: ✅ Auto-enabled
- CloudFlare: ✅ Auto-enabled

### Enable Caching

Add headers for better performance:

**Vercel** - Create `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

**Netlify** - Create `netlify.toml`:
```toml
[[headers]]
for = "/assets/*"
[headers.values]
Cache-Control = "public, max-age=31536000, immutable"
```

### Monitor Performance

Use tools to track your deployed site:
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [PageSpeed Insights](https://pagespeed.web.dev)
- [WebPageTest](https://www.webpagetest.org/)

Target metrics:
- LCP (Largest Contentful Paint): < 2.5s
- CLS (Cumulative Layout Shift): < 0.1
- Performance Score: > 90

---

## Domain Setup

### Connect Custom Domain

**Vercel**
1. Project Dashboard → Domains
2. Add your domain
3. Update DNS records (instructions provided)

**Netlify**
1. Site Settings → Domain Management
2. Custom Domain → Add domain
3. Update DNS (provided in instructions)

**CloudFlare** (Recommended for DNS)
1. Move domain to CloudFlare (free)
2. Add CNAME record pointing to deployment URL
3. Enable SSL/TLS

---

## Troubleshooting

### Blank Page After Deploy

1. **Check browser console** (F12 → Console tab)
2. Look for errors like "Failed to fetch", missing assets
3. Verify `base` path in `vite.config.js` matches your deployment path

### Styles Not Loading

- Check `index.css` is imported in `src/main.jsx`
- Verify Tailwind config is correct
- Clear browser cache (Ctrl+Shift+Delete)

### Routes Not Working

- This is a SPA (no backend routes needed)
- Ensure hosting serves `index.html` for all unknown routes
- Vercel, Netlify, GitHub Pages auto-handle this

### Environment Variables Not Working

```javascript
// Correct:
console.log(import.meta.env.VITE_API_URL)

// Wrong:
console.log(process.env.VITE_API_URL)
```

Variables must start with `VITE_` prefix to be exposed to client code.

---

## Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

This auto-deploys to GitHub Pages on every push to main!

---

## Security Headers

These are auto-configured by Vercel/Netlify:
- ✅ X-Frame-Options (prevent clickjacking)
- ✅ X-Content-Type-Options (prevent MIME sniffing)
- ✅ Referrer-Policy (control referrer info)
- ✅ Permission-Policy (control browser features)

---

## CDN & Caching

**Vercel**: All deployments use Vercel's global CDN
- Auto-caching of static assets
- Auto-invalidation on new deployments
- No additional configuration needed

**Netlify**: Similar CDN included
- Auto-compression (gzip/brotli)
- 200+ global edge locations

**CloudFlare Pages**: Enterprise CDN
- Free tier available
- DDoS protection included

---

## Monitoring & Analytics

### Sentry (Error Tracking) - Optional

```bash
npm install @sentry/react
```

Then wrap your app for monitoring.

### Google Analytics - Optional

Add to `src/main.jsx`:
```javascript
// Google Analytics tracking
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_MEASUREMENT_ID');
```

---

## Summary

| Platform | Ease | Cost | Recommendation |
|----------|------|------|-----------------|
| **Vercel** | ⭐⭐⭐⭐⭐ | Free | ✅ Best choice |
| **Netlify** | ⭐⭐⭐⭐⭐ | Free | ✅ Great alternative |
| **GitHub Pages** | ⭐⭐⭐⭐ | Free | ✅ Good for portfolios |
| **CloudFlare** | ⭐⭐⭐⭐ | Free | ✅ Fast & secure |
| **Docker** | ⭐⭐⭐ | Varies | For advanced users |

**Recommendation**: Use **Vercel** for best Vite support and zero-config deployment.

---

**Happy deploying! 🚀**

For questions, check README.md or refer to official docs.
