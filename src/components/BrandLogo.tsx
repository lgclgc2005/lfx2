import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  pageLabel?: string;
  className?: string;
}

/**
 * Replaceable brand emblem placeholder + Lao Feng Xiang typographic lockup.
 * Keeps a unified Oriental crest motif across all pages without impersonating
 * an unverified trademark asset; official vector logo can be swapped here.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
  pageLabel,
  className = '',
}) => {
  const isLight = variant === 'light';
  const titleColor = isLight ? 'text-[#FAF7EF]' : 'text-[#5C4523]';
  const subColor = isLight ? 'text-[#E8D5A8]' : 'text-[#B18A42]';
  const strokeColor = isLight ? '#E8D5A8' : '#B18A42';

  const emblemSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-8 h-8';
  const titleSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-[19px]';

  return (
    <div className={`inline-flex items-center gap-2 shrink-0 select-none ${className}`}>
      {/* Replaceable Brand Emblem Slot */}
      <span
        className={`${emblemSize} relative inline-flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          <circle
            cx="24"
            cy="24"
            r="21"
            stroke={strokeColor}
            strokeWidth="1.25"
            strokeDasharray="2 1.5"
            opacity="0.7"
          />
          <path
            d="M14 29C14.5 21 20.5 14 29 12.5C25.5 16 24.2 19 25.5 21.8C27.4 18.6 31.5 17 35 17.5C31.5 21 30.5 25 27.5 28.5C24.5 32 19 34 14 33C17.2 31.5 19.5 29.5 20.8 26.8C18.5 28.4 16.2 29.2 14 29Z"
            fill={strokeColor}
            fillOpacity="0.18"
            stroke={strokeColor}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M17 17.5C19 15 22.5 13 26.5 12.2M13 23.5C15.8 21.2 18.5 20.2 21.2 20.5M22 33.8C26.5 34.5 31.5 32 34.5 27.5"
            stroke={strokeColor}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="29.5" cy="15.8" r="1.15" fill={strokeColor} />
        </svg>
      </span>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`${titleSize} font-serif-brand font-semibold tracking-[0.14em] whitespace-nowrap ${titleColor}`}
          >
            老鳳祥
          </span>
        </div>
        {pageLabel ? (
          <span
            className={`text-[11px] tracking-[0.12em] mt-0.5 whitespace-nowrap ${
              isLight ? 'text-[#E8D5A8]' : 'text-[#73552D]'
            }`}
          >
            {pageLabel}
          </span>
        ) : (
          showSubtitle && (
            <div className={`flex items-center gap-1 mt-0.5 ${subColor}`}>
              <span className="text-[8.5px] font-medium tracking-[0.14em] uppercase whitespace-nowrap">
                LAO FENG XIANG
              </span>
              <span className="text-[8px] opacity-80 whitespace-nowrap">· 1848</span>
            </div>
          )
        )}
      </div>
    </div>
  );
};
