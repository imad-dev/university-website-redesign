# Taroudant Architectural Design System - FPT Website

## Overview
The FPT website has been redesigned to reflect the distinctive architectural style of Taroudant, characterized by massive geometric forms, minimalist facades, and dramatic light/shadow interplay. This design bridges modern architectural sophistication with Morocco's rich heritage.

## Architectural Philosophy

### Taroudant Style Characteristics
1. **Massivité et Géométrie** - Imposing geometric blocks emphasizing simplicity and functionality
2. **Minimalisme** - Clean facades without ornamentation, with decoration created through light and shadow
3. **Intégration du Patrimoine** - Modern reinterpretation of traditional pisé (rammed earth) architecture
4. **Contraste** - Austere modern forms integrated harmoniously with traditional medina
5. **Lumière** - Strategic use of light and shadow to define spaces and forms

## Color Palette

### Taroudant Architectural Colors
- **Concrete Series**
  - `--color-concrete-dark: #4A4A4A` - Deep concrete shadows
  - `--color-concrete: #6B6B6B` - Primary concrete tone
  - `--color-concrete-light: #9E9E9E` - Lighter concrete
  - `--color-concrete-pale: #D4D4D4` - Pale concrete highlights

- **Pisé & Earth Tones**
  - `--color-pise-deep: #8B6F47` - Deep rammed earth
  - `--color-pise: #B8926D` - Traditional pisé color
  - `--color-pise-light: #D4C4A8` - Light earth tone
  - `--color-sand-warm: #E8DCC8` - Warm sand

- **Light & Shadow**
  - `--color-shadow-deep: #2C2C2C` - Deep architectural shadows
  - `--color-shadow: #3D3D3D` - Standard shadow tone
  - `--color-sunlight: #F5E6D3` - Warm sunlight
  - `--color-golden-hour: #D4A574` - Golden hour illumination

- **Updated Academic Colors**
  - `--color-academic-blue: #2C4A6B` - More architectural blue tone
  - `--color-moroccan-gold: #C8972B` - Retained for continuity
  - `--color-cool-gray: #F0F0F0` - Clean background

## Design Tokens

### Border Radius - Geometric Minimalism
```css
--radius-sm: 2px;   /* Subtle corners */
--radius-md: 4px;   /* Standard elements */
--radius-lg: 6px;   /* Larger components */
--radius-xl: 8px;   /* Maximum radius */
```

### Shadows - Dramatic Light/Shadow Play
```css
--shadow-subtle: 0 2px 4px rgba(0,0,0,0.08);
--shadow-card: 0 8px 16px rgba(44,74,107,0.12), 0 2px 4px rgba(44,74,107,0.08);
--shadow-hover: 0 16px 32px rgba(44,74,107,0.18), 0 4px 8px rgba(44,74,107,0.12);
--shadow-deep: 0 20px 40px rgba(28,28,28,0.25), 0 8px 16px rgba(28,28,28,0.15);
--shadow-block: 12px 12px 0 rgba(44,74,107,0.1); /* Offset geometric shadow */
```

## Component Updates

