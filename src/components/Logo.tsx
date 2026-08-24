import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'auto'; // 'light' means light text for dark backgrounds, 'dark' means dark text for light backgrounds
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  iconOnly?: boolean;
}

export const LogoIcon: React.FC<{ className?: string; size?: number }> = ({ className = 'w-10 h-10', size }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={size ? { width: size, height: size } : undefined}
    >
      <defs>
        {/* Golden Orange Sun & Ring Gradient */}
        <linearGradient id="sunGoldGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        {/* Deep Golden Ring Shade */}
        <linearGradient id="ringGoldGrad" x1="40" y1="100" x2="170" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="60%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>

        {/* Teal / Emerald Growth Arrow Gradient */}
        <linearGradient id="tealArrowGrad" x1="30" y1="170" x2="180" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#042F2E" />
          <stop offset="30%" stopColor="#115E59" />
          <stop offset="70%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>

        {/* Arrow Highlight Glow */}
        <linearGradient id="arrowHighlight" x1="60" y1="140" x2="170" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#99F6E4" stopOpacity="0.8" />
        </linearGradient>

        {/* Shadow for Arrow Depth */}
        <filter id="logoDropShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="1" dy="3" stdDeviation="3" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* 1. Golden Sun Rays around top-left curve */}
      <g fill="url(#sunGoldGrad)">
        {/* Ray 1 (far left) */}
        <polygon points="42,88 22,78 48,74" />
        {/* Ray 2 */}
        <polygon points="54,64 36,46 64,52" />
        {/* Ray 3 */}
        <polygon points="76,46 66,22 88,38" />
        {/* Ray 4 */}
        <polygon points="104,36 102,12 118,34" />
        {/* Ray 5 */}
        <polygon points="132,36 138,16 146,42" />
      </g>

      {/* 2. Golden / Amber Crescent Ring Base */}
      <path
        d="M 68 54
           C 90 38, 126 40, 148 58
           C 168 76, 172 108, 160 136
           C 148 162, 118 178, 88 174
           C 66 170, 48 156, 38 138
           C 36 134, 42 128, 48 132
           C 62 148, 84 156, 106 150
           C 128 144, 146 124, 146 102
           C 146 80, 130 62, 110 58
           C 92 54, 76 60, 64 70
           Z"
        fill="url(#ringGoldGrad)"
      />

      {/* 3. Outer Sun Corona Ring Arc Accent */}
      <path
        d="M 52 70
           A 62 62 0 0 1 144 48
           L 138 58
           A 52 52 0 0 0 60 76
           Z"
        fill="url(#sunGoldGrad)"
      />

      {/* 4. The Iconic Teal Growth Arrow */}
      <g filter="url(#logoDropShadow)">
        {/* Main Zigzag Arrow Shaft & Head */}
        <path
          d="M 38 116
             C 44 148, 70 172, 102 172
             C 124 172, 142 160, 150 144
             L 136 136
             C 128 148, 114 156, 98 156
             C 74 156, 56 138, 54 114
             L 78 142
             L 104 112
             L 142 150
             L 158 54
             L 68 76
             L 94 98
             L 72 124
             Z"
          fill="url(#tealArrowGrad)"
        />

        {/* Sharp Arrow Head (↗) */}
        <polygon
          points="138,34 186,38 174,86 160,68 128,104 114,90 148,56"
          fill="url(#tealArrowGrad)"
        />

        {/* Bright Highlights on Arrow Edge */}
        <path
          d="M 148 56
             L 184 40
             L 172 82
             L 162 66
             L 128 102
             L 120 94
             L 154 58
             Z"
          fill="url(#arrowHighlight)"
          opacity="0.9"
        />

        {/* Inner Arrow Dynamic Path */}
        <path
          d="M 54 116
             L 76 96
             L 98 120
             L 138 76
             L 148 86
             L 102 134
             L 80 110
             L 64 126
             Z"
          fill="#115E59"
          opacity="0.35"
        />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'auto',
  size = 'md',
  showText = true,
  iconOnly = false
}) => {
  // Size presets
  const sizeMap = {
    xs: { icon: 'w-6 h-6', title: 'text-xs', subtitle: 'text-[8px]', gap: 'gap-1.5' },
    sm: { icon: 'w-8 h-8', title: 'text-sm', subtitle: 'text-[9px]', gap: 'gap-2' },
    md: { icon: 'w-10 h-10', title: 'text-lg', subtitle: 'text-[11px]', gap: 'gap-2.5' },
    lg: { icon: 'w-12 h-12', title: 'text-xl sm:text-2xl', subtitle: 'text-xs', gap: 'gap-3' },
    xl: { icon: 'w-16 h-16', title: 'text-2xl sm:text-3xl', subtitle: 'text-sm', gap: 'gap-3.5' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  // Text color based on variant
  const titleColor =
    variant === 'light'
      ? 'text-white'
      : variant === 'dark'
      ? 'text-slate-900'
      : 'text-slate-900 dark:text-white';

  const subtitleColor =
    variant === 'light'
      ? 'text-slate-300'
      : variant === 'dark'
      ? 'text-slate-700'
      : 'text-slate-600 dark:text-slate-300';

  return (
    <div
      className={`inline-flex items-center ${currentSize.gap} select-none bg-transparent ${className}`}
    >
      {/* Crisp Transparent Vector Emblem */}
      <div className="shrink-0 transition-transform duration-200 group-hover:scale-105">
        <LogoIcon className={currentSize.icon} />
      </div>

      {/* Typography with clean hierarchy */}
      {showText && !iconOnly && (
        <div className="flex flex-col justify-center leading-tight">
          <span
            className={`font-black tracking-tight ${currentSize.title} ${titleColor} transition-colors font-sans`}
          >
            Oportunidades
          </span>
          <span
            className={`font-semibold tracking-wide ${currentSize.subtitle} ${subtitleColor} transition-colors -mt-0.5 font-sans`}
          >
            Moçambique
          </span>
        </div>
      )}
    </div>
  );
};
