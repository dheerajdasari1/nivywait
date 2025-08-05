# Deployment Guide

## 🚀 Quick Deploy

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Add environment variables in Netlify dashboard
4. Configure redirects for SPA routing

### Manual Deployment
```bash
# Build for production
npm run build

# The dist folder contains your production build
# Upload contents to your web server
```

## 🔧 Environment Setup

### Supabase Configuration
1. Create a new Supabase project
2. Run the SQL setup script in `scripts/setup.sql`
3. Get your project URL and anon key from Settings > API
4. Update your environment variables

### Environment Variables
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 📊 Database Setup

Run the SQL script in `scripts/setup.sql` in your Supabase SQL editor to:
- Create the `waitlist_emails` table
- Set up proper indexes
- Configure Row Level Security (RLS)
- Create helper functions

## 🔐 Security Considerations

- RLS is enabled on the waitlist table
- Anonymous users can only insert (signup)
- Authenticated users can read/update (admin)
- Email validation on both client and server
- Rate limiting recommended for production

## 📈 Analytics (Optional)

Add Google Analytics by setting:
```env
VITE_GA_TRACKING_ID=your-ga-id
```

## 🎯 Performance Optimization

- Images are optimized and lazy-loaded
- CSS is purged and minified
- JavaScript is bundled and tree-shaken
- Animations are GPU-accelerated
- Critical CSS is inlined