### 1. Navigation
- **University Logo**: Integrated the official Université Ibn Zohr logo
- **Geometric Design**: Minimal rounded corners (rounded-sm)
- **Enhanced Height**: Larger logo prominence (88px default, 64px scrolled)
- **Color Updates**: Updated to architectural blue (#2C4A6B)

### 2. Hero Section
- **Geometric Background**: SVG blocks inspired by Taroudant's modern architecture
- **University Branding**: Prominent logo display
- **Grid Layout**: Desktop uses 2-column layout with content + stats blocks
- **Geometric Stats**: Stat blocks with offset shadows creating depth
- **Angular Divider**: Replaced curved wave with geometric polygon transition
- **Accent Lines**: Vertical gold bars as architectural elements

### 3. Cards (Programs, News, Departments)
- **Geometric Blocks**: All cards use `geometric-block` utility class
- **Offset Shadows**: `boxShadow: '8px 8px 0 rgba(0, 0, 0, 0.1)'`
- **Vertical Accents**: Colored bars on left/top edges
- **Angular Corners**: Triangle clips using `clipPath: 'polygon(100% 0, 100% 100%, 0 0)'`
- **Uppercase Labels**: `uppercase tracking-wide` for badges
- **Minimal Radii**: `rounded-sm` throughout

### 4. Footer
- **Geometric Pattern**: SVG block pattern background
- **Gold Gradient**: Horizontal accent line
- **Logo Integration**: University logo in footer
- **Architectural Credit**: "Architecture inspirée de Taroudant"
- **Dark Gradient**: Multiple dark tones creating depth

### 5. Stats Bar
- **Taroudant Pattern**: Custom architectural pattern background
- **Accent Lines**: Top and bottom gold gradients
- **Geometric Hover**: Block backgrounds on stat hover
- **Gold Underlines**: Accent lines beneath each stat

## Custom Utility Classes

### Geometric Block
```css
.geometric-block {
  position: relative;
}

.geometric-block::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.05) 100%);
  pointer-events: none;
}
```

### Architectural Shadows
```css
.shadow-architecture {
  box-shadow: var(--shadow-deep);
}

.shadow-block-offset {
  box-shadow: var(--shadow-block);
}
```

### Light Effects
```css
.light-wash {
  background: linear-gradient(to bottom, transparent 0%, rgba(245,230,211,0.3) 100%);
}
```

## SVG Patterns

### 1. TaroudantPattern
Geometric blocks inspired by modern Taroudant architecture:
- Vertical and horizontal rectangular forms
- Window-like elements
- Subtle grid lines
- Layered opacity for depth

### 2. PisePattern
Horizontal striations mimicking traditional pisé walls:
- Varied opacity bands
- Organic texture feel
- Earthy aesthetic

### 3. Geometric Backgrounds
Hero section uses custom SVG with:
- Rectangular blocks at various opacities
- Vertical lines for rhythm
- Light gradient overlays

## Typography

### Maintained System
- **Display**: Playfair Display (serif) for headlines
- **Body**: Inter (sans-serif) for content
- **Arabic**: Noto Sans Arabic for RTL

### Architectural Emphasis
- More use of `uppercase` and `tracking-wide` for labels
- Stronger font weight hierarchy
- Geometric spacing alignment

## Implementation Guidelines

### 1. Consistency
- All new components should use `rounded-sm` (2-4px) instead of larger radii
- Use offset shadows (`shadow-block-offset`) for featured cards
- Apply `geometric-block` class to major card components

### 2. Color Usage
- Primary backgrounds: Architectural blue gradients
- Accents: Moroccan gold (#C8972B) sparingly
- Text: #1A1A1A on light backgrounds, white on dark
- Borders: #DBDBDB for subtle separation

### 3. Patterns
- Use `TaroudantPattern` for architectural sections
- Use `PisePattern` for earthy, traditional elements
- Maintain low opacity (0.05-0.08) for subtlety

### 4. Animations
- Maintain smooth easing: `[0.16, 1, 0.3, 1]`
- Prefer `y` translations over `scale` for cards
- Add subtle shadow changes on hover

## Responsive Considerations

### Mobile (< 768px)
- Reduce geometric complexity
- Stack stat blocks vertically
- Simplify patterns
- Maintain gold accents for consistency

### Desktop (> 1024px)
- Full geometric layouts
- Grid-based stat displays
- Rich shadow effects
- Complex pattern overlays

## Accessibility

- Maintained high contrast ratios (WCAG AA)
- Text remains legible on all backgrounds
- Focus states enhanced with gold ring
- RTL support fully maintained

## Future Enhancements

1. **Photography Integration**: Source authentic Taroudant architecture photos
2. **Advanced Patterns**: More complex geometric SVG compositions
3. **Micro-interactions**: Subtle shadow shifts on scroll
4. **3D Effects**: CSS transforms for depth perception
5. **Light Mode Variations**: Daytime vs. golden hour color schemes

## Credits

Design inspired by the modern architectural style of Taroudant, notably the Université Ibn Zohr campus, which represents a "bijou architectural" blending Morocco's heritage with contemporary design principles.

---

**Note**: This design system creates a unique, culturally-rooted digital identity that distinguishes FPT from traditional academic websites while maintaining professional credibility and usability.
