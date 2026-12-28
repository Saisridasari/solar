export function ProductVisualBox({
  productId,
  name,
  realImage,
}: {
  productId: string;
  name: string;
  realImage?: string;
}) {
  // Use genuine IPS installation photos for equipment we have real site photos of
  if (productId === 'online-ups' || productId === 'batteries' || productId === 'inverters-home-ups') {
    const src =
      productId === 'online-ups'
        ? '/images/install-elnova-industrial-twin-rack.jpg'
        : productId === 'batteries'
          ? '/images/install-quanta-battery-bank.jpg'
          : '/images/install-elnova-exide-2tier.jpg';

    return (
      <img
        src={realImage || src}
        alt={name}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    );
  }

  // Crisp studio-white technical product artwork for Solar, Servo Stabilizers, and Isolation/CVT
  if (productId === 'solar-systems') {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#F4F8FD] via-white to-[#EEF4FB] flex items-center justify-center p-4">
        <svg viewBox="0 0 220 140" className="h-full w-full max-h-[145px]" fill="none" aria-hidden="true">
          <circle cx="174" cy="34" r="18" fill="#FDB813" />
          <circle cx="174" cy="34" r="13" fill="#F36F21" />
          <path
            d="M174 8v5M174 55v5M148 34h5M195 34h5M155 15l4 4M189 49l4 4M193 15l-4 4M159 49l-4 4"
            stroke="#F36F21"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="28" y="112" width="128" height="7" rx="3.5" fill="#CBD5E1" />
          <path d="M68 92v20M116 92v20" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <polygon points="24,92 48,38 154,38 130,92" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="30,88 52,42 148,42 126,88" fill="#0B3B82" />
          <line x1="41" y1="65" x2="137" y2="65" stroke="#93C5FD" strokeWidth="1.6" strokeOpacity="0.7" />
          <line x1="76" y1="42" x2="54" y2="88" stroke="#93C5FD" strokeWidth="1.6" strokeOpacity="0.7" />
          <line x1="100" y1="42" x2="78" y2="88" stroke="#93C5FD" strokeWidth="1.6" strokeOpacity="0.7" />
          <line x1="124" y1="42" x2="102" y2="88" stroke="#93C5FD" strokeWidth="1.6" strokeOpacity="0.7" />
          <polygon points="52,42 74,42 52,88 30,88" fill="white" fillOpacity="0.08" />
        </svg>
      </div>
    );
  }

  if (productId === 'servo-stabilizer') {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#F4F7FB] via-white to-[#EDF2F8] flex items-center justify-center p-4">
        <svg viewBox="0 0 220 140" className="h-full w-full max-h-[145px]" fill="none" aria-hidden="true">
          <ellipse cx="110" cy="126" rx="54" ry="6" fill="#CBD5E1" fillOpacity="0.55" />
          <circle cx="76" cy="120" r="5.5" fill="#0B1B3A" />
          <circle cx="138" cy="120" r="5.5" fill="#0B1B3A" />
          <polygon points="140,22 158,30 158,108 140,116" fill="#64748B" />
          <rect x="64" y="22" width="76" height="94" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="64" y="22" width="76" height="14" rx="3" fill="#0B1B3A" />
          <rect x="78" y="42" width="48" height="22" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <rect x="83" y="47" width="22" height="10" rx="1.5" fill="#38BDF8" />
          <circle cx="114" cy="50" r="2" fill="#EF4444" />
          <circle cx="114" cy="56" r="2" fill="#22C55E" />
          {[74, 80, 86, 92, 98].map((y) => (
            <line key={y} x1="76" y1={y} x2="128" y2={y} stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          ))}
          <rect x="76" y="105" width="52" height="5" rx="2" fill="#F36F21" />
        </svg>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-gradient-to-br from-[#F4F7FB] via-white to-[#EDF2F8] flex items-center justify-center p-4">
      <svg viewBox="0 0 220 140" className="h-full w-full max-h-[145px]" fill="none" aria-hidden="true">
        <ellipse cx="110" cy="126" rx="58" ry="6" fill="#CBD5E1" fillOpacity="0.6" />
        {[78, 110, 142].map((cx) => (
          <g key={cx}>
            <rect x={cx - 5.5} y="22" width="11" height="24" rx="2.5" fill="#9A3412" />
            <line x1={cx - 7.5} y1="28" x2={cx + 7.5} y2="28" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={cx - 7.5} y1="35" x2={cx + 7.5} y2="35" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={cx} cy="19" r="3" fill="#475569" />
          </g>
        ))}
        <rect x="58" y="46" width="104" height="10" rx="2.5" fill="#64748B" />
        <rect x="64" y="56" width="92" height="58" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
        {[72, 83, 94, 105, 116, 127, 138, 149].map((x) => (
          <rect key={x} x={x - 2} y="61" width="4" height="48" rx="1.5" fill="#475569" />
        ))}
        <rect x="58" y="114" width="104" height="8" rx="2" fill="#0B1B3A" />
      </svg>
    </div>
  );
}
