// Moroccan-inspired SVG pattern components for FPT brand identity

export function StarGridPattern({ className = "", opacity = 0.04 }: { className?: string; opacity?: number }) {
  return (
    <svg className={className} style={{ opacity }} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="star-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            {/* 8-pointed star */}
            <path d="M40,20 L43,33 L56,36 L43,39 L40,52 L37,39 L24,36 L37,33 Z" />
            <circle cx="40" cy="36" r="2" />
            <circle cx="0" cy="0" r="1.5" />
            <circle cx="80" cy="0" r="1.5" />
            <circle cx="0" cy="80" r="1.5" />
            <circle cx="80" cy="80" r="1.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star-grid)" />
    </svg>
  );
}

export function HexagonPattern({ className = "", opacity = 0.06 }: { className?: string; opacity?: number }) {
  return (
    <svg className={className} style={{ opacity }} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hexagon-pattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" strokeWidth="1" fill="none">
            {/* Interlocking hexagons */}
            <path d="M30,0 L45,13 L45,39 L30,52 L15,39 L15,13 Z" />
            <path d="M0,26 L15,13 L15,39 Z" />
            <path d="M60,26 L45,13 L45,39 Z" />
            <circle cx="30" cy="26" r="8" strokeWidth="0.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexagon-pattern)" />
    </svg>
  );
}

export function ArabesquePattern({ className = "", opacity = 0.4 }: { className?: string; opacity?: number }) {
  return (
    <svg className={className} style={{ opacity }} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 20">
      <path
        d="M0,10 Q10,0 20,10 T40,10 Q50,0 60,10 T80,10 Q90,0 100,10 T120,10 Q130,0 140,10 T160,10 Q170,0 180,10 T200,10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M0,10 Q10,20 20,10 T40,10 Q50,20 60,10 T80,10 Q90,20 100,10 T120,10 Q130,20 140,10 T160,10 Q170,20 180,10 T200,10"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <g fill="currentColor">
        <circle cx="20" cy="10" r="2" />
        <circle cx="60" cy="10" r="2" />
        <circle cx="100" cy="10" r="2" />
        <circle cx="140" cy="10" r="2" />
        <circle cx="180" cy="10" r="2" />
      </g>
    </svg>
  );
}

// FPT Logo Mark Component
export function FPTLogoMark({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hexagonal zellige-inspired emblem */}
      <path
        d="M24 4L38 12.5V29.5L24 38L10 29.5V12.5L24 4Z"
        fill="#1A3A5C"
        stroke="#C8972B"
        strokeWidth="1.5"
      />
      {/* Inner star pattern */}
      <path
        d="M24 10L28 18L36 20L28 22L24 30L20 22L12 20L20 18L24 10Z"
        fill="#C8972B"
      />
      {/* FPT letterform abstraction */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="24" cy="20" r="2" />
        <rect x="18" y="24" width="2" height="8" rx="1" />
        <rect x="24" y="24" width="2" height="8" rx="1" />
        <rect x="28" y="24" width="2" height="4" rx="1" />
      </g>
    </svg>
  );
}

// Curved wave divider for hero section
export function WaveDivider({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      viewBox="0 0 1440 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0,64 C240,96 480,96 720,64 C960,32 1200,32 1440,64 L1440,120 L0,120 Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Taroudant Architectural Pattern - Geometric blocks inspired by modern Moroccan architecture
export function TaroudantPattern({ className = "", opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg className={className} style={{ opacity }} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="taroudant-blocks" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          {/* Geometric blocks inspired by Taroudant's modern architecture */}
          <g fill="currentColor" stroke="none">
            {/* Large vertical block */}
            <rect x="20" y="30" width="50" height="140" opacity="0.3" />
            {/* Horizontal block with offset */}
            <rect x="80" y="60" width="90" height="45" opacity="0.2" />
            {/* Small accent block */}
            <rect x="140" y="120" width="40" height="60" opacity="0.25" />
            {/* Base block */}
            <rect x="10" y="170" width="70" height="20" opacity="0.15" />
            {/* Window-like elements */}
            <rect x="35" y="50" width="8" height="12" opacity="0.4" />
            <rect x="45" y="50" width="8" height="12" opacity="0.4" />
            <rect x="35" y="70" width="8" height="12" opacity="0.4" />
            <rect x="45" y="70" width="8" height="12" opacity="0.4" />
          </g>
          {/* Subtle grid lines */}
          <g stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.1">
            <line x1="0" y1="100" x2="200" y2="100" />
            <line x1="100" y1="0" x2="100" y2="200" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#taroudant-blocks)" />
    </svg>
  );
}

// Pisé texture pattern - Inspired by traditional rammed earth walls
export function PisePattern({ className = "", opacity = 0.05 }: { className?: string; opacity?: number }) {
  return (
    <svg className={className} style={{ opacity }} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pise-texture" x="0" y="0" width="100" height="20" patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            {/* Horizontal striations like pisé walls */}
            <rect x="0" y="0" width="100" height="3" opacity="0.3" />
            <rect x="0" y="5" width="100" height="2" opacity="0.2" />
            <rect x="0" y="10" width="100" height="4" opacity="0.25" />
            <rect x="0" y="16" width="100" height="2" opacity="0.15" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pise-texture)" />
    </svg>
  );
}