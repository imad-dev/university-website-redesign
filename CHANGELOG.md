# Changelog - FPT Taroudant Architectural Redesign

## Version 2.0.0 - Taroudant Architecture Edition (March 2026)

### 🎨 Major Design System Overhaul

#### Added
- **University Branding**
  - Integrated official Université Ibn Zohr logo throughout navigation and footer
  - Logo scales responsively (64px-88px in nav, 64px in footer)
  
- **Taroudant Color Palette**
  - Concrete series: 4 shades from dark to pale (#4A4A4A → #D4D4D4)
  - Pisé earth tones: 4 traditional rammed earth colors (#8B6F47 → #E8DCC8)
  - Light & shadow tones: Architectural shadow and sunlight colors
  - Golden hour accent: #D4A574 for warm highlights

- **Geometric Design System**
  - Minimal border radii (2px-8px vs previous 12px-32px)
  - Offset block shadows creating architectural depth
  - Angular corner clips using CSS polygon
  - Vertical and horizontal accent bars

- **SVG Patterns**
  - `TaroudantPattern`: Geometric blocks inspired by modern architecture
  - `PisePattern`: Traditional pisé wall texture
  - Custom hero geometric background with rectangles and grids

- **Utility Classes**
  - `.geometric-block`: Adds subtle gradient overlay for depth
  - `.shadow-architecture`: Deep dramatic shadows
  - `.shadow-block-offset`: Geometric offset shadows
  - `.light-wash`: Sunlight gradient effect

#### Changed

**Navigation Component**
- Logo: Custom SVG → Official university logo
- Height: 56px/80px → 64px/88px (scroll state)
- Colors: #1A3A5C → #2C4A6B (architectural blue)
- Radius: rounded-full → rounded-sm (buttons)
- Text: "FPT" → "FPT" / "كلية تارودانت" (bilingual)
- Subtitle: "Faculté..." → "Université Ibn Zohr - Agadir"

**Hero Section**
- Layout: Single column → 2-column grid (desktop)
- Logo: Added university logo at top
- Background: Hexagon pattern → Geometric rectangular blocks
- Stats: Inline chips → Geometric cards with offset shadows
- Divider: Wave curve → Angular polygon
- Accents: Added vertical gold bars
- Colors: Updated to architectural gradient

**Stats Bar**
- Pattern: Star grid → Taroudant architectural pattern
- Accents: Added top/bottom gold gradient lines
- Hover: New geometric block background effect
- Underlines: Gold accent lines beneath numbers

**Card Components (All)**
- Radius: rounded-xl/2xl → rounded-sm
- Shadows: Standard → Offset geometric (8px 8px 0)
- Badges: Mixed case → UPPERCASE TRACKING-WIDE
- Accents: None → Vertical/horizontal colored bars
- Corners: Rounded → Angular with polygon clips

**Footer**
- Logo: SVG mark → University logo
- Pattern: None → Geometric block pattern
- Accent: Single line → Gradient gold line
- Credit: None → "Architecture inspirée de Taroudant"
- Background: Solid → Multi-tone gradient

**Typography**
- Emphasis on uppercase labels with tracking-wide
- Maintained Playfair Display, Inter, Noto Sans Arabic
- Stronger hierarchy with architectural spacing

#### Updated

**Color Variables**
```diff
- --color-academic-blue: #1A3A5C
+ --color-academic-blue: #2C4A6B

- --color-cool-gray: #F4F6F9
+ --color-cool-gray: #F0F0F0

+ --color-concrete-dark: #4A4A4A
+ --color-pise: #B8926D
+ --color-golden-hour: #D4A574
+ ... (11 more architectural colors)
```

**Shadow Variables**
```diff
- --shadow-card: 0 4px 24px rgba(26,58,92,0.08)
+ --shadow-card: 0 8px 16px rgba(44,74,107,0.12), 0 2px 4px rgba(44,74,107,0.08)

+ --shadow-deep: 0 20px 40px rgba(28,28,28,0.25), 0 8px 16px rgba(28,28,28,0.15)
+ --shadow-block: 12px 12px 0 rgba(44,74,107,0.1)
```

**Radius Variables**
```diff
- --radius-sm: 6px
+ --radius-sm: 2px

- --radius-md: 12px
+ --radius-md: 4px

- --radius-lg: 20px
+ --radius-lg: 6px

- --radius-xl: 32px
+ --radius-xl: 8px
```

### 🛠️ Technical Improvements

#### Components Modified
1. `/src/app/components/Navigation.tsx`
2. `/src/app/components/Footer.tsx`
3. `/src/app/components/sections/HeroSection.tsx`
4. `/src/app/components/sections/StatsBar.tsx`
5. `/src/app/components/cards/ProgramCard.tsx`
6. `/src/app/components/cards/DepartmentCard.tsx`
7. `/src/app/components/cards/NewsCard.tsx`
8. `/src/app/components/cards/NoticeItem.tsx`
9. `/src/app/components/cards/StudentPortalCard.tsx`
10. `/src/app/components/patterns/MoroccanPatterns.tsx`
11. `/src/styles/theme.css`

#### New Files
- `/TAROUDANT_DESIGN_GUIDE.md` - Comprehensive design system documentation
- `/REDESIGN_SUMMARY.md` - Executive summary of changes
- `/CHANGELOG.md` - This file

### 📊 Impact Metrics

- **Components Updated**: 11
- **New Patterns**: 2
- **Color Variables**: +14
- **Utility Classes**: +4
- **Shadow Definitions**: +2
- **Lines of Code Changed**: ~800+

### ♿ Accessibility

#### Maintained
- WCAG AA contrast ratios
- RTL (Arabic) support
- Keyboard navigation
- Focus states (enhanced with gold ring)
- Screen reader compatibility

#### Enhanced
- Stronger color contrasts
- Clearer visual hierarchy
- More distinctive interactive states

### 📱 Responsive Design

#### Maintained
- Mobile-first approach
- Breakpoints: 375px, 768px, 1024px, 1440px
- Flexible grid systems
- Adaptive typography

#### Enhanced
- Geometric patterns scale gracefully
- Offset shadows adjust for mobile
- Logo sizing optimized per viewport

### 🎯 Cultural Authenticity

**Design Philosophy**:
- Reflects Taroudant's modern architectural identity
- Honors traditional pisé construction techniques
- Balances contemporary and heritage aesthetics
- Creates unique Moroccan academic brand

**Architectural Inspiration**:
- Université Ibn Zohr campus, Taroudant
- Modern pisé reinterpretations
- Medina-contemporary contrasts
- Light and shadow interplay

### 🚀 Performance

- No additional dependencies added
- SVG patterns are lightweight and scalable
- CSS-only visual effects (no JavaScript overhead)
- Maintained existing bundle size

### 🔄 Migration Guide

**For Developers**:
1. Update imports: Add logo image import where needed
2. Replace rounded classes: `rounded-xl` → `rounded-sm`
3. Add geometric utilities: Apply `.geometric-block` to major cards
4. Update color references: `#1A3A5C` → `#2C4A6B`

**For Content Editors**:
- No changes required
- All content and translations maintained
- Bilingual functionality preserved

### 📝 Documentation

- **Design System**: See `TAROUDANT_DESIGN_GUIDE.md`
- **Summary**: See `REDESIGN_SUMMARY.md`
- **Original Docs**: See `PROJECT_OVERVIEW.md`

### 🎉 Breaking Changes

None. This is a visual redesign that maintains:
- All existing functionality
- React Router structure
- Component API interfaces
- Data structures
- Bilingual support
- Responsive behavior

### 🔮 Future Roadmap

**Phase 2 - Content Enhancement**:
- Authentic Taroudant photography
- Student testimonials
- Faculty profiles

**Phase 3 - Advanced Interactions**:
- Scroll-triggered shadow shifts
- Parallax geometric elements
- Time-of-day color modes

**Phase 4 - Feature Expansion**:
- Online enrollment system
- Course catalog integration
- Student dashboard enhancements

---

**Version**: 2.0.0  
**Release Date**: March 15, 2026  
**Theme**: Taroudant Architectural Modernism  
**Inspiration**: "Un bijou architectural à Taroudant"
