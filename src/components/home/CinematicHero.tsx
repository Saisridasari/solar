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
  Headphones,
  Settings,
  Wrench,
  Handshake,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  HERO_SUPPORTING_SECTORS,
  HERO_TRUST_INDICATORS,
  INDUSTRY_SOLUTIONS,
  IPS_CONTACT,
} from '../../data/powerSystemData';
import { WhatsAppIcon } from '../WhatsAppIcon';

const HERO_VIDEO_CLIPS = [
  {
    src: '/images/install-elnova-industrial-twin-rack.jpg',
    label: '01 · Industrial Elnova Online UPS & Twin Racks',
    stat: 'Online UPS',
  },
  {
    src: '/images/install-elnova-exide-powersafe.jpg',
    label: '02 · Dual Elnova UPS & Exide Powersafe Plus',
    stat: 'Critical Backup',
  },
  {
    src: '/images/install-quanta-battery-bank.jpg',
    label: '03 · Multi-Tier Amaron Quanta SMF Battery Bank',
    stat: 'SMF Storage',
  },
  {
    src: '/images/install-elnova-dual-bay-rack.jpg',
    label: '04 · Elnova Online UPS & Dual-Bay Rack Setup',
    stat: 'Turnkey Setup',
  },
  {
    src: '/images/install-elnova-exide-4tier.jpg',
    label: '05 · Elnova UPS & 4-Tier Exide Battery Bank',
    stat: 'Battery Backup',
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

/* Crisp detailed SVG illustrations for IPS's 6 core power products (matching Scene 2 design) */
function SolarPanelNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <circle cx="84" cy="30" r="14" fill="#FDB813" />
      <circle cx="84" cy="30" r="10.5" fill="#F7941D" />
      <path
        d="M84 9v4M84 47v4M63 30h4M101 30h4M69 15l3 3M96 42l3 3M99 15l-3 3M72 42l-3 3"
        stroke="#F7941D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M46 78v18M64 78v18M34 96h42" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="16,74 30,36 88,36 74,74" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="20,71 32,39 84,39 72,71" fill="#0F3D82" />
      <line x1="26" y1="55" x2="78" y2="55" stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="44" y1="39" x2="32" y2="71" stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="58" y1="39" x2="46" y2="71" stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="72" y1="39" x2="60" y2="71" stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.7" />
    </svg>
  );
}

function OnlineUpsNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="100" rx="26" ry="4" fill="#CBD5E1" fillOpacity="0.65" />
      <polygon points="74,20 86,26 86,91 74,97" fill="#0F172A" />
      <rect x="36" y="20" width="38" height="77" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="49" y="25" width="12" height="2.5" rx="1" fill="#F36F21" />
      <rect x="43" y="32" width="24" height="14" rx="2" fill="#334155" stroke="#475569" strokeWidth="1" />
      <rect x="47" y="36" width="12" height="7" rx="1" fill="#38BDF8" />
      <circle cx="62.5" cy="38" r="1.2" fill="#22C55E" />
      <circle cx="62.5" cy="41.5" r="1.2" fill="#F36F21" />
      {[52, 57, 62, 67, 72, 77, 82].map((y) => (
        <line key={y} x1="43" y1={y} x2="67" y2={y} stroke="#0F172A" strokeWidth="2.5" strokeDasharray="2 2" />
      ))}
      <circle cx="42" cy="98" r="3" fill="#0F172A" />
      <circle cx="68" cy="98" r="3" fill="#0F172A" />
    </svg>
  );
}

function ServoStabilizerNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="100" rx="28" ry="4" fill="#CBD5E1" fillOpacity="0.6" />
      <circle cx="38" cy="96" r="4" fill="#1E293B" />
      <circle cx="80" cy="96" r="4" fill="#1E293B" />
      <polygon points="78,24 90,30 90,88 78,94" fill="#475569" />
      <rect x="30" y="24" width="48" height="70" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
      <rect x="40" y="34" width="28" height="16" rx="2" fill="#0B1B3A" stroke="#334155" strokeWidth="1.5" />
      <rect x="44" y="38" width="12" height="6" rx="1" fill="#38BDF8" />
      <circle cx="62" cy="40" r="1.5" fill="#EF4444" />
      <circle cx="62" cy="45" r="1.5" fill="#22C55E" />
      {[56, 61, 66, 71, 76].map((y) => (
        <line key={y} x1="38" y1={y} x2="70" y2={y} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      ))}
      <rect x="36" y="83" width="36" height="4" rx="1.5" fill="#005CB9" />
    </svg>
  );
}

function InverterNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="88" rx="38" ry="4" fill="#CBD5E1" fillOpacity="0.6" />
      <rect x="18" y="42" width="84" height="40" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
      <rect x="18" y="42" width="84" height="10" rx="4" fill="#334155" />
      <rect x="30" y="56" width="38" height="18" rx="3" fill="#0B1B3A" stroke="#475569" strokeWidth="1.2" />
      <path d="M36 65c2-4 5-4 7 0s5 4 7 0" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="57" cy="61" r="2" fill="#22C55E" />
      <circle cx="57" cy="68" r="2" fill="#F36F21" />
      {[58, 63, 68, 73].map((y) => (
        <line key={y} x1="76" y1={y} x2="94" y2={y} stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function BatteryBankNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="96" rx="32" ry="4" fill="#CBD5E1" fillOpacity="0.6" />
      <rect x="34" y="25" width="10" height="7" rx="1.5" fill="#DC2626" />
      <rect x="76" y="25" width="10" height="7" rx="1.5" fill="#1E293B" />
      <rect x="24" y="32" width="72" height="12" rx="3" fill="#0B1B3A" />
      <rect x="26" y="44" width="68" height="48" rx="4" fill="#1D4ED8" stroke="#0B1B3A" strokeWidth="2" />
      <path d="M36 62h8M40 58v8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M76 62h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M62 50l-9 17h7l-2 15 11-18h-7l2-14z"
        fill="#FDB813"
        stroke="#F36F21"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IsolationCvtNodeSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="98" rx="34" ry="4" fill="#CBD5E1" fillOpacity="0.65" />
      {[38, 60, 82].map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y="24" width="8" height="18" rx="2" fill="#7C2D12" />
          <line x1={cx - 5.5} y1="28" x2={cx + 5.5} y2="28" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1={cx - 5.5} y1="33" x2={cx + 5.5} y2="33" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx} cy="22" r="2.5" fill="#475569" />
        </g>
      ))}
      <rect x="26" y="42" width="68" height="8" rx="2" fill="#64748B" />
      <rect x="30" y="50" width="60" height="40" rx="2" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
      {[36, 44, 52, 60, 68, 76, 84].map((x) => (
        <rect key={x} x={x - 1.5} y="53" width="3" height="34" rx="1" fill="#475569" />
      ))}
      <rect x="26" y="90" width="68" height="5" rx="1.5" fill="#334155" />
    </svg>
  );
}

function PowerCoreOrb({ size }: { size: string }) {
  return (
    <div
      className="relative rounded-full overflow-hidden flex items-center justify-center border-2 border-[#F36F21]/85"
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle at 35% 30%, #16346B 0%, #0B1B3A 62%, #060E20 100%)',
        boxShadow: '0 0 60px rgba(243,111,33,0.42), 0 16px 48px rgba(11,27,58,0.45)',
      }}
    >
      {/* Crisp Rotating Vector Globe & Orbit Rings (Zero AI Image) */}
      <svg viewBox="0 0 200 200" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="82" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.5" />
        <ellipse cx="100" cy="100" rx="38" ry="82" stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="100" cy="100" rx="64" ry="82" stroke="#60A5FA" strokeOpacity="0.28" strokeWidth="1.2" />
        <line x1="18" y1="100" x2="182" y2="100" stroke="#F36F21" strokeOpacity="0.55" strokeWidth="1.6" />
        <ellipse cx="100" cy="64" rx="72" ry="18" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1.2" />
        <ellipse cx="100" cy="136" rx="72" ry="18" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="30" fill="#0B1B3A" stroke="#F36F21" strokeWidth="3" />
        <path
          d="M104 78l-16 25h13l-3 19 20-27h-14l4-17z"
          fill="#F36F21"
          stroke="#FDBA74"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          boxShadow: 'inset 0 0 28px rgba(243,111,33,0.35)',
        }}
      />
    </div>
  );
}

