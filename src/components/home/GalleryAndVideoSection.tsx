import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Maximize2,
  X,
  Film,
  Image as ImageIcon,
  MapPin,
  Zap,
} from 'lucide-react';

interface ReelItem {
  id: string;
  tag: string;
  title: string;
  location: string;
  capacity: string;
  durationSec: number;
  image: string;
  livePower: string;
  metricLabel: string;
  metricValue: string;
  panFrom: { x: number; y: number; scale: number };
  panTo: { x: number; y: number; scale: number };
  caption: string;
}

interface GalleryItem {
  id: string;
  title: string;
  category: 'Projects' | 'Equipment' | 'Solar & Storage' | 'Team';
  location: string;
  capacity: string;
  image: string;
  preservePoster?: boolean;
  isVideoType?: boolean;
  reelId?: string;
}

const VIDEO_REELS: ReelItem[] = [
  {
    id: 'reel-ups-room',
    tag: 'Reel 01 · Online UPS',
    title: 'Industrial Double-Conversion Online UPS Backup Room',
    location: 'Hospitals & Critical IT Facilities, Telangana',
    capacity: '10 kVA – 200+ kVA',
    durationSec: 15,
    image: '/images/hero-ups-room.jpg',
    livePower: '0 ms Transfer',
    metricLabel: 'Topology',
    metricValue: 'Pure Sine Wave',
    panFrom: { x: -2, y: 1, scale: 1.06 },
    panTo: { x: 2, y: -1, scale: 1.16 },
    caption:
      'True double-conversion Online UPS cabinets isolating critical medical, laboratory, and industrial loads from every mains anomaly.',
  },
  {
    id: 'reel-solar-hybrid',
    tag: 'Reel 02 · Solar Hybrid',
    title: 'Commercial Rooftop Solar PV & Hybrid Cabinet Array',
    location: 'Hyderabad Industrial Corridor',
    capacity: 'On-Grid · Hybrid',
    durationSec: 16,
    image: '/images/solar-hybrid.jpg',
    livePower: 'Clean Generation',
    metricLabel: 'Architecture',
    metricValue: 'Solar + Storage',
    panFrom: { x: -2.5, y: 1.2, scale: 1.08 },
    panTo: { x: 2.5, y: -1.2, scale: 1.18 },
    caption:
      'High-efficiency commercial solar modules seamlessly integrated with hybrid inverter and backup battery cabinets.',
  },
  {
    id: 'reel-conditioning',
    tag: 'Reel 03 · Power Conditioning',
    title: 'Precision Servo Voltage Stabilizers & Isolation Bay',
    location: 'Manufacturing & Diagnostic Labs',
    capacity: 'Air & Oil Cooled',
    durationSec: 14,
    image: '/images/power-conditioning.jpg',
    livePower: '230V Regulated',
    metricLabel: 'Protection',
    metricValue: 'Galvanic Shield',
    panFrom: { x: 2, y: 0, scale: 1.06 },
    panTo: { x: -2, y: -1, scale: 1.16 },
    caption:
      'Copper-wound servo stabilizers, isolation transformers, and CVTs protecting sensitive CNC & medical imaging equipment.',
  },
  {
    id: 'reel-team',
    tag: 'Reel 04 · Engineering & AMC',
    title: 'Field Load Diagnostics, Commissioning & 24/7 AMC Care',
    location: 'Jagathgiri Gutta HQ & Field Sites',
    capacity: '24/7 Support Desk',
    durationSec: 14,
    image: '/images/engineering-team.jpg',
    livePower: 'Preventive Audit',
    metricLabel: 'Service',
    metricValue: 'Sales · AMC · Rental',
    panFrom: { x: 1.5, y: 1, scale: 1.06 },
    panTo: { x: -2, y: -1, scale: 1.15 },
    caption:
      'Qualified IPS power engineers performing live multimeter verification, thermal checks, and preventive maintenance.',
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-gowthami',
    title: '20 kVA Online UPS — Gowthami Multi Speciality Hospital',
    category: 'Projects',
    location: 'Armoor, Telangana',
    capacity: '20 kVA 3P/1P UPS',
    image: '/images/project-gowthami-hospital.jpg',
    preservePoster: true,
  },
  {
    id: 'gal-littlestar',
    title: '10 kVA Online UPS & Isolation Transformer — Little Star Hospital',
    category: 'Projects',
    location: 'Kothagudem, Telangana',
    capacity: '10 kVA + SMF Bank',
    image: '/images/project-littlestar-hospital.jpg',
    preservePoster: true,
  },
  {
    id: 'gal-complete',
    title: 'IPS Complete Power & Solar Solutions Portfolio',
    category: 'Equipment',
    location: 'Hyderabad HQ',
    capacity: 'End-to-End Range',
    image: '/images/ips-complete-solutions.jpg',
    preservePoster: true,
  },
  {
    id: 'gal-ups-room',
    title: 'Mission-Critical Online UPS Power Room',
    category: 'Equipment',
    location: 'Commercial & Medical',
    capacity: '0 ms Online UPS',
    image: '/images/hero-ups-room.jpg',
    isVideoType: true,
    reelId: 'reel-ups-room',
  },
  {
    id: 'gal-conditioning',
    title: 'Servo Voltage Stabilizer & Isolation Transformer Bay',
    category: 'Equipment',
    location: 'Industrial Conditioning',
    capacity: 'Servo · CVT · Iso',
    image: '/images/power-conditioning.jpg',
    isVideoType: true,
    reelId: 'reel-conditioning',
  },
  {
    id: 'gal-batteries',
    title: 'Tubular & SMF VRLA Battery Racks (Amaron / Exide)',
    category: 'Solar & Storage',
    location: 'Heavy-Duty Backup',
    capacity: 'Tubular & SMF',
    image: '/images/battery-banks.jpg',
  },
  {
    id: 'gal-solar',
    title: 'Commercial Solar Hybrid Rooftop Array',
    category: 'Solar & Storage',
    location: 'Hyderabad, TS',
    capacity: 'On-Grid & Hybrid',
    image: '/images/solar-hybrid.jpg',
    isVideoType: true,
    reelId: 'reel-solar-hybrid',
  },
  {
    id: 'gal-ev',
    title: 'Ultra-Isolation Transformer Copper Core Bay',
    category: 'Equipment',
    location: 'Industrial & Medical Safety',
    capacity: '1 kVA – 250 kVA',
    image: '/images/product-isolation-transformer.jpg',
  },
  {
    id: 'gal-cvt',
    title: 'Constant Voltage Transformer (CVT) & Inverter Rack',
    category: 'Equipment',
    location: 'Labs & Offices',
    capacity: 'CVT & Inverters',
    image: '/images/product-cvt.jpg',
  },
  {
    id: 'gal-team',
    title: 'Field Inspection, Commissioning & AMC Care',
    category: 'Team',
    location: '24/7 Field Support',
    capacity: 'AMC & Rentals',
    image: '/images/engineering-team.jpg',
    isVideoType: true,
    reelId: 'reel-team',
  },
];

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Projects',
  'Equipment',
  'Solar & Storage',
  'Team',
];

