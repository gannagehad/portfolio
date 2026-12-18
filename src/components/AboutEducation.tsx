import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Compass, Layers } from 'lucide-react';
import { EDUCATION, UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { Reveal, SplitHeading, InkHighlight, TiltCard, getPresetConfig } from './MotionPrimitives';

interface AboutEducationProps {
  lang: Lang;
  preset: MotionPreset;
  onOpenCert: () => void;
}

const STEP_ICONS = [GraduationCap, Compass, Layers];

export function AboutEducation({ lang, preset, onOpenCert }: AboutEducationProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.about.kicker[lang]}
          </p>
        </Reveal>
        <SplitHeading
          key={`about-h2-${lang}-${preset}`}
          prefix={UI_COPY.about.hPrefix[lang]}
          accent={UI_COPY.about.hAccent[lang]}
          preset={preset}
          className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <Reveal preset={preset} delay={0.12} className="flex flex-col justify-center space-y-6">
            <p className="font-display text-xl font-medium leading-[1.45] text-[var(--ink)] md:text-2xl">
              {UI_COPY.about.hook[lang]}
            </p>
            <p className="max-w-[65ch] text-[15.5px] leading-[1.78] text-[var(--ink-soft)]">
              {UI_COPY.about.p1Start[lang]}{' '}
              <InkHighlight rtl={lang === 'ar'}>
                <span className="font-medium text-[var(--ink)]">{UI_COPY.about.p1Mark[lang]}</span>
              </InkHighlight>{' '}
              {UI_COPY.about.p1End[lang]}
            </p>
            <p className="max-w-[65ch] text-[15.5px] leading-[1.78] text-[var(--ink-soft)]">
              {UI_COPY.about.p2[lang]}
            </p>
          </Reveal>

          <Reveal preset={preset} delay={0.22}>
            <TiltCard
              preset={preset}
              className="h-full rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] md:p-8"
            >
              <h3 className="mb-5 font-display text-lg font-semibold text-[var(--ink)]">
                {UI_COPY.about.factsTitle[lang]}
              </h3>
              <dl className="divide-y divide-[var(--line)]">
                {UI_COPY.about.facts.map((fact, idx) => (
                  <motion.div
                    key={fact.k.en}
                    initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? 12 : -12 }}
                    whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...cfg.transition, delay: idx * 0.04 }}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="shrink-0 text-[var(--ink-muted)]">{fact.k[lang]}</dt>
                    <dd className="text-end font-medium text-[var(--ink)]">{fact.v[lang]}</dd>
                  </motion.div>
                ))}
              </dl>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* EDUCATION & STAGGERED SYLLABUS-STYLE TIMELINE */}
      <section id="education" className="mx-auto max-w-[1200px] px-4 py-6 md:px-8">
        <div className="rounded-[32px] md:rounded-[40px] border border-[var(--line)] bg-[var(--recessed)]/65 px-6 py-16 sm:px-10 md:px-14 md:py-20">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Reveal preset={preset}>
                <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
                  {UI_COPY.edu.kicker[lang]}
                </p>
              </Reveal>
              <SplitHeading
                key={`edu-h2-${lang}-${preset}`}
                prefix={UI_COPY.edu.hPrefix[lang]}
                accent={UI_COPY.edu.hAccent[lang]}
                preset={preset}
                className="font-display text-balance text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
              />
            </div>
          </div>

          {/* Scroll-drawn spine with staggered milestone rows */}
          <div ref={timelineRef} className="relative mt-14 ps-10 md:ps-16">
            {/* Static subtle track */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 start-[14px] top-4 w-[1.5px] bg-[var(--line)] md:start-[22px]"
            />
            {/* Live scroll-drawn olive line */}
            <motion.div
              aria-hidden="true"
              className="absolute bottom-4 start-[14px] top-4 w-[2px] bg-[var(--accent)] md:start-[22px]"
              style={{
                scaleY: prefersReduced ? 1 : spineScale,
                transformOrigin: 'top center',
              }}
            />

            <div className="space-y-8 md:space-y-10">
              {EDUCATION.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <motion.article
                    key={item.id}
                    initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? -24 : 24 }}
                    whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{ ...cfg.transition, delay: idx * 0.08 }}
                    className={`relative rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1 md:p-8 ${
                      idx === 1 ? 'md:ms-10' : idx === 2 ? 'md:ms-4' : ''
                    }`}
                  >
                    {/* Animated timeline node icon */}
                    <motion.span
                      initial={prefersReduced ? undefined : { scale: 0.4, opacity: 0 }}
                      whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ ...cfg.transition, delay: idx * 0.1 + 0.1 }}
                      aria-hidden="true"
                      className={`absolute top-7 -start-[40px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--ground)] text-[var(--accent)] md:-start-[54px] ${
                        idx === 1 ? 'md:-start-[94px]' : idx === 2 ? 'md:-start-[70px]' : ''
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </motion.span>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-muted)]">
                      <span className="font-medium tabular-nums text-[var(--accent)]">{item.period[lang]}</span>
                      {item.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.status[lang]}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ink)] md:text-2xl">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--ink-soft)]">{item.org[lang]}</p>
                    <p className="mt-3 max-w-[66ch] text-[15px] leading-relaxed text-[var(--ink-soft)]">
                      {item.body[lang]}
                    </p>

                    {item.tags && (
                      <p className="mt-4 text-xs text-[var(--ink-muted)]">
                        {item.tags[lang].join(' · ')}
                      </p>
                    )}

                    {item.hasCert && (
                      <button
                        type="button"
                        onClick={onOpenCert}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-all hover:gap-2.5"
                      >
                        <span>{UI_COPY.edu.certView[lang]}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Certificates pair inside same rhythm */}
          <div id="certificates" className="mt-20 scroll-mt-24">
            <Reveal preset={preset}>
              <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
                {UI_COPY.edu.certKicker[lang]}
              </p>
            </Reveal>
            <SplitHeading
              key={`cert-h2-${lang}-${preset}`}
              prefix={UI_COPY.edu.certPrefix[lang]}
              accent={UI_COPY.edu.certAccent[lang]}
              preset={preset}
              className="font-display text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
            />

            <div className="mt-9 grid items-stretch gap-6 md:grid-cols-2">
              <Reveal preset={preset} delay={0.08}>
                <TiltCard
                  preset={preset}
                  onClick={onOpenCert}
                  className="group flex h-full cursor-pointer flex-col rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-[var(--recessed)]">
                    <img
                      src={`${import.meta.env.BASE_URL}images/certificate.webp`}
                      alt="Route IT Training Center UI/UX Design Diploma Certificate"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex flex-1 flex-col px-1">
                    <span className="text-xs text-[var(--ink-muted)] tabular-nums">{UI_COPY.edu.certDate[lang]}</span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--ink)]">
                      {EDUCATION[2].title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">{EDUCATION[2].org[lang]}</p>
                    <div className="mt-auto pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                        {UI_COPY.edu.certView[lang]}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal preset={preset} delay={0.16}>
                <TiltCard
                  preset={preset}
                  className="flex h-full flex-col rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]"
                >
                  <div
                    className="relative flex aspect-[16/11] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-dashed border-[var(--line-strong)]"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, rgba(95, 108, 59, 0.16), transparent 65%), var(--recessed)',
                    }}
                  >
                    <span className="font-display text-lg font-semibold text-[var(--ink)]">
                      {UI_COPY.edu.inProgress[lang]}
                    </span>
                    <span className="mt-1 text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? '90 / 120 ساعة تقنية' : '90 / 120 technical hours'}
                    </span>
                    <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-[var(--line)]">
                      <motion.div
                        className="h-full rounded-full bg-[var(--accent)]"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 0.75 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                      />
                    </div>
                  </div>
                  <div className="mt-5 flex flex-1 flex-col px-1">
                    <span className="text-xs text-[var(--ink-muted)] tabular-nums">{EDUCATION[1].period[lang]}</span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--ink)]">
                      {EDUCATION[1].title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">{EDUCATION[1].org[lang]}</p>
                    <p className="mt-3 text-xs text-[var(--ink-muted)]">
                      {EDUCATION[1].tags?.[lang].join(' · ')}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
