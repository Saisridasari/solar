interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDark = variant === 'dark';

  if (isDark) {
    return (
      <span className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-sm select-none">
        <img
          src="/images/ips-logo.png"
          alt="IPS — Integrated Power Systems: Powering Homes & Industries"
          className="h-9 sm:h-11 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src="/images/ips-logo.png"
        alt="IPS — Integrated Power Systems: Powering Homes & Industries"
        className={`${compact ? 'h-7 sm:h-8 xl:h-9' : 'h-9 sm:h-11'} w-auto object-contain`}
      />
    </span>
  );
}