function EnergyFlowCanvas({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const particles = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 0.046) % 1,
      y: 0.18 + ((i * 0.19) % 0.65),
      speed: 0.0018 + (i % 5) * 0.0005,
      size: 1.5 + (i % 3) * 0.9,
      gold: i % 2 === 0,
    }));

    const render = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(width) || canvas.height !== Math.floor(height)) {
        canvas.width = Math.max(1, Math.floor(width));
        canvas.height = Math.max(1, Math.floor(height));
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (playing) {
        t += 0.025;
      }

      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 8) {
        const wave = Math.sin(x * 0.015 - t * 2.2) * 8 + Math.cos(x * 0.03 + t * 1.4) * 4;
        const py = canvas.height * 0.82 + wave;
        if (x === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.strokeStyle = 'rgba(242, 185, 43, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      for (const p of particles) {
        if (playing) {
          p.x = (p.x + p.speed) % 1;
        }
        const px = p.x * canvas.width;
        const py = p.y * canvas.height + Math.sin(t + p.x * 8) * 6;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(242, 185, 43, 0.72)' : 'rgba(96, 165, 250, 0.68)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function GalleryAndVideoSection() {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const activeReel = VIDEO_REELS[activeReelIdx];

  useEffect(() => {
    if (!playing) return;
    const stepMs = 50;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + stepMs / (activeReel.durationSec * 1000);
        if (next >= 1) {
          setActiveReelIdx((idx) => (idx + 1) % VIDEO_REELS.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [playing, activeReel.durationSec]);

  const selectReel = (idx: number) => {
    setActiveReelIdx(idx);
    setProgress(0);
    setPlaying(true);
  };

  const panX = activeReel.panFrom.x + (activeReel.panTo.x - activeReel.panFrom.x) * progress;
  const panY = activeReel.panFrom.y + (activeReel.panTo.y - activeReel.panFrom.y) * progress;
  const panScale =
    activeReel.panFrom.scale + (activeReel.panTo.scale - activeReel.panFrom.scale) * progress;

  const filteredGallery =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-24 lg:py-32">
      <div className="frame">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ips-blue">
              Field Reels &amp; Gallery
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,1.2rem+2.4vw,3.2rem)] text-ips-navy">
              See IPS <span className="text-ips-blue">commissioned projects &amp; reels</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ips-muted">
              Real hospital Online UPS commissions, servo stabilizers, solar hybrid arrays, battery
              banks, and engineering support across Telangana.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-extrabold text-ips-navy bg-ips-paper border border-ips-line rounded-full px-4 py-2 self-start">
            <Film size={15} className="text-ips-blue" />
            <span>{VIDEO_REELS.length} Motion Reels</span>
            <span className="text-ips-line">·</span>
            <ImageIcon size={15} className="text-ips-gold-deep" />
            <span>{GALLERY_ITEMS.length} IPS Visuals</span>
          </div>
        </div>

        {/* VIDEO-TYPE CINEMA REEL PLAYER */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 relative overflow-hidden rounded-[28px] bg-ips-navy border border-ips-line shadow-[0_22px_50px_-20px_rgba(11,27,58,0.45)] flex flex-col justify-between min-h-[340px] sm:min-h-[440px]">
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeReel.id}
                  src={activeReel.image}
                  alt={activeReel.title}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  style={{
                    transform: `translate3d(${panX}%, ${panY}%, 0) scale(${panScale})`,
                  }}
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ips-navy/90 via-ips-navy/20 to-ips-navy/45" />
              <EnergyFlowCanvas playing={playing} />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-ips-navy/80 px-3.5 py-1.5 text-[11px] font-extrabold text-white backdrop-blur-md border border-white/15">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      playing ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                    }`}
                  />
                  <span>{activeReel.tag}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-ips-navy/80 px-3 py-1.5 text-[11px] font-extrabold text-ips-gold backdrop-blur-md border border-ips-gold/30">
                    <Zap size={12} className="inline mr-1" />
                    {activeReel.livePower}
                  </span>
                  <button
                    onClick={() =>
                      setLightboxItem({
                        id: activeReel.id,
                        title: activeReel.title,
                        category: 'Equipment',
                        location: activeReel.location,
                        capacity: activeReel.capacity,
                        image: activeReel.image,
                        isVideoType: true,
                        reelId: activeReel.id,
                      })
                    }
                    aria-label="Expand video reel"
                    className="grid h-8 w-8 place-items-center rounded-full bg-ips-navy/80 text-white hover:bg-ips-blue transition-colors border border-white/15"
                  >
                    <Maximize2 size={14} />
                  </button>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-ips-gold" />
                    {activeReel.location}
                  </span>
                  <span>·</span>
                  <span className="text-ips-gold font-extrabold">
                    {activeReel.metricLabel}: {activeReel.metricValue}
                  </span>
                </div>
                <h3 className="mt-1 text-lg sm:text-2xl font-extrabold text-white">
                  {activeReel.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                  {activeReel.caption}
                </p>
              </div>
            </div>

            <div className="relative z-20 bg-[#08142B] px-4 sm:px-6 py-3.5 border-t border-white/10 flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    selectReel((activeReelIdx - 1 + VIDEO_REELS.length) % VIDEO_REELS.length)
                  }
                  aria-label="Previous reel"
                  className="grid h-8 w-8 place-items-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <SkipBack size={15} />
                </button>
                <button
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause reel' : 'Play reel'}
                  className="grid h-9 w-9 place-items-center rounded-full bg-ips-gold text-ips-navy hover:bg-[#ffc93c] transition-colors shadow-sm"
                >
                  {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                </button>
                <button
                  onClick={() => selectReel((activeReelIdx + 1) % VIDEO_REELS.length)}
                  aria-label="Next reel"
                  className="grid h-8 w-8 place-items-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <SkipForward size={15} />
                </button>
              </div>

              <div className="flex-1 flex items-center gap-3">
                <span className="text-[11px] font-mono text-slate-300 w-9 text-right">
                  {formatTime(progress * activeReel.durationSec)}
                </span>
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek video reel timeline"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                    setProgress(pct);
                  }}
                  className="relative h-2 flex-1 cursor-pointer rounded-full bg-white/15 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-ips-blue to-ips-gold"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono text-slate-400 w-9">
                  {formatTime(activeReel.durationSec)}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            {VIDEO_REELS.map((reel, idx) => {
              const active = idx === activeReelIdx;
              return (
                <button
                  key={reel.id}
                  onClick={() => selectReel(idx)}
                  className={`group text-left rounded-2xl border p-3.5 transition-all flex items-center gap-3.5 ${
                    active
                      ? 'border-ips-blue bg-ips-sky shadow-sm ring-2 ring-ips-blue/15'
                      : 'border-ips-line bg-ips-paper/60 hover:bg-white hover:border-ips-blue/40'
                  }`}
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-ips-navy">
                    <img
                      src={reel.image}
                      alt={reel.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={`absolute inset-0 grid place-items-center ${
                        active ? 'bg-ips-navy/30' : 'bg-ips-navy/45'
                      }`}
                    >
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full ${
                          active ? 'bg-ips-gold text-ips-navy' : 'bg-white/90 text-ips-navy'
                        }`}
                      >
                        <Play size={12} className="ml-0.5" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-ips-blue">
                      {reel.tag}
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-ips-navy line-clamp-2 leading-snug">
                      {reel.title}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-ips-muted">
                      {reel.capacity} · {formatTime(reel.durationSec)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* FILTERABLE IPS GALLERY GRID */}
        <div className="mt-16 pt-12 border-t border-ips-line">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-ips-navy">
                IPS Projects &amp; Equipment Gallery
              </h3>
              <p className="text-sm text-ips-muted">
                Click any project poster or site photo to view full resolution or launch its reel.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                    filter === f
                      ? 'bg-ips-navy text-white'
                      : 'bg-ips-paper border border-ips-line text-ips-ink hover:bg-ips-sky'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <motion.button
                type="button"
                key={item.id}
                layout
                onClick={() => setLightboxItem(item)}
                className="ips-card group overflow-hidden text-left hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className={`relative h-64 overflow-hidden ${
                    item.preservePoster ? 'bg-[#F6F8FC] p-2' : 'bg-ips-navy'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      item.preservePoster ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  {!item.preservePoster && (
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ips-navy/70 via-transparent to-transparent" />
                  )}
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-ips-navy shadow-sm border border-ips-line">
                      {item.capacity}
                    </span>
                    {item.isVideoType && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-ips-gold px-2.5 py-1 text-[10px] font-extrabold text-ips-navy shadow-sm">
                        <Film size={11} /> Video Reel
                      </span>
                    )}
                  </div>
                  <span className="absolute right-3.5 bottom-3.5 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ips-navy shadow-sm border border-ips-line group-hover:bg-ips-gold transition-colors">
                    {item.isVideoType ? (
                      <Play size={14} className="ml-0.5" />
                    ) : (
                      <Maximize2 size={14} />
                    )}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-ips-blue">
                    {item.category}
                  </p>
                  <h4 className="mt-1 text-base font-extrabold text-ips-navy group-hover:text-ips-blue transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ips-muted">
                    <MapPin size={12} className="text-ips-gold-deep" />
                    {item.location}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-ips-navy/85 backdrop-blur-md"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/15 bg-ips-navy text-white shadow-2xl"
            >
              <button
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white hover:bg-ips-gold hover:text-ips-navy transition-colors"
              >
                <X size={18} />
              </button>

              <div
                className={`relative h-[55vh] sm:h-[66vh] overflow-hidden ${
                  lightboxItem.preservePoster ? 'bg-white p-4' : 'bg-black'
                }`}
              >
                <motion.img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  animate={
                    lightboxItem.isVideoType
                      ? { scale: [1.04, 1.14, 1.04], x: ['-1.5%', '1.5%', '-1.5%'] }
                      : { scale: 1 }
                  }
                  transition={
                    lightboxItem.isVideoType
                      ? { duration: 14, repeat: Infinity, ease: 'easeInOut' }
                      : undefined
                  }
                  className={`h-full w-full ${
                    lightboxItem.preservePoster ? 'object-contain' : 'object-cover'
                  }`}
                />
                {lightboxItem.isVideoType && <EnergyFlowCanvas playing />}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-[#08142B]">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-ips-gold">
                    {lightboxItem.category} · {lightboxItem.capacity}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold">{lightboxItem.title}</h3>
                  <p className="mt-0.5 text-xs text-slate-300">{lightboxItem.location}</p>
                </div>
                {lightboxItem.reelId && (
                  <button
                    onClick={() => {
                      const idx = VIDEO_REELS.findIndex((r) => r.id === lightboxItem.reelId);
                      if (idx !== -1) selectReel(idx);
                      setLightboxItem(null);
                    }}
                    className="ips-btn ips-btn-gold !min-h-[44px] text-sm"
                  >
                    <Play size={15} /> Play in Cinema Player
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
