# Nivy - AI-Powered Commerce Platform

A modern, responsive landing page for Nivy's AI-powered commerce platform with waitlist functionality.

## 🚀 Features

- **Modern Landing Page** - Beautiful, animated UI with space theme
- **Waitlist Management** - Email collection with Supabase integration
- **Admin Dashboard** - Monitor signups and export data
- **Email Notifications** - Welcome emails via Supabase Edge Functions
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Type Safety** - Full TypeScript implementation

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom animations
- **Backend**: Supabase (Database + Edge Functions)
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel/Netlify

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components
│   ├── layout/          # Layout components
│   └── features/        # Feature-specific components
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and configurations
├── types/               # TypeScript type definitions
├── constants/           # App constants
└── styles/              # Global styles and themes
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nivy-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Add your Supabase credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔧 Environment Variables

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 📊 Database Schema

```sql
-- Waitlist table
CREATE TABLE waitlist_emails (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'
);
```

## 🎨 Design System

- **Colors**: Purple/Indigo gradient theme
- **Typography**: Clean, modern fonts
- **Animations**: Smooth, purposeful transitions
- **Layout**: Mobile-first responsive design

## 📝 License

MIT License - see LICENSE file for details