import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, MotionValue, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  SunMedium,
  BatteryCharging,
  ShieldCheck,
  Activity,
  Cpu,
  PlugZap,
  Play,
  Pause,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  HERO_TRUST_INDICATORS,
  INDUSTRY_SOLUTIONS,
  IPS_CONTACT,
} from '../../data/powerSystemData';
import { WhatsAppIcon } from '../WhatsAppIcon';

const HERO_VIDEO_CLIPS = [
  {
    src: '/images/solar-hybrid.jpg',
    label: '01 · Commercial Solar Hybrid Array',
    stat: 'Clean Solar PV',
  },
  {
    src: '/images/hero-ups-room.jpg',
    label: '02 · Double-Conversion Online UPS',
    stat: '0 ms Transfer',
  },
  {
    src: '/images/power-conditioning.jpg',
    label: '03 · Servo Stabilizer & Isolation',
    stat: '±1% Regulation',
  },
  {
    src: '/images/battery-banks.jpg',
    label: '04 · Tubular & SMF Battery Banks',
    stat: '24/7 Backup',
  },
  {
    src: '/images/engineering-team.jpg',
    label: '05 · Field Diagnostics & AMC Care',
    stat: '24/7 Support',
  },
];

function HeroIntroVideo() {
  const [clipIdx, setClipIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const clipDurationMs = 5500;

  useEffect(() => {
    if (!playing) return;
    const step = 50;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + step / clipDurationMs;
        if (next >= 1) {
          setClipIdx((c) => (c + 1) % HERO_VIDEO_CLIPS.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 0.057) % 1,
      y: 0.2 + ((i * 0.17) % 0.62),
      speed: 0.002 + (i % 4) * 0.0005,
      r: 1.4 + (i % 3) * 0.7,
      gold: i % 2 === 0,
    }));

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
        canvas.width = Math.max(1, Math.floor(rect.width));
        canvas.height = Math.max(1, Math.floor(rect.height));
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (playing) t += 0.025;

      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 8) {
        const y = canvas.height * 0.8 + Math.sin(x * 0.018 - t * 2.2) * 6;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(242, 185, 43, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (const p of particles) {
        if (playing) p.x = (p.x + p.speed) % 1;
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height + Math.sin(t + p.x * 6) * 4, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(242, 185, 43, 0.75)' : 'rgba(96, 165, 250, 0.7)';
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const active = HERO_VIDEO_CLIPS[clipIdx];
  const scale = 1.05 + progress * 0.1;
  const tx = (clipIdx % 2 === 0 ? -1.5 : 1.5) * progress;

  return (
    <div className="relative w-full overflow-hidden rounded-[26px] border-2 border-[#F2B92B]/65 bg-ips-navy shadow-[0_24px_60px_-20px_rgba(11,27,58,0.42)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={active.src}
            src={active.src}
            alt={active.label}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
            style={{ transform: `translate3d(${tx}%, 0, 0) scale(${scale})` }}
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ips-navy/90 via-ips-navy/15 to-ips-navy/40" />
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Top Live Badge */}
        <div className="relative z-10 flex items-center justify-between p-3.5 sm:p-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-ips-navy/80 px-3 py-1 text-[10px] sm:text-[11px] font-extrabold text-white backdrop-blur-md border border-white/15">
            <span className={`h-2 w-2 rounded-full ${playing ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            IPS SHOWCASE REEL
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-ips-navy/80 px-3 py-1 text-[10px] sm:text-[11px] font-extrabold text-ips-gold backdrop-blur-md border border-ips-gold/30">
            <Zap size={11} />
            {active.stat}
          </span>
        </div>

        {/* Bottom Overlay + Controls */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ips-gold">
                Unified Power Core in Action
              </p>
              <p className="text-sm sm:text-base font-extrabold text-white">{active.label}</p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause showcase video' : 'Play showcase video'}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ips-gold text-ips-navy shadow-md hover:bg-[#ffc93c] transition-colors"
            >
              {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
            </button>
          </div>

          {/* 5-segment reel progress bar */}
          <div className="mt-3 grid grid-cols-5 gap-1.5">
            {HERO_VIDEO_CLIPS.map((c, idx) => {
              const fill = idx < clipIdx ? 100 : idx === clipIdx ? progress * 100 : 0;
              return (
                <button
                  type="button"
                  key={c.src}
                  onClick={() => {
                    setClipIdx(idx);
                    setProgress(0);
                    setPlaying(true);
                  }}
                  aria-label={`Play ${c.label}`}
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/20 cursor-pointer"
                >
                  <div
                    className="h-full rounded-full bg-ips-gold"
                    style={{ width: `${fill}%` }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clickable 5-Photo IPS Strip under the starting video */}
      <div className="grid grid-cols-5 gap-1.5 p-2 bg-[#08142B] border-t border-white/10">
        {HERO_VIDEO_CLIPS.map((c, idx) => {
          const activeThumb = idx === clipIdx;
          return (
            <button
              type="button"
              key={`thumb-${c.src}`}
              onClick={() => {
                setClipIdx(idx);
                setProgress(0);
                setPlaying(true);
              }}
              aria-label={`Preview ${c.label}`}
              className={`relative h-10 sm:h-12 overflow-hidden rounded-lg border transition-all ${
                activeThumb
                  ? 'border-[#F2B92B] ring-2 ring-[#F2B92B]/40 opacity-100'
                  : 'border-white/10 opacity-65 hover:opacity-100'
              }`}
            >
              <img src={c.src} alt={c.label} className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Custom crisp SVG illustrations for IPS's 6 core power products */
function SolarPanelNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="48" cy="14" r="7" fill="#F4C430" stroke="#B8860B" strokeWidth="1.5" />
      <path
        d="M48 3v2M48 23v2M37 14h2M57 14h2M40.2 6.2l1.4 1.4M54.4 20.4l1.4 1.4M55.8 6.2l-1.4 1.4M41.6 20.4l-1.4 1.4"
        stroke="#D4AF37"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <polygon
        points="8,46 18,22 50,22 40,46"
        fill="#0B1B3A"
        stroke="#1E6FE8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="13" y1="34" x2="45" y2="34" stroke="#60A5FA" strokeWidth="1.2" />
      <line x1="28.5" y1="22" x2="18.5" y2="46" stroke="#60A5FA" strokeWidth="1.2" />
      <line x1="39.5" y1="22" x2="29.5" y2="46" stroke="#60A5FA" strokeWidth="1.2" />
      <path d="M24 46v8M32 46v8M16 54h24" stroke="#51607A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function OnlineUpsNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="16" y="10" width="32" height="44" rx="5" fill="#0B1B3A" stroke="#1E6FE8" strokeWidth="2" />
      <rect x="21" y="16" width="22" height="12" rx="2.5" fill="#EEF5FF" stroke="#60A5FA" strokeWidth="1.4" />
      <path d="M24 22c2-3 4-3 6 0s4 3 6 0 3-2 4-1" stroke="#005CB9" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="35" r="2.2" fill="#10B981" />
      <circle cx="32" cy="35" r="2.2" fill="#F2B92B" />
      <line x1="22" y1="42" x2="42" y2="42" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="47" x2="42" y2="47" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ServoStabilizerNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="11" y="16" width="42" height="34" rx="5" fill="#EEF5FF" stroke="#0B1B3A" strokeWidth="2" />
      <circle cx="25" cy="31" r="8" fill="#FFFFFF" stroke="#B8860B" strokeWidth="1.8" />
      <path d="M25 31l4-4" stroke="#D80B50" strokeWidth="2" strokeLinecap="round" />
      <rect x="37" y="23" width="11" height="8" rx="2" fill="#0B1B3A" />
      <path d="M40 27h5" stroke="#F2B92B" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="37" y="35" width="11" height="8" rx="2" fill="#FFFFFF" stroke="#1E6FE8" strokeWidth="1.5" />
      <path d="M16 54h32" stroke="#0B1B3A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function InverterNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="12" y="18" width="40" height="30" rx="5" fill="#FFFFFF" stroke="#0B1B3A" strokeWidth="2" />
      <rect x="17" y="23" width="18" height="11" rx="2" fill="#0B1B3A" />
      <path d="M20 29c1.5-3 3.5-3 5 0s3.5 3 5 0" stroke="#F2B92B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="43" cy="26" r="2.5" fill="#10B981" />
      <circle cx="43" cy="34" r="2.5" fill="#1E6FE8" />
      <path d="M18 41h28" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 52h28" stroke="#13254A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function BatteryBankNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="14" y="16" width="36" height="36" rx="6" fill="#FFF7E1" stroke="#B8860B" strokeWidth="2" />
      <rect x="20" y="11" width="7" height="5" rx="1.5" fill="#0B1B3A" />
      <rect x="37" y="11" width="7" height="5" rx="1.5" fill="#0B1B3A" />
      <rect x="20" y="23" width="24" height="6" rx="2" fill="#F2B92B" />
      <rect x="20" y="32" width="24" height="6" rx="2" fill="#1E6FE8" />
      <rect x="20" y="41" width="24" height="5" rx="2" fill="#10B981" />
    </svg>
  );
}

function IsolationCvtNodeSvg() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="14" y="16" width="36" height="34" rx="4" fill="#EEF5FF" stroke="#0B1B3A" strokeWidth="2" />
      <path d="M24 22c3 0 3 5 0 5s3 5 0 5 3 5 0 5" stroke="#B8860B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="32" y1="21" x2="32" y2="43" stroke="#1E6FE8" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M40 22c-3 0-3 5 0 5s-3 5 0 5-3 5 0 5" stroke="#0B1B3A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M12 54h40" stroke="#0B1B3A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function PowerCoreOrb({ size }: { size: string }) {
  return (
    <div
      className="relative rounded-full overflow-hidden flex items-center justify-center border-2 border-[#F2B92B]/80"
      style={{
        width: size,
        height: size,
        backgroundColor: '#0B1B3A',
        boxShadow: '0 0 60px rgba(212,175,55,0.48), 0 16px 48px rgba(11,27,58,0.35)',
      }}
    >
      <img
        src="/images/power-core-sphere.jpg"
        alt="IPS Unified Power Core"
        className="h-full w-full object-cover object-center scale-[1.18]"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          boxShadow: 'inset 0 0 28px rgba(242,185,43,0.38)',
        }}
      />
    </div>
  );
}

interface FragmentNode {
  label: string;
  renderIcon: () => React.ReactNode;
  x: string;
  y: string;
  bobY: number[];
  duration: number;
}

function Scene1And2({
  progress,
  isMobile,
}: {
  progress: MotionValue<number>;
  isMobile: boolean;
}) {
  const heroOpacity = useTransform(progress, [0, 0.05, 0.1], [1, 1, 0], { clamp: true });
  const heroBlur = useTransform(progress, [0.06, 0.1], ['blur(0px)', 'blur(8px)'], { clamp: true });
  const heroScale = useTransform(progress, [0, 0.1], [1, 0.9], { clamp: true });
  const heroDisplay = useTransform(progress, (v) => (v <= 0.11 ? 'flex' : 'none'));

  const fragDisplay = useTransform(progress, (v) => (v >= 0.07 && v <= 0.24 ? 'flex' : 'none'));
  const fragTextOpacity = useTransform(progress, [0.08, 0.115, 0.185, 0.22], [0, 1, 1, 0], {
    clamp: true,
  });

  const nodes: FragmentNode[] = [
    {
      label: 'Solar Power Systems',
      renderIcon: () => <SolarPanelNodeSvg />,
      x: isMobile ? '0px' : '-25vw',
      y: isMobile ? '-31vh' : '-23vh',
      bobY: [0, -8, 0],
      duration: 4.2,
    },
    {
      label: 'Online UPS Systems',
      renderIcon: () => <OnlineUpsNodeSvg />,
      x: isMobile ? '-27vw' : '25vw',
      y: isMobile ? '-19vh' : '-23vh',
      bobY: [0, 8, 0],
      duration: 4.6,
    },
    {
      label: 'Servo Stabilizers',
      renderIcon: () => <ServoStabilizerNodeSvg />,
      x: isMobile ? '27vw' : '-34vw',
      y: isMobile ? '-19vh' : '1vh',
      bobY: [0, -9, 0],
      duration: 5.0,
    },
    {
      label: 'Inverters & Home UPS',
      renderIcon: () => <InverterNodeSvg />,
      x: isMobile ? '-27vw' : '34vw',
      y: isMobile ? '19vh' : '1vh',
      bobY: [0, 9, 0],
      duration: 4.4,
    },
    {
      label: 'Batteries',
      renderIcon: () => <BatteryBankNodeSvg />,
      x: isMobile ? '27vw' : '-25vw',
      y: isMobile ? '19vh' : '24vh',
      bobY: [0, 7, -7, 0],
      duration: 5.4,
    },
    {
      label: 'Isolation Transformers & CVT',
      renderIcon: () => <IsolationCvtNodeSvg />,
      x: isMobile ? '0px' : '25vw',
      y: isMobile ? '31vh' : '24vh',
      bobY: [0, -7, 6, 0],
      duration: 4.8,
    },
  ];

  return (
    <>
      {/* Scene 1: Landing Hero with IPS Starting Video */}
      <motion.div
        style={{ opacity: heroOpacity, filter: heroBlur, scale: heroScale, display: heroDisplay }}
        className="absolute inset-0 flex flex-col items-center justify-center px-5 md:px-10 lg:px-14 pt-[78px] pb-12 overflow-hidden pointer-events-none"
      >
        {/* Subtle luminous solar-gold & sky ambient glow */}
        <div
          className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(242,185,43,0.22) 0%, rgba(30,111,232,0.08) 55%, transparent 75%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-[-8%] h-[360px] w-[360px] rounded-full opacity-45 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(30,111,232,0.16) 0%, transparent 70%)',
          }}
        />
        <div className="mx-auto w-full max-w-[1280px] z-10 flex-shrink-0 pointer-events-auto grid gap-6 lg:grid-cols-12 lg:gap-10 items-center">
          {/* Left Copy & Metrics */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-2.5 lg:mb-3 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-[9px] lg:text-[10px] font-bold tracking-[0.16em] uppercase text-[#005CB9]">
                Powering Homes &amp; Industries with Intelligent Energy Solutions
              </span>
            </div>

            <h1
              className="font-extrabold leading-[1.06] mb-2 lg:mb-3 w-full text-slate-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, min(3.7vw, 6.2vh), 3.6rem)' }}
            >
              Reliable Power. Smarter Energy.{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F4C430 0%, #D4AF37 45%, #B8860B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 25px rgba(212,175,55,0.4))',
                }}
              >
                Complete Protection.
              </span>
            </h1>

            <p className="mb-4 lg:mb-5 max-w-xl text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-600">
              <strong className="text-slate-900">Integrated Power Systems (IPS)</strong> delivers
              Solar Power Systems, Online UPS, Servo Voltage Stabilizers, Inverters, Batteries,
              Isolation Transformers and Electrical Power Protection Solutions—from product
              selection and installation to commissioning, maintenance and after-sales support.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              <Link to="/products" className="ips-btn ips-btn-blue !min-h-[44px] !px-5 text-xs sm:text-sm">
                Explore Our Products <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="ips-btn ips-btn-ghost !min-h-[44px] !px-5 text-xs sm:text-sm">
                Get a Free Consultation
              </Link>
              <a
                href={IPS_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ips-btn !min-h-[44px] !px-5 text-xs sm:text-sm bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(37,211,102,0.7)] hover:bg-[#1ebe5d]"
              >
                <WhatsAppIcon size={17} />
                WhatsApp IPS
              </a>
            </div>

            <ul className="mt-4 lg:mt-5 hidden sm:grid w-full max-w-xl grid-cols-4 gap-2">
              {HERO_TRUST_INDICATORS.map((m) => (
                <li
                  key={m.label}
                  className="rounded-2xl border border-[#D4AF37]/30 bg-white/85 px-2.5 py-2 backdrop-blur"
                >
                  <p className="text-xs lg:text-sm font-extrabold text-slate-900">{m.value}</p>
                  <p className="text-[10px] leading-tight text-slate-500">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Starting Showcase Video (always visible on all laptop & desktop screens) */}
          <div className="lg:col-span-6 w-full">
            <HeroIntroVideo />
          </div>
        </div>
      </motion.div>

      {/* Scene 2: Fragmented Power Reality */}
      <motion.div
        style={{ display: fragDisplay }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="relative flex items-center justify-center w-full h-full">
          <motion.div
            style={{ opacity: fragTextOpacity }}
            className="absolute text-center z-20 pointer-events-none flex flex-col items-center px-4"
          >
            <p
              className="text-[11px] lg:text-xs font-bold tracking-[0.2em] uppercase mb-1"
              style={{
                background:
                  'linear-gradient(135deg, #8A6410 0%, #DFB44B 40%, #B38728 65%, #7A560C 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              YOU HAVE POWER LOADS.
            </p>
            <p
              className="text-[11px] lg:text-xs font-bold tracking-[0.2em] uppercase mb-3 lg:mb-4"
              style={{
                background:
                  'linear-gradient(135deg, #8A6410 0%, #DFB44B 40%, #B38728 65%, #7A560C 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              YOU HAVE ENERGY ASSETS.
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1]">
              But they&apos;re <br />
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #8A6410 0%, #DFB44B 40%, #B38728 65%, #7A560C 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                fragmented.
              </span>
            </h2>
          </motion.div>

          {nodes.map((node, i) => (
            <FragmentNodeCircle key={`${node.label}-${isMobile}`} node={node} index={i} progress={progress} />
          ))}
        </div>
      </motion.div>
    </>
  );
}

function FragmentNodeCircle({
  node,
  index,
  progress,
}: {
  node: FragmentNode;
  index: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0.08, 0.115, 0.185, 0.22], [0, 1, 1, 0], { clamp: true });
  const scale = useTransform(progress, [0.185, 0.22], [1, 0.78], { clamp: true });

  return (
    <motion.div style={{ opacity, scale, x: node.x, y: node.y }} className="absolute z-10">
      <motion.div
        animate={{ y: node.bobY }}
        transition={{
          duration: node.duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.25 * index,
        }}
        className="flex flex-col items-center justify-center gap-1.5 lg:gap-2 origin-center"
      >
        <div
          className="w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full p-[3px] lg:p-1"
          style={{
            background:
              'linear-gradient(135deg, #F7DC8A 0%, #DFB44B 30%, #B38728 60%, #F2CF6E 80%, #8A6410 100%)',
            boxShadow: '0 10px 26px -8px rgba(179,135,40,0.55), 0 0 0 1px rgba(138,100,16,0.25)',
          }}
        >
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
            <span className="scale-75 sm:scale-95 lg:scale-105">{node.renderIcon()}</span>
          </div>
        </div>
        <span className="max-w-[160px] sm:max-w-none sm:whitespace-nowrap text-center text-[9px] sm:text-[11px] lg:text-[12px] font-bold tracking-wider uppercase text-slate-700 bg-white/90 px-2.5 py-1 lg:px-3.5 lg:py-1 rounded-full backdrop-blur-sm border border-[#DFB44B] leading-tight">
          {node.label}
        </span>
      </motion.div>
    </motion.div>
  );
}

function Scene3PowerSphere({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0], { clamp: true });
  const scale = useTransform(progress, [0.2, 0.25, 0.4, 0.45], [0.6, 1, 1.15, 1.45], {
    clamp: true,
  });
  const display = useTransform(progress, (v) => (v >= 0.19 && v <= 0.46 ? 'flex' : 'none'));

  return (
    <motion.div
      style={{ opacity, scale, display }}
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
    >
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 420,
          height: 420,
          background:
            'radial-gradient(circle, rgba(212,175,55,0.34) 0%, rgba(184,134,11,0.12) 55%, transparent 72%)',
          filter: 'blur(28px)',
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <PowerCoreOrb size="min(360px, 76vw)" />
      <p className="mt-6 text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-ips-blue">
        Introducing the Unified Power Core
      </p>
    </motion.div>
  );
}

const ARCH_POSITIONS = [
  '-translate-x-[100px] sm:-translate-x-[190px] lg:-translate-x-[280px] -translate-y-[130px] sm:-translate-y-[155px] lg:-translate-y-[190px]',
  'translate-x-[100px] sm:translate-x-[190px] lg:translate-x-[280px] -translate-y-[130px] sm:-translate-y-[155px] lg:-translate-y-[190px]',
  '-translate-x-[100px] sm:-translate-x-[190px] lg:-translate-x-[280px] translate-y-[130px] sm:translate-y-[155px] lg:translate-y-[190px]',
  'translate-x-[100px] sm:translate-x-[190px] lg:translate-x-[280px] translate-y-[130px] sm:translate-y-[155px] lg:translate-y-[190px]',
];

const ARCH_ICONS = [SunMedium, BatteryCharging, Cpu, PlugZap];

const HERO_PILLAR_NODES = [
  {
    id: 'solar',
    title: 'Solar Systems',
    desc: 'On-Grid, Off-Grid & Hybrid PV for homes & industries.',
    gradientText: 'linear-gradient(135deg, #1456C8 0%, #0745B4 45%, #021F6D 100%)',
  },
  {
    id: 'ups',
    title: 'Online UPS',
    desc: '1kVA to 120kVA+ zero-interruption critical protection.',
    gradientText: 'linear-gradient(135deg, #FBB316 0%, #F58F04 50%, #D45F0A 100%)',
  },
  {
    id: 'servo',
    title: 'Servo · Iso · CVT',
    desc: 'Stabilizers, Isolation Transformers & voltage conditioning.',
    gradientText: 'linear-gradient(135deg, #D9AE45 0%, #B38728 55%, #8A6410 100%)',
  },
  {
    id: 'inverter',
    title: 'Inverter & Batteries',
    desc: 'Pure sine-wave backup with Exide, Amaron, Quanta & Luminous.',
    gradientText: 'linear-gradient(135deg, #5D1293 0%, #B11F9D 50%, #480478 100%)',
  },
];

function Scene4Architectures({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0], { clamp: true });
  const display = useTransform(progress, (v) => (v >= 0.39 && v <= 0.66 ? 'flex' : 'none'));

  return (
    <motion.div
      style={{ opacity, display }}
      className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {[0, 1, 2].map((ring) => (
          <motion.div
            key={ring}
            className="absolute z-10 rounded-full border border-slate-300"
            style={{ width: '100px', height: '100px' }}
            animate={{ scale: [1, 3], opacity: [0.8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: ring }}
          />
        ))}

        <motion.div
          className="absolute z-20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PowerCoreOrb size="clamp(92px, 11vw, 160px)" />
        </motion.div>

        {[45, 135, 225, 315].map((deg, idx) => (
          <div
            key={deg}
            className="absolute top-1/2 left-1/2 origin-left overflow-hidden rounded-full"
            style={{
              width: 'clamp(100px, 22vw, 260px)',
              height: 3.5,
              background: 'rgba(212,175,55,0.35)',
              transform: `rotate(${deg}deg)`,
              marginTop: -1.75,
            }}
          >
            {[0, 1, 2].map((dot) => (
              <motion.div
                key={dot}
                className="absolute top-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: '8px',
                  height: '8px',
                  background: '#FFFFFF',
                  boxShadow: '0 0 12px 3px #F4C430',
                }}
                animate={{ left: ['100%', '0%'], opacity: [0, 1, 0.2] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeIn',
                  delay: 0.6 * dot + 0.15 * idx,
                }}
              />
            ))}
          </div>
        ))}

        {HERO_PILLAR_NODES.map((pillar, idx) => (
          <PillarNode
            key={pillar.id}
            pillar={pillar}
            posClass={ARCH_POSITIONS[idx]}
            Icon={ARCH_ICONS[idx]}
            index={idx}
            progress={progress}
          />
        ))}
      </div>
    </motion.div>
  );
}

function PillarNode({
  pillar,
  posClass,
  Icon,
  index,
  progress,
}: {
  pillar: (typeof HERO_PILLAR_NODES)[number];
  posClass: string;
  Icon: typeof SunMedium;
  index: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(
    progress,
    [0.4 + 0.015 * index, 0.45 + 0.015 * index, 0.6, 0.65],
    [0, 1, 1, 0],
    { clamp: true }
  );
  const y = useTransform(progress, [0.4 + 0.015 * index, 0.45 + 0.015 * index], [22, 0], {
    clamp: true,
  });

  return (
    <motion.div
      className={`absolute flex flex-col items-center text-center max-w-[125px] sm:max-w-[180px] lg:max-w-xs ${posClass}`}
      style={{ opacity, y }}
    >
      <div className="w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-full bg-white/95 border border-amber-200/70 flex items-center justify-center mb-1.5 lg:mb-2.5 shadow-md text-[#B8860B]">
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
      </div>
      <div
        className="text-sm sm:text-lg lg:text-2xl font-extrabold mb-1 leading-tight"
        style={{
          background: pillar.gradientText,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {pillar.title}
      </div>
      <div className="text-[9px] sm:text-xs lg:text-sm text-slate-500 font-medium leading-snug">
        {pillar.desc}
      </div>
    </motion.div>
  );
}

const GATEWAY_ICONS = [ShieldCheck, Cpu, SunMedium, BatteryCharging, Activity];

function Scene5Gateways({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.6, 0.65, 0.99, 1], [0, 1, 1, 1], { clamp: true });
  const headingY = useTransform(progress, [0.6, 0.65], [20, 0], { clamp: true });
  const display = useTransform(progress, (v) => (v >= 0.59 ? 'flex' : 'none'));

  return (
    <motion.div
      style={{ opacity, display }}
      className="absolute inset-0 flex flex-col items-center justify-center pt-4 sm:pt-8"
    >
      <motion.h2
        style={{ opacity, y: headingY }}
        className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#005CB9] mb-6 sm:mb-10 lg:mb-14 text-center px-4"
      >
        Solutions for Every Industry
      </motion.h2>

      <div className="flex flex-nowrap sm:flex-wrap justify-center gap-1.5 sm:gap-5 lg:gap-7 px-2 max-w-5xl w-full">
        {INDUSTRY_SOLUTIONS.map((ind, idx) => (
          <GatewayPillar
            key={ind.id}
            gw={ind}
            Icon={GATEWAY_ICONS[idx]}
            index={idx}
            progress={progress}
          />
        ))}
      </div>
    </motion.div>
  );
}

function GatewayPillar({
  gw,
  Icon,
  index,
  progress,
}: {
  gw: (typeof INDUSTRY_SOLUTIONS)[number];
  Icon: typeof SunMedium;
  index: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(
    progress,
    [0.62 + 0.015 * index, 0.67 + 0.015 * index, 0.99, 1],
    [0, 1, 1, 1],
    { clamp: true }
  );
  const y = useTransform(progress, [0.62 + 0.015 * index, 0.67 + 0.015 * index], [38, 0], {
    clamp: true,
  });

  return (
    <motion.div style={{ opacity, y }}>
      <Link
        to={`/solutions#${gw.id}`}
        style={{ background: gw.gradient }}
        className="group relative w-[64px] h-[145px] sm:w-28 sm:h-52 lg:w-40 lg:h-72 rounded-full overflow-hidden flex flex-col items-center justify-end pb-3 lg:pb-8 border-2 border-[#F2B92B] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] flex-shrink-0 transition-transform duration-300 hover:-translate-y-2"
      >
        <div className="relative z-10 w-8 h-8 sm:w-14 sm:h-14 lg:w-20 lg:h-20 rounded-full bg-white border border-[#F2B92B]/70 shadow-md flex items-center justify-center mb-1 lg:mb-2 text-[#B8860B] group-hover:scale-105 transition-transform">
          <Icon className="w-4 h-4 sm:w-7 sm:h-7 lg:w-10 lg:h-10" strokeWidth={1.6} />
        </div>
        <div className="relative z-10 h-6 sm:h-10 lg:h-12 flex items-start justify-center px-1.5 w-full">
          <span className="text-white text-center font-bold text-[7px] sm:text-[10px] lg:text-[13px] leading-tight">
            {gw.title}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function CinematicHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const [isMobile, setIsMobile] = useState(false);

  const barColor = useTransform(scrollYProgress, [0, 0.45, 1], ['#1E6FE8', '#B8860B', '#005CB9']);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[700vh] bg-white"
      aria-label="Unified Power Core Journey"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        <Scene1And2 progress={scrollYProgress} isMobile={isMobile} />
        <Scene3PowerSphere progress={scrollYProgress} />
        <Scene4Architectures progress={scrollYProgress} />
        <Scene5Gateways progress={scrollYProgress} />

        {/* Bottom Scroll Progress Track */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 lg:w-64 h-[3px] bg-slate-200 rounded-full overflow-hidden shadow-inner">
          <motion.div
            className="h-full rounded-full"
            style={{
              backgroundColor: barColor,
              scaleX: scrollYProgress,
              transformOrigin: 'left',
            }}
          />
        </div>
        <div className="absolute bottom-4 w-max left-1/2 -translate-x-1/2 text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">
          Scroll to explore the journey
        </div>
      </div>
    </section>
  );
}