interface FragmentNode {
  id: string;
  label: string;
  renderIcon: () => React.ReactNode;
  x: string;
  y: string;
  bobY: number[];
  duration: number;
}

const SCENE2_TRUST_PILLARS = [
  { icon: ShieldCheck, label: 'Reliable\nPower Protection' },
  { icon: Settings, label: 'Expert\nInstallation' },
  { icon: Wrench, label: 'AMC &\nAfter-Sales Service' },
  { icon: Handshake, label: 'Trusted by\nHospitals, Industries\n& Businesses' },
];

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
      id: 'solar-systems',
      label: 'Solar Power Systems',
      renderIcon: () => <SolarPanelNodeSvg />,
      x: isMobile ? '0px' : '-32vw',
      y: isMobile ? '-32vh' : '-22vh',
      bobY: [0, -7, 0],
      duration: 4.2,
    },
    {
      id: 'online-ups',
      label: 'Online UPS Systems',
      renderIcon: () => <OnlineUpsNodeSvg />,
      x: isMobile ? '-28vw' : '32vw',
      y: isMobile ? '-20vh' : '-22vh',
      bobY: [0, 7, 0],
      duration: 4.6,
    },
    {
      id: 'servo-stabilizer',
      label: 'Servo Stabilizers',
      renderIcon: () => <ServoStabilizerNodeSvg />,
      x: isMobile ? '28vw' : '-38vw',
      y: isMobile ? '-20vh' : '0vh',
      bobY: [0, -8, 0],
      duration: 5.0,
    },
    {
      id: 'inverters-home-ups',
      label: 'Inverters & Home UPS',
      renderIcon: () => <InverterNodeSvg />,
      x: isMobile ? '-28vw' : '38vw',
      y: isMobile ? '21vh' : '0vh',
      bobY: [0, 8, 0],
      duration: 4.4,
    },
    {
      id: 'batteries',
      label: 'Batteries',
      renderIcon: () => <BatteryBankNodeSvg />,
      x: isMobile ? '28vw' : '-32vw',
      y: isMobile ? '21vh' : '22vh',
      bobY: [0, 6, -6, 0],
      duration: 5.4,
    },
    {
      id: 'isolation-cvt',
      label: 'Isolation Transformers & CVT',
      renderIcon: () => <IsolationCvtNodeSvg />,
      x: isMobile ? '0px' : '32vw',
      y: isMobile ? '33vh' : '22vh',
      bobY: [0, -6, 6, 0],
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

            <p className="mb-3 max-w-xl text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-600">
              <strong className="text-slate-900">Integrated Power Systems (IPS)</strong> provides
              complete power backup, voltage protection and solar energy solutions for residential,
              commercial, healthcare and industrial applications. From Online UPS Systems and Servo
              Voltage Stabilizers to Batteries, Inverters and Solar Rooftop Systems, we offer
              reliable products backed by professional installation, commissioning, maintenance and
              after-sales support.
            </p>

            <p className="mb-4 text-[11px] font-bold text-[#005CB9] leading-snug">
              {HERO_SUPPORTING_SECTORS.join(' • ')}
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

      {/* Scene 2: Our Integrated Solutions (matching reference 1st image) */}
      <motion.div
        style={{ display: fragDisplay }}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#F4F7FC] via-[#FFFFFF] to-[#F7F9FC] pointer-events-none"
      >
        {/* Subtle diagonal light facets */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <polygon points="0,0 400,0 160,700 0,700" fill="#E8EEF7" fillOpacity="0.45" />
          <polygon points="1040,0 1440,0 1440,700 1240,700" fill="#E8EEF7" fillOpacity="0.45" />
        </svg>

        <div className="relative flex items-center justify-center w-full h-full">
          <motion.div
            style={{ opacity: fragTextOpacity }}
            className="relative z-20 pointer-events-auto flex flex-col items-center text-center px-4 max-w-[320px] sm:max-w-[520px]"
          >
            {/* Eyebrow flanked by orange lines */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-2">
              <span className="h-[2px] w-6 sm:w-10 rounded-full bg-[#F36F21]" />
              <p className="text-[10px] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#0B1B3A]">
                YOUR POWER NEEDS.
              </p>
              <span className="h-[2px] w-6 sm:w-10 rounded-full bg-[#F36F21]" />
            </div>

            {/* Display Headline */}
            <h2 className="font-extrabold tracking-tight text-[#0B1B3A] leading-[1.05] text-3xl sm:text-5xl lg:text-[54px]">
              Our Integrated{' '}
              <span className="relative block sm:inline-block text-[#F36F21]">
                Solutions.
                <svg
                  viewBox="0 0 280 22"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-[180px] sm:w-full h-3.5 sm:h-4"
                >
                  <path
                    d="M6 16C76 5 186 4 274 14"
                    stroke="#F36F21"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-5 text-[11px] sm:text-sm lg:text-[15px] leading-relaxed font-medium text-[#334155]">
              Complete power protection, backup and solar energy solutions for homes, businesses
              and industries.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F36F21] px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs lg:text-sm font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(243,111,33,0.75)] hover:bg-[#c94e08] transition-all"
              >
                Explore Our Solutions <ArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0B1B3A] bg-white px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs lg:text-sm font-extrabold text-[#0B1B3A] hover:bg-[#EEF4FB] transition-all"
              >
                <Headphones size={14} />
                Talk to Our Power Experts
              </Link>
            </div>

            {/* 4 Horizontal Trust Pillars */}
            <div className="mt-5 hidden sm:grid w-full max-w-lg grid-cols-4 gap-1">
              {SCENE2_TRUST_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className={`flex flex-col items-center px-1.5 text-center ${
                      idx > 0 ? 'border-l border-slate-300/80' : ''
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.9} className="text-[#0B1B3A] mb-1" />
                    <p className="whitespace-pre-line text-[9.5px] lg:text-[10.5px] font-bold leading-tight text-[#1E293B]">
                      {pillar.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {nodes.map((node, i) => (
            <FragmentNodeCircle key={`${node.id}-${isMobile}`} node={node} index={i} progress={progress} />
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
    <motion.div style={{ opacity, scale, x: node.x, y: node.y }} className="absolute z-10 pointer-events-auto">
      <motion.div
        animate={{ y: node.bobY }}
        transition={{
          duration: node.duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.25 * index,
        }}
        className="flex flex-col items-center justify-center origin-center"
      >
        <Link to={`/products#${node.id}`} className="group flex flex-col items-center">
          <div className="w-14 h-14 sm:w-22 sm:h-22 lg:w-28 lg:h-28 rounded-full border-[3px] border-[#F36F21] bg-white shadow-[0_12px_28px_-10px_rgba(11,27,58,0.25)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            {node.renderIcon()}
          </div>
          <span className="-mt-2.5 relative z-10 max-w-[155px] sm:max-w-none sm:whitespace-nowrap text-center text-[8.5px] sm:text-[10px] lg:text-[11px] font-extrabold tracking-wide uppercase text-[#0B1B3A] bg-white px-2.5 py-0.5 lg:px-3.5 lg:py-1 rounded-full border-[1.5px] border-[#F36F21]/85 shadow-sm leading-tight transition-colors group-hover:bg-[#F36F21] group-hover:text-white">
            {node.label}
          </span>
        </Link>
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
