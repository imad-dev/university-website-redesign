# Faculté Polydisciplinaire de Taroudant (FPT) - Website

A world-class academic institution website featuring MIT-level aesthetics combined with authentic Moroccan design elements. Built with React, TypeScript, Tailwind CSS, and Motion (Framer Motion successor).

## 🎨 Design Philosophy

- **Academic Excellence**: Professional MIT.edu-inspired interface
- **Moroccan Identity**: Subtle zellige patterns, gold accents, cultural authenticity
- **Motion-Rich**: Sophisticated animations with smooth spring easings
- **Bilingual**: Full French and Arabic support with RTL layout
- **Responsive**: Mobile-first approach with desktop optimization

## 🏗️ Architecture

### Tech Stack
- **React 18** with TypeScript
- **React Router 7** (Data Mode)
- **Tailwind CSS v4** with custom design tokens
- **Motion** (modern Framer Motion) for animations
- **Lucide React** for icons

### Project Structure
```
src/app/
├── components/
│   ├── cards/              # Reusable card components
│   │   ├── DepartmentCard.tsx
│   │   ├── NewsCard.tsx
│   │   ├── NoticeItem.tsx
│   │   ├── ProgramCard.tsx
│   │   └── StudentPortalCard.tsx
│   ├── patterns/           # Moroccan SVG patterns
│   │   └── MoroccanPatterns.tsx
│   ├── sections/           # Page sections
│   │   ├── HeroSection.tsx
│   │   └── StatsBar.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── FormationsPage.tsx
│   ├── ProgramDetailPage.tsx
│   ├── StudentPortalPage.tsx
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   └── NotFoundPage.tsx
├── data/
│   └── mockData.ts         # Mock content
├── App.tsx                 # Root component
├── Root.tsx                # Router layout
└── routes.tsx              # Route definitions
```

## 🎨 Design System

### Color Palette
- **Primary**: `#1A3A5C` (Deep Academic Blue)
- **Secondary**: `#C8972B` (Moroccan Gold)
- **Background**: `#F4F6F9` (Cool Gray-Blue)
- **Text**: `#1A1A2E` (Deep Navy)

### Department Colors
- Physique-Chimie: `#2563EB` (Blue)
- Math & Informatique: `#7C3AED` (Purple)
- Sciences Humaines: `#DC2626` (Red)
- Sciences Économiques: `#059669` (Green)
- Sciences & Techniques: `#D97706` (Amber)

### Typography
- **Display**: Playfair Display (hero titles, section headers)
- **Body**: Inter (UI, navigation, body text)
- **Arabic**: Noto Sans Arabic (RTL content)

### Typography Scale
- Display XL: 72px (mobile: 48px)
- Display L: 56px (mobile: 40px)
- H1: 40px (mobile: 32px)
- H2: 32px (mobile: 28px)
- H3: 24px
- Body: 16px

### Spacing System (8px base)
4px / 8px / 12px / 16px / 24px / 32px / 48px / 64px / 80px / 120px / 160px

### Border Radius
- Small: 6px (badges, tags)
- Medium: 12px (cards, inputs)
- Large: 20px (sections)
- XL: 32px (hero cards)
- Full: 999px (pills, avatars)

## ✨ Key Features

### 1. Motion Design
- Hero title word-by-word entrance animation
- Staggered card reveal on scroll
- Counter animations for statistics
- Hover effects with scale and shadow
- Page transitions with smooth easings

### 2. Moroccan Patterns
- **Star Grid Pattern**: 8-pointed star grid (4% opacity)
- **Hexagon Pattern**: Interlocking hexagons (6% opacity)
- **Arabesque Pattern**: Geometric dividers (40% opacity)
- **FPT Logo Mark**: Custom zellige-inspired hexagonal emblem

### 3. Bilingual Support
- French (default) and Arabic
- RTL layout for Arabic
- Language toggle in navigation
- All content translated

### 4. Responsive Design
- Mobile-first approach
- Desktop: 1440px max-width
- Tablet: Optimized layouts
- Mobile: 375px baseline
- Adaptive typography

### 5. Component Variants

#### Program Cards
- **Grid**: Standard card with left border accent
- **Featured**: Large gradient card with overlay
- **List**: Compact horizontal layout

#### News Cards
- **Standard**: Image + content card
- **Featured**: Full-bleed hero card

## 📄 Pages

1. **Homepage**: Hero, stats, news, programs, departments, notices, portal CTA
2. **Formations**: Filterable program index with search
3. **Program Detail**: Objectives, curriculum, career outcomes
4. **Student Portal**: Services grid with notices
5. **About**: Dean's message, history, mission
6. **Contact**: Form + contact info + map
7. **404**: Custom error page

## 🎯 Performance Optimizations

- Lazy loading with React Router
- Optimized scroll animations (viewport detection)
- Reduced motion support
- Efficient re-renders with React best practices

## 🌐 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS custom properties support required
- Backdrop-filter support for glass morphism

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
- Max width: 1440px (7xl)

## 🎨 Custom CSS Utilities

- `.text-display-xl` - Extra large display text
- `.text-display-l` - Large display text
- `.glass-morphism` - Frosted glass effect (dark bg)
- `.glass-nav` - Navigation glass effect (light bg)

## 🔄 State Management

- Language state managed in App.tsx
- Passed via props through router
- No global state library needed (simple app)

## 🎬 Animation Principles

- **Duration Fast**: 150ms
- **Duration Standard**: 350ms
- **Duration Slow**: 600ms
- **Duration Hero**: 900ms
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` (spring feel)

## 📦 Dependencies

- react & react-dom: ^18.3.1
- react-router: ^7.13.0
- motion: ^12.23.24
- lucide-react: ^0.487.0
- tailwindcss: ^4.1.12

## 🎓 Educational Context

This website serves as the digital presence for FPT (Faculté Polydisciplinaire de Taroudant), a multidisciplinary faculty of Ibn Zohr University in Morocco. The design balances:

- International academic standards
- Local cultural identity
- Modern web technologies
- Accessibility and usability

---

**Built with ❤️ for FPT - L'Excellence Académique au Cœur du Maroc**
