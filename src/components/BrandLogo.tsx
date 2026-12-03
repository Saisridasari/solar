interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDark = variant === 'dark';
  const letterFill = isDark ? '#FFFFFF' : '#071B33';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Official IPS Slanted Sunburst Logo from ips-rho.vercel.app */}
      <svg
        viewBox="0 0 64 44"
        fill="none"
        className="h-9 w-12 sm:h-10 sm:w-14 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M14 5v4M8 7l2.5 2.5M20 7l-2.5 2.5M6 12h3M19 12h3"
          stroke="#FF9D32"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M10 15h6.5L13 38H6.5L10 15z" fill={letterFill} />
        <path
          d="M21 15h11.5c5.2 0 8.2 2.8 7.5 7.4-.6 4.5-4.3 7.3-9.5 7.3h-4.6L24.5 38H18l3-23zm6 9.6h3.8c2 0 3.3-1 3.6-2.5.2-1.5-.8-2.4-2.8-2.4h-3.8l-.8 4.9z"
          fill={letterFill}
        />
        <path
          d="M57 18.2c-1.8-1.1-4.1-1.7-6.3-1.7-2.2 0-3.5.7-3.7 1.8-.3 1.9 2.2 2.5 4.8 3.4 4.1 1.3 6.8 3.1 6.2 7.1-.7 4.7-5 7.7-11.2 7.7-3.4 0-6.6-.9-8.8-2.4l2.4-4.7c2 1.3 4.4 2.1 6.8 2.1 2.4 0 3.9-.8 4.1-2.1.3-1.7-1.9-2.4-4.7-3.3-4.2-1.4-6.9-3.2-6.2-7.2.7-4.5 4.8-7.4 10.8-7.4 3.1 0 6 .8 8 2l-2.3 4.7z"
          fill="#FF9D32"
        />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`text-sm sm:text-base font-extrabold tracking-wide ${
            isDark ? 'text-white' : 'text-[#071B33]'
          }`}
        >
          IPS
        </span>
        {!compact && (
          <span
            className={`text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase ${
              isDark ? 'text-[#FF9D32]' : 'text-[#0878D1]'
            }`}
          >
            Powering Homes &amp; Industries
          </span>
        )}
      </span>
    </span>
  );
}
