# Contributing to Nivy

## 🛠️ Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nivy-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   # Add your Supabase credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components (Button, Input, etc.)
│   ├── layout/          # Layout components (Container, Background)
│   ├── features/        # Feature-specific components
│   └── Router.tsx       # Client-side routing
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and configurations
├── types/               # TypeScript type definitions
├── constants/           # App constants
└── styles/              # Global styles and themes
```

## 🎨 Design System

### Colors
- Primary: Purple/Indigo gradient
- Secondary: Pink/Blue gradient
- Background: Dark space theme
- Text: White with opacity variants

### Components
- All components are typed with TypeScript
- Use the `cn()` utility for class merging
- Follow the established naming conventions
- Include proper accessibility attributes

### Animations
- Use Tailwind's built-in animations when possible
- Custom animations are defined in `tailwind.config.js`
- Keep animations smooth and purposeful

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build for production (tests build process)
npm run build

# Preview production build
npm run preview
```

## 📝 Code Style

- Use TypeScript for all new code
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use proper TypeScript types

## 🚀 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.

## 📋 Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request with a clear description

## 🐛 Bug Reports

When reporting bugs, please include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/device information
- Screenshots if applicable