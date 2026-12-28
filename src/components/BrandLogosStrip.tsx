const BRANDS = [
  { name: 'ELNOVA', sub: 'Online UPS', color: '#E11D48' },
  { name: 'MICROTEK', sub: 'Technology We Live', color: '#DC2626' },
  { name: 'FUJI', sub: 'Fuji Electric', color: '#0F172A' },
  { name: 'APC', sub: 'by Schneider Electric', color: '#16A34A' },
  { name: 'EXIDE', sub: 'Batteries & Inverters', color: '#DC2626' },
  { name: 'AMARON', sub: 'Long-Life Power', color: '#65A30D' },
  { name: 'LUMINOUS', sub: 'Home UPS & Solar', color: '#1D4ED8' },
  { name: 'QUANTA', sub: 'SMF UPS Batteries', color: '#0B1B3A' },
];

export function BrandLogosStrip({ showSub = false }: { showSub?: boolean }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
      {BRANDS.map((b) => (
        <div
          key={b.name}
          className="rounded-2xl border border-ips-line bg-white px-3 py-3.5 text-center shadow-2xs flex flex-col items-center justify-center"
        >
          <span
            className="text-sm sm:text-base font-black tracking-tight"
            style={{ color: b.color }}
          >
            {b.name}
          </span>
          {showSub && (
            <span className="mt-0.5 text-[10px] font-semibold text-ips-muted leading-tight">
              {b.sub}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
