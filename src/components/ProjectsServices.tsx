import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  PROJECTS,
  SERVICES,
  PROCESS_STEPS,
  UI_COPY,
  type Lang,
  type MotionPreset,
  type ProjectItem,
} from '../data/portfolioData';
import { Reveal, SplitHeading, TiltCard } from './MotionPrimitives';
import { ProjectShowcaseCard } from './ProjectShowcaseCard';
import { SystemSpotArt, ResearchSpotArt, PrototypeSpotArt } from './EditorialIllustrations';

interface ProjectsServicesProps {
  lang: Lang;
  preset: MotionPreset;
  onSelectProject: (proj: ProjectItem) => void;
}

const SVC_ART = [SystemSpotArt, ResearchSpotArt, PrototypeSpotArt];

export function ProjectsServices({ lang, preset, onSelectProject }: ProjectsServicesProps) {
  const prefersReduced = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const visibleProjects =
    selectedFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.id === selectedFilter);

  // Subtle auto-advance through the 6 design process steps until user interacts
  useEffect(() => {
    if (paused || prefersReduced) return;
    const t = window.setInterval(() => {
      setStepIdx((i) => (i + 1) % PROCESS_STEPS.length);
    }, 4200);
    return () => window.clearInterval(t);
  }, [paused, prefersReduced]);

  const activeStep = PROCESS_STEPS[stepIdx];

  return (
    <>
      {/* SELECTED WORKS */}
      <section id="projects" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal preset={preset}>
              <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
                {UI_COPY.proj.kicker[lang]}
              </p>
            </Reveal>
            <SplitHeading
              key={`proj-h2-${lang}-${preset}`}
              prefix={UI_COPY.proj.hPrefix[lang]}
              accent={UI_COPY.proj.hAccent[lang]}
              preset={preset}
              className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
            />
          </div>

          {/* Interactive layoutId project filter / spotlight bar */}
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-[0_6px_18px_-12px_rgba(58,42,32,0.2)]">
            {[
              { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
              ...PROJECTS.map((p) => ({ id: p.id, label: `${p.num} ${p.name}` })),
            ].map((tab) => {
              const active = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-[#fbf8f0]' : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 space-y-10 md:space-y-14">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectShowcaseCard
                key={project.id}
                project={project}
                index={idx}
                lang={lang}
                preset={preset}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* SERVICES & INTERACTIVE 6-STEP PROCESS inside Deep Olive Curved Band */}
      <section id="services" className="mx-auto max-w-[1200px] px-4 py-8 md:px-8">
        <div
          className="rounded-[32px] md:rounded-[40px] px-6 py-16 text-[#fbf8f0] sm:px-10 md:px-14 md:py-22"
          style={{
            background:
              'linear-gradient(155deg, var(--olive-band) 0%, #343d26 65%, #2b3220 100%)',
          }}
        >
          <Reveal preset={preset}>
            <p className="mb-3 text-xs font-medium tracking-wide text-[#e9e5dc]/75">
              {UI_COPY.svc.kicker[lang]}
            </p>
          </Reveal>
          <SplitHeading
            key={`svc-h2-${lang}-${preset}`}
            prefix={UI_COPY.svc.hPrefix[lang]}
            accent={UI_COPY.svc.hAccent[lang]}
            preset={preset}
            className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[#fbf8f0]"
            accentClassName="italic font-medium text-[#d8e0c0]"
          />

          {/* 3 crisp cream service cards with animated SVG spot art (matches Pinterest curved cards) */}
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => {
              const Art = SVC_ART[idx % SVC_ART.length];
              return (
                <Reveal key={svc.id} preset={preset} delay={idx * 0.1}>
                  <TiltCard
                    preset={preset}
                    spotlight={false}
                    className="group flex h-full flex-col justify-between rounded-[24px] bg-[#fbf8f2] p-7 text-[#3a2a20] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.35)]"
                  >
                    <div>
                      <span className="text-xs font-semibold tabular-nums text-[#5f6c3b]">{svc.num}</span>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#3a2a20]">
                        {svc.title[lang]}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#3a2a20]/75">{svc.offer[lang]}</p>

                      <dl className="mt-6 space-y-3 border-t border-[#3a2a20]/14 pt-4 text-xs leading-relaxed">
                        <div>
                          <dt className="font-semibold text-[#3a2a20]/58">{UI_COPY.svc.problem[lang]}</dt>
                          <dd className="mt-0.5 text-[#3a2a20]/80">{svc.problem[lang]}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#5f6c3b]">{UI_COPY.svc.result[lang]}</dt>
                          <dd className="mt-0.5 font-medium text-[#3a2a20]">{svc.result[lang]}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <Art className="h-28 w-32 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-105" />
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive 6-Step Design Process Switcher */}
          <div
            className="mt-16 border-t border-[#fbf8f0]/18 pt-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <h3 className="font-display text-2xl font-semibold text-[#fbf8f0] md:text-3xl">
              {UI_COPY.svc.procPrefix[lang]}{' '}
              <em className="italic font-medium text-[#d8e0c0]">{UI_COPY.svc.procAccent[lang]}</em>
            </h3>

            {/* Interactive step rail */}
            <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {PROCESS_STEPS.map((step, i) => {
                const isSelected = i === stepIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => {
                      setStepIdx(i);
                      setPaused(true);
                    }}
                    className={`relative flex flex-col items-start rounded-2xl px-4 py-3.5 text-start transition-colors ${
                      isSelected ? 'text-[#3a2a20]' : 'text-[#fbf8f0]/75 hover:text-[#fbf8f0] hover:bg-[#fbf8f0]/8'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="processActiveBg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-0 rounded-2xl bg-[#fbf8f2]"
                      />
                    )}
                    <span className={`relative z-10 text-xs tabular-nums ${isSelected ? 'text-[#5f6c3b]' : 'opacity-65'}`}>
                      {step.num}
                    </span>
                    <span className="relative z-10 mt-1 font-display text-base font-semibold">
                      {step.title[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active step detail panel with smooth crossfade */}
            <div className="mt-6 min-h-[120px] rounded-[22px] border border-[#fbf8f0]/18 bg-[#211b15]/25 p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeStep.num}`}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between gap-4 md:flex-row md:items-center"
                >
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#fbf8f0]">
                      <span className="me-3 tabular-nums text-[#d8e0c0]">{activeStep.num}.</span>
                      {activeStep.title[lang]}
                    </p>
                    <p className="mt-2 max-w-[65ch] text-base text-[#fbf8f0]/90">{activeStep.desc[lang]}</p>
                    <p className="mt-1.5 max-w-[65ch] text-sm text-[#fbf8f0]/72">{activeStep.detail[lang]}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {PROCESS_STEPS.map((s, i) => (
                      <button
                        key={s.num}
                        type="button"
                        aria-label={s.title[lang]}
                        onClick={() => {
                          setStepIdx(i);
                          setPaused(true);
                        }}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          i === stepIdx ? 'w-7 bg-[#d8e0c0]' : 'w-2 bg-[#fbf8f0]/30 hover:bg-[#fbf8f0]/55'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
