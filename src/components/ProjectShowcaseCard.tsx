import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { UI_COPY, type Lang, type MotionPreset, type ProjectItem } from '../data/portfolioData';
import { MagneticButton, getPresetConfig } from './MotionPrimitives';

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  index: number;
  lang: Lang;
  preset: MotionPreset;
  onSelect: (proj: ProjectItem) => void;
}

export function ProjectShowcaseCard({ project, index, lang, preset, onSelect }: ProjectShowcaseCardProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const flip = index % 2 === 1;

  const cardRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Scroll-scrubbed card depth (scales smoothly from 0.94 -> 1 as card enters)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 92%', 'start 32%'],
  });
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.7], [0.45, 1]);
  const smoothScale = useSpring(cardScale, { stiffness: 160, damping: 24 });

  // Inner image scroll parallax
  const { scrollYProgress: imgProgress } = useScroll({
    target: mediaRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(
    imgProgress,
    [0, 1],
    [-cfg.parallaxRange * 1.15, cfg.parallaxRange * 1.15]
  );

  // Interactive 3D tilt + specular glass sheen following mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 210, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 210, damping: 22 });
  const [sheen, setSheen] = useState({ x: 50, y: 50 });

  const handleMediaMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !mediaRef.current) return;
    const rect = mediaRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSheen({ x: px * 100, y: py * 100 });
  };

  const handleMediaLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={prefersReduced ? undefined : { opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
      style={
        prefersReduced
          ? undefined
          : {
              scale: smoothScale,
              opacity: cardOpacity,
            }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[30px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-deep)] sm:p-8 lg:p-10"
    >
      {/* Subtle animated olive corner wash that deepens on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -end-20 h-64 w-64 rounded-full bg-[var(--accent)]/12 blur-[68px] transition-opacity duration-500 opacity-50 group-hover:opacity-100"
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* TEXT COLUMN */}
        <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : 'lg:order-1'}`}>
          {/* Editorial Index & Category */}
          <div className="flex items-center gap-3">
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? 12 : -12 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...cfg.transition, delay: 0.08 }}
              className="font-display text-3xl font-bold leading-none tabular-nums text-[var(--accent)] md:text-4xl"
            >
              {project.num}
            </motion.span>
            <div className="h-[1px] flex-1 bg-[var(--line)]">
              <motion.div
                initial={prefersReduced ? undefined : { scaleX: 0 }}
                whileInView={prefersReduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                className="h-full w-full bg-[var(--accent)]/60"
              />
            </div>
            <span className="shrink-0 text-xs font-medium text-[var(--ink-muted)]">
              {project.category[lang]}
            </span>
          </div>

          {/* Masked Slide-Up Title */}
          <div className="mt-4 overflow-hidden">
            <motion.h3
              initial={prefersReduced ? undefined : { y: '100%', opacity: 0 }}
              whileInView={prefersReduced ? undefined : { y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...cfg.transition, delay: 0.16 }}
              className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] md:text-[2.6rem] md:leading-[1.08]"
            >
              {project.name}
            </motion.h3>
          </div>

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...cfg.transition, delay: 0.24 }}
            className="mt-3 text-[15.5px] leading-relaxed text-[var(--ink-soft)]"
          >
            {project.desc[lang]}
          </motion.p>

          {/* Animated Goal & Scope blocks */}
          <dl className="mt-6 space-y-3">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? 14 : -14 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...cfg.transition, delay: 0.3 }}
              className="rounded-2xl bg-[var(--accent-soft)]/70 px-4 py-3.5"
            >
              <dt className="text-[11px] font-bold tracking-wide text-[var(--accent)]">
                {UI_COPY.proj.goal[lang]}
              </dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink)]">
                {project.goal[lang]}
              </dd>
            </motion.div>

            {project.scope && (
              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? 14 : -14 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ ...cfg.transition, delay: 0.38 }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--ground)]/70 px-4 py-3.5"
              >
                <dt className="text-[11px] font-bold tracking-wide text-[var(--ink-muted)]">
                  {UI_COPY.proj.scope[lang]}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {project.scope[lang]}
                </dd>
              </motion.div>
            )}
          </dl>

          {project.collab && (
            <p className="mt-4 text-xs font-medium text-[#9a6a32] dark:text-[#e3b97c]">
              {project.collab[lang]}
            </p>
          )}

          {/* Magnetic Animated CTA & Quick Preview */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--ground)] transition-colors duration-300"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100"
                />
                <span className="relative z-10">{UI_COPY.proj.viewCase[lang]}</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-soft)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{UI_COPY.proj.preview[lang]}</span>
            </button>
          </div>
        </div>

        {/* INTERACTIVE 3D TILT + CURTAIN REVEAL MEDIA COLUMN */}
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : 'lg:order-2'}`}>
          <motion.div
            ref={mediaRef}
            onClick={() => onSelect(project)}
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handleMediaMove}
            onMouseLeave={handleMediaLeave}
            initial={
              prefersReduced
                ? undefined
                : { clipPath: 'inset(14% 0% 0% 0% round 22px)', opacity: 0.35 }
            }
            whileInView={
              prefersReduced
                ? undefined
                : { clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX: rx,
                    rotateY: ry,
                    transformPerspective: 1050,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--recessed)] shadow-[var(--shadow-soft)]"
          >
            {/* Parallax & subtle hover zoom artwork */}
            <motion.img
              src={project.image}
              alt={project.alt[lang]}
              referrerPolicy="no-referrer"
              style={prefersReduced ? undefined : { y: imgY, scale: hovered ? 1.13 : 1.08 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover will-change-transform"
            />

            {/* Diagonal interactive glass sheen sweep following pointer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: hovered ? 1 : 0,
                background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(251, 248, 240, 0.28), transparent 60%)`,
              }}
            />

            {/* Subtle dark bottom scrim on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211b15]/55 via-transparent to-transparent transition-opacity duration-300"
              style={{ opacity: hovered ? 1 : 0 }}
            />

            {/* Spring floating Preview badge on hover */}
            <motion.div
              initial={false}
              animate={{
                opacity: hovered ? 1 : 0,
                y: hovered ? 0 : 14,
                scale: hovered ? 1 : 0.92,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="pointer-events-none absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-full bg-[#fbf8f2]/95 px-4 py-2 text-xs font-semibold text-[#3a2a20] shadow-lg backdrop-blur-sm"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#5f6c3b]" />
              <span>{UI_COPY.proj.preview[lang]}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
