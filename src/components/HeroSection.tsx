import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, animate } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { LINKS, UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { SplitHeading, MagneticButton, TiltCard, getPresetConfig } from './MotionPrimitives';
import { HeroFlightPath } from './EditorialIllustrations';

interface HeroSectionProps {
  lang: Lang;
  preset: MotionPreset;
  replayKey?: number;
  onOpenCv: () => void;
}

function RollingCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);
  const started = useRef(false);

  useEffect(() => {
    if (prefersReduced || started.current) return;
    started.current = true;
    const controls = animate(0, target, {
      duration: 1.5,
      delay: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [target, prefersReduced]);

  const formatted = target < 10 ? `0${display}` : `${display}`;
  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function HeroSection({ lang, preset, replayKey = 0, onOpenCv }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const [roleIdx, setRoleIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, preset === 'kinetic' ? 70 : 38]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, preset === 'kinetic' ? 28 : 14]);
  const planeX = useTransform(scrollYProgress, [0, 1], [0, lang === 'ar' ? -48 : 48]);
  const planeY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const roles = UI_COPY.hero.roles[lang];

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [roles.length]);

  const summaryItems = [
    {
      target: 90,
      suffix: 'h',
      label: { en: 'NTI technical training', ar: 'ساعة تدريب تقني في NTI' },
      note: { en: '90 of 120 hours completed', ar: '90 من 120 ساعة مكتملة' },
    },
    {
      target: 3,
      suffix: '',
      label: { en: 'Published case studies', ar: 'دراسات حالة منشورة' },
      note: { en: 'WAJBA, Mindly Toys & Walleva', ar: 'WAJBA و Mindly Toys و Walleva' },
    },
    {
      target: 6,
      suffix: '',
      label: { en: 'Design process steps', ar: 'مراحل في عملية التصميم' },
      note: { en: 'Understand through Usability Test', ar: 'من الفهم لحد اختبار الاستخدام' },
    },
  ];

  return (
    <section ref={heroRef} id="home" className="mx-auto max-w-[1200px] px-4 pt-3 pb-10 md:px-8 md:pt-5 md:pb-16">
      {/* Curved artboard container inspired by editorial animated studio frames */}
      <div
        className="relative overflow-hidden rounded-[32px] md:rounded-[40px] border border-[var(--line)] px-6 pt-10 pb-24 sm:px-10 md:px-14 md:pt-14 md:pb-28"
        style={{
          background:
            'linear-gradient(135deg, rgba(63, 74, 47, 0.96) 0%, rgba(95, 108, 59, 0.92) 52%, rgba(212, 198, 178, 0.94) 100%)',
        }}
      >
        {/* Soft atmospheric inner radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full bg-[#f6f1e7]/25 blur-[64px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 start-10 h-64 w-64 rounded-full bg-[#211b15]/30 blur-[70px]"
        />

        {/* Animated paper plane flight path drifting on scroll */}
        <motion.div
          style={prefersReduced ? undefined : { x: planeX, y: planeY }}
          className={`pointer-events-none absolute top-4 ${
            lang === 'ar' ? 'left-4 scale-x-[-1]' : 'right-4'
          } hidden w-64 text-[#fbf8f0]/80 lg:block`}
        >
          <HeroFlightPath className="w-full" />
        </motion.div>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-12">
          {/* Left: Typographic hierarchy */}
          <motion.div style={prefersReduced ? undefined : { y: copyY }} className="text-[#fbf8f0]">
            {/* Quiet unboxed kicker */}
            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...cfg.transition, delay: 0.1 }}
              className="mb-4 text-sm font-medium text-[#fbf8f0]/80"
            >
              {UI_COPY.hero.badge[lang]} <span aria-hidden="true">·</span>{' '}
              {lang === 'ar' ? 'الزقازيق، مصر' : 'Zagazig, Egypt'}
            </motion.p>

            <SplitHeading
              key={`hero-h1-${lang}-${preset}`}
              as="h1"
              prefix={UI_COPY.hero.helloPrefix[lang]}
              accent={UI_COPY.hero.name[lang]}
              preset={preset}
              immediate
              delay={0.18}
              className="font-display text-balance text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-[#fbf8f0]"
              accentClassName="italic font-medium text-[#e9e5dc]"
            />

            {/* Animated rotating role slot */}
            <div className="mt-4 h-9 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${lang}-${roleIdx}`}
                  initial={prefersReduced ? undefined : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? undefined : { y: -24, opacity: 0 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-xl font-medium text-[#f6f1e7]/92 md:text-2xl"
                >
                  {roles[roleIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...cfg.transition, delay: 0.38 }}
              className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.7] text-[#fbf8f0]/88 md:text-base"
            >
              {UI_COPY.hero.bio[lang]}
            </motion.p>

            {/* Primary & secondary magnetic CTAs */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...cfg.transition, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#fbf8f0] px-6 py-3 text-sm font-semibold text-[#3a2a20] shadow-md transition-transform duration-200 hover:scale-[1.03]"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#fbf8f0]/45 bg-[#211b15]/15 px-6 py-3 text-sm font-medium text-[#fbf8f0] backdrop-blur-sm transition-colors duration-200 hover:bg-[#fbf8f0]/15"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social icon row + scholarship note */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-7 flex flex-wrap items-center gap-5"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={LINKS.behance}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Behance"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fbf8f0]/30 text-xs font-bold text-[#fbf8f0] transition-colors hover:bg-[#fbf8f0] hover:text-[#3a2a20]"
                >
                  Bē
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fbf8f0]/30 text-xs font-bold text-[#fbf8f0] transition-colors hover:bg-[#fbf8f0] hover:text-[#3a2a20]"
                >
                  in
                </a>
                <a
                  href={`mailto:${LINKS.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fbf8f0]/30 text-[#fbf8f0] transition-colors hover:bg-[#fbf8f0] hover:text-[#3a2a20]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
              <span className="text-xs text-[#fbf8f0]/75">{UI_COPY.hero.note[lang]}</span>
            </motion.div>
          </motion.div>

          {/* Right: Circular Floating 3D Tilt Portrait with creative pendulum drop-in & blooming orbital rings */}
          <motion.div
            style={prefersReduced ? undefined : { y: portraitY }}
            className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[340px] lg:max-w-[370px]"
          >
            <div
              key={`portrait-stage-${preset}-${replayKey}`}
              className="relative flex h-full w-full items-center justify-center"
            >
              {/* Double expanding landing ripple halos right as the portrait settles */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: [0, 0.7, 0], scale: [0.72, 1.24, 1.5] }}
                transition={{ duration: 1.0, delay: 1.88, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#fbf8f0]/80"
              />
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.45, 0], scale: [0.8, 1.15, 1.36] }}
                transition={{ duration: 0.9, delay: 1.98, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full border border-[#e9e5dc]/70"
              />

              {/* Outer spinning dashed geometric orbit ring — blooms outward on landing */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.35, rotate: -65 }}
                animate={{ opacity: 0.88, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 98, damping: 14, delay: 1.95 }}
                className="pointer-events-none absolute -inset-7 h-[calc(100%+3.5rem)] w-[calc(100%+3.5rem)]"
              >
                <svg
                  viewBox="0 0 420 420"
                  fill="none"
                  className="animate-orbit h-full w-full"
                >
                  <circle cx="210" cy="210" r="198" stroke="#fbf8f0" strokeWidth="1.15" strokeDasharray="6 10" strokeOpacity="0.55" />
                  <circle cx="210" cy="12" r="5.5" fill="#fbf8f0" />
                  <circle cx="408" cy="210" r="4" stroke="#fbf8f0" strokeWidth="1.5" />
                </svg>
              </motion.div>

              {/* Inner counter-spinning delicate ring — blooms just before outer ring */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.42, rotate: 52 }}
                animate={{ opacity: 0.68, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 112, damping: 15, delay: 1.84 }}
                className="pointer-events-none absolute -inset-3.5 h-[calc(100%+1.75rem)] w-[calc(100%+1.75rem)]"
              >
                <svg
                  viewBox="0 0 420 420"
                  fill="none"
                  className="animate-orbit-reverse h-full w-full"
                >
                  <circle cx="210" cy="210" r="202" stroke="#fbf8f0" strokeWidth="0.9" strokeOpacity="0.4" />
                  <circle cx="66" cy="352" r="4.5" fill="#e9e5dc" />
                </svg>
              </motion.div>

              {/* Curved pendulum drop-in from above timed right after IntroLoader clears */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: -240,
                  x: lang === 'ar' ? -36 : 36,
                  rotate: lang === 'ar' ? 22 : -22,
                  scale: 0.58,
                }}
                animate={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
                transition={{
                  opacity: { duration: 0.35, delay: 1.48, ease: 'easeOut' },
                  y: { type: 'spring', stiffness: 98, damping: 11, mass: 1.15, delay: 1.48 },
                  x: { type: 'spring', stiffness: 86, damping: 12, delay: 1.48 },
                  rotate: { type: 'spring', stiffness: 76, damping: 9.5, mass: 1.1, delay: 1.52 },
                  scale: { type: 'spring', stiffness: 110, damping: 13, delay: 1.48 },
                }}
                className="h-full w-full"
              >
                <div className="animate-portrait-float h-full w-full">
                  <TiltCard
                    preset={preset}
                    spotlight={false}
                    className="relative aspect-square h-full w-full overflow-hidden rounded-full border-2 border-[#fbf8f0]/65 bg-[#2c231b]/30 ring-[6px] ring-[#fbf8f0]/15 shadow-[0_32px_68px_-20px_rgba(33,27,21,0.58)]"
                  >
                    {/* Iris aperture unmask + blur-to-sharp zoom settle */}
                    <motion.img
                      src={`${import.meta.env.BASE_URL}images/portrait.webp`}
                      alt={
                        lang === 'ar'
                          ? 'صورة جنة جهاد، مصممة UI/UX ومهندسة حاسبات'
                          : 'Portrait of Ganna Gehad, UI/UX Designer and Computer Engineer'
                      }
                      width={720}
                      height={720}
                      initial={{
                        clipPath: 'circle(8% at 50% 44%)',
                        scale: 1.38,
                        filter: 'blur(8px)',
                      }}
                      animate={{
                        clipPath: 'circle(72% at 50% 50%)',
                        scale: 1,
                        filter: 'blur(0px)',
                      }}
                      transition={{ duration: 1.05, delay: 1.58, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                    {/* Diagonal glass sheen sweep once the portrait locks in */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ x: '-130%', opacity: 0 }}
                      animate={{ x: '140%', opacity: [0, 0.85, 0] }}
                      transition={{ duration: 0.9, delay: 2.08, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-y-0 -left-1/4 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#fbf8f0]/55 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 rounded-b-full bg-gradient-to-t from-[#211b15]/35 to-transparent"
                    />
                  </TiltCard>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Overlapping crisp cream summary strip with rolling numerals (real facts only) */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cfg.transition, delay: 0.58 }}
        className="relative z-20 mx-auto -mt-14 max-w-[1040px] rounded-[24px] border border-[var(--line)] bg-[var(--surface)] px-6 py-7 shadow-[var(--shadow-soft)] md:-mt-16 md:px-10 md:py-8"
      >
        <div className="grid gap-7 sm:grid-cols-3 sm:gap-6">
          {summaryItems.map((item, idx) => (
            <div
              key={item.label.en}
              className={`flex flex-col items-start gap-1.5 ${
                idx > 0 ? 'sm:border-s sm:border-[var(--line)] sm:ps-6' : ''
              }`}
            >
              <div className="flex items-start gap-2 font-display text-3xl font-semibold tracking-tight text-[var(--ink)] md:text-4xl">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <RollingCounter target={item.target} suffix={item.suffix} />
              </div>
              <p className="text-sm font-semibold text-[var(--ink)]">{item.label[lang]}</p>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{item.note[lang]}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
