import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useVelocity,
  useReducedMotion,
} from 'framer-motion';
import type { MotionPreset } from '../data/portfolioData';

export function getPresetConfig(preset: MotionPreset) {
  if (preset === 'spring') {
    return {
      transition: { type: 'spring' as const, stiffness: 280, damping: 24, mass: 0.85 },
      revealY: 32,
      stagger: 0.065,
      parallaxRange: 34,
      tiltDeg: 7,
      scaleHover: 1.028,
    };
  }
  if (preset === 'kinetic') {
    return {
      transition: { type: 'spring' as const, stiffness: 420, damping: 28, mass: 0.7 },
      revealY: 44,
      stagger: 0.048,
      parallaxRange: 56,
      tiltDeg: 10,
      scaleHover: 1.04,
    };
  }
  // Editorial default
  return {
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] as const },
    revealY: 22,
    stagger: 0.055,
    parallaxRange: 24,
    tiltDeg: 4.5,
    scaleHover: 1.018,
  };
}

interface RevealProps {
  children: React.ReactNode;
  preset: MotionPreset;
  delay?: number;
  className?: string;
  y?: number;
  immediate?: boolean;
}

export function Reveal({ children, preset, delay = 0, className = '', y, immediate = false }: RevealProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const offset = y ?? cfg.revealY;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: offset }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={!immediate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ ...cfg.transition, delay }}
    >
      {children}
    </motion.div>
  );
}

interface SplitHeadingProps {
  prefix: string;
  accent?: string;
  preset: MotionPreset;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentClassName?: string;
  immediate?: boolean;
  delay?: number;
}

export function SplitHeading({
  prefix,
  accent,
  preset,
  as = 'h2',
  className = '',
  accentClassName = 'italic text-[var(--accent)] font-medium',
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const prefixWords = prefix.split(/\s+/).filter(Boolean);
  const accentWords = accent ? accent.split(/\s+/).filter(Boolean) : [];
  const allWords = [
    ...prefixWords.map((w) => ({ w, isAccent: false })),
    ...accentWords.map((w) => ({ w, isAccent: true })),
  ];

  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {prefix} {accent && <em className={accentClassName}>{accent}</em>}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {allWords.map((item, idx) => (
        <span key={`${item.w}-${idx}`} className="inline-block overflow-hidden align-top me-[0.26em] pb-[0.06em]">
          <motion.span
            className={`inline-block ${item.isAccent ? accentClassName : ''}`}
            initial={{ y: '115%', opacity: 0, rotate: preset === 'kinetic' ? 3 : 0 }}
            animate={immediate ? { y: '0%', opacity: 1, rotate: 0 } : undefined}
            whileInView={!immediate ? { y: '0%', opacity: 1, rotate: 0 } : undefined}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              ...cfg.transition,
              delay: delay + idx * cfg.stagger,
            }}
          >
            {item.w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({ children, className = '', strength = 0.28 }: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  preset: MotionPreset;
  className?: string;
  spotlight?: boolean;
  onClick?: () => void;
}

export function TiltCard({ children, preset, className = '', spotlight = true, onClick }: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [cfg.tiltDeg, -cfg.tiltDeg]), {
    stiffness: 220,
    damping: 22,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-cfg.tiltDeg, cfg.tiltDeg]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    if (spotlight) {
      setSpot({ x: px * 100, y: py * 100, active: true });
    }
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    if (spotlight) setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        prefersReduced
          ? undefined
          : {
              rotateX: rx,
              rotateY: ry,
              transformPerspective: 980,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(95, 108, 59, 0.14), transparent 65%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

interface InkHighlightProps {
  children: React.ReactNode;
  rtl?: boolean;
}

export function InkHighlight({ children, rtl = false }: InkHighlightProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className="relative inline-block px-1">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[2px] top-[14%] -z-10 rounded-[4px]"
        style={{
          backgroundColor: 'var(--mark-bg)',
          transformOrigin: rtl ? 'right center' : 'left center',
        }}
        initial={{ scaleX: prefersReduced ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      {children}
    </span>
  );
}

interface ParallaxMediaProps {
  src: string;
  alt: string;
  preset: MotionPreset;
  className?: string;
  onClick?: () => void;
  overlayLabel?: string;
}

export function ParallaxMedia({ src, alt, preset, className = '', onClick, overlayLabel }: ParallaxMediaProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-cfg.parallaxRange, cfg.parallaxRange]);

  return (
    <motion.div
      ref={wrapRef}
      onClick={onClick}
      initial={prefersReduced ? undefined : { clipPath: 'inset(12% 0% 0% 0% round 22px)', opacity: 0.4 }}
      whileInView={prefersReduced ? undefined : { clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[22px] bg-[var(--recessed)] cursor-pointer ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        style={prefersReduced ? undefined : { y, scale: 1.09 }}
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.13]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211b15]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {overlayLabel && (
        <span className="pointer-events-none absolute bottom-4 end-4 rounded-full bg-[var(--ground)]/95 px-4 py-1.5 text-xs font-medium text-[var(--ink)] shadow-sm opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {overlayLabel}
        </span>
      )}
    </motion.div>
  );
}

interface ScrollMarqueeProps {
  words: string[];
  preset: MotionPreset;
}

export function ScrollMarquee({ words, preset }: ScrollMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVel = useSpring(velocity, { stiffness: 200, damping: 32 });
  const skew = useTransform(smoothVel, [-1800, 1800], preset === 'kinetic' ? [-5, 5] : [-2, 2]);
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div
      className="marquee-wrap relative w-full overflow-hidden border-y border-[var(--line)] py-4 select-none"
      aria-hidden="true"
    >
      <motion.div
        style={prefersReduced ? undefined : { skewX: skew }}
        className="marquee-animate flex w-max items-center gap-8 will-change-transform"
      >
        {repeated.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="flex items-center gap-8 whitespace-nowrap font-display text-lg font-medium tracking-tight text-[var(--ink-soft)] md:text-xl"
          >
            <span>{word}</span>
            <span className="text-[var(--accent)] opacity-60">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
