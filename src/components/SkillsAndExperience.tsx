import { motion, useReducedMotion } from 'framer-motion';
import { SKILLS, TOOLS, EXPERIENCE, MARQUEE_WORDS, UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { Reveal, SplitHeading, TiltCard, getPresetConfig } from './MotionPrimitives';
import { ResearchSpotArt, FlowsSpotArt, SystemSpotArt } from './EditorialIllustrations';
import { ArrowUpRight } from 'lucide-react';

interface SkillsAndExperienceProps {
  lang: Lang;
  preset: MotionPreset;
}

const SKILL_ART = [ResearchSpotArt, FlowsSpotArt, SystemSpotArt];

function ToolLogo({ name }: { name: string }) {
  if (name === 'Figma') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9">
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    );
  }
  if (name === 'Miro') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9">
        <path d="M17.392 0H13.9L17 4.808 10.444 0H6.949l3.102 6.3L3.494 0H0l3.05 8.131L0 24h3.494L10.05 6.985 6.949 24h3.494L17 5.494 13.899 24h3.493L24 3.672 17.392 0z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-9 w-9">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z" />
    </svg>
  );
}

export function SkillsAndExperience({ lang, preset }: SkillsAndExperienceProps) {
  const prefersReduced = useReducedMotion();
  const cfg = getPresetConfig(preset);

  return (
    <>
      {/* SKILLS SECTION with bespoke animated editorial SVG spot illustrations */}
      <section id="skills" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.skills.kicker[lang]}
          </p>
        </Reveal>
        <SplitHeading
          key={`skills-h2-${lang}-${preset}`}
          prefix={UI_COPY.skills.hPrefix[lang]}
          accent={UI_COPY.skills.hAccent[lang]}
          preset={preset}
          className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {SKILLS.map((group, idx) => {
            const SpotArt = SKILL_ART[idx % SKILL_ART.length];
            return (
              <Reveal key={group.id} preset={preset} delay={idx * 0.1}>
                <TiltCard
                  preset={preset}
                  className="group flex h-full flex-col justify-between rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)]"
                >
                  <div className="relative z-10">
                    <span className="text-xs font-semibold tabular-nums text-[var(--accent)]">0{idx + 1}.</span>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[var(--ink)]">
                      {group.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">{group.lead[lang]}</p>

                    <ul className="mt-6 space-y-2 border-t border-[var(--line)] pt-5 text-sm text-[var(--ink)]">
                      {group.items[lang].map((item, i) => (
                        <motion.li
                          key={item}
                          initial={prefersReduced ? undefined : { opacity: 0, x: lang === 'ar' ? 10 : -10 }}
                          whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ ...cfg.transition, delay: idx * 0.05 + i * 0.03 }}
                          className="flex items-center gap-2.5"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Animated spot illustration tucked in bottom corner */}
                  <div className="mt-6 flex justify-end">
                    <SpotArt className="h-28 w-32 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-105" />
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Original Tools Band: 3 deep olive cards with circular cream brand marks */}
        <div className="mt-10">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--line)] pb-3.5">
            <h3 className="font-display text-base font-bold text-[var(--ink)]">{UI_COPY.skills.toolsTitle[lang]}</h3>
            <span className="text-[13px] text-[var(--ink-soft)]">{UI_COPY.skills.toolsHint[lang]}</span>
          </div>

          <div className="mt-5 grid items-stretch gap-5 md:grid-cols-3">
            {TOOLS.map((tool, idx) => (
              <Reveal key={tool.name} preset={preset} delay={idx * 0.07}>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tool.name}, opens ${tool.url}`}
                  className="group relative flex h-full min-h-[156px] items-center gap-5 overflow-hidden rounded-[6px] border border-[#fbf8f0]/20 bg-[#3f4a2f] px-6 py-8 text-[#fbf8f0] shadow-[0_2px_8px_rgba(58,42,32,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#fbf8f0]/40 hover:bg-[#4a5732] hover:shadow-[0_18px_36px_rgba(58,42,32,0.2)] dark:border-[#fbf8f0]/16 dark:bg-[#fbf8f0]/[0.06] dark:hover:bg-[#fbf8f0]/[0.11]"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full bg-[#fbf8f0]/95 text-[#3f4a2f] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  >
                    <ToolLogo name={tool.name} />
                  </span>
                  <span className="grid min-w-0 gap-1">
                    <span className="font-display text-[1.28rem] font-bold leading-tight tracking-tight text-[#fbf8f0]">
                      {tool.name}
                    </span>
                    <span className="text-[15px] leading-snug text-[#fbf8f0]/88">{tool.note[lang]}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute end-4 top-4 text-lg leading-none text-[#fbf8f0]/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fbf8f0]"
                  >
                    ↗
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Clear numbered disciplines grid (replaces scrolling strip) */}
        <div className="mt-12 border-t border-[var(--line)] pt-8">
          <div className="flex flex-wrap items-stretch justify-center gap-3.5">
            {MARQUEE_WORDS[lang].map((word, idx) => (
              <motion.div
                key={word}
                initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...cfg.transition, delay: idx * 0.05 }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="group flex min-w-[168px] flex-1 basis-[calc(50%-0.5rem)] items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 shadow-[0_6px_20px_-14px_rgba(58,42,32,0.18)] transition-colors duration-200 hover:border-[var(--accent)] sm:basis-[calc(33.333%-0.75rem)] lg:flex-initial lg:basis-[calc(25%-0.75rem)]"
              >
                <span className="font-display text-xs font-bold tabular-nums text-[var(--accent)]">
                  0{idx + 1}
                </span>
                <span className="font-display text-[15px] font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {word}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.exp.kicker[lang]}
          </p>
        </Reveal>
        <SplitHeading
          key={`exp-h2-${lang}-${preset}`}
          prefix={UI_COPY.exp.hPrefix[lang]}
          accent={UI_COPY.exp.hAccent[lang]}
          preset={preset}
          className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <div className="mt-12 space-y-7">
          {EXPERIENCE.map((exp, idx) => {
            const highlightTerms = [
              '90 hours',
              '90 ساعة',
              '30-hour',
              '30 ساعة',
              'Mindly Toys',
              'WAJBA',
              'Walleva',
              'Figma',
              'Behance',
              'Omnia Yosri',
              'أمنية يسري',
            ];

            const renderHighlighted = (text: string, tone: 'neutral' | 'olive' | 'outcome') => {
              const escaped = highlightTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
              const re = new RegExp(`(${escaped.join('|')})`, 'g');
              const parts = text.split(re);
              return parts.map((part, i) => {
                if (!highlightTerms.includes(part)) return part;
                const cls =
                  tone === 'outcome'
                    ? 'font-semibold text-[#3f4a2f] dark:text-[#cfe0a0] underline decoration-[#5f6c3b]/40 underline-offset-4'
                    : tone === 'olive'
                    ? 'font-semibold text-[var(--accent)]'
                    : 'font-semibold text-[#9a6a32] dark:text-[#e3b97c]';
                return (
                  <span key={`${part}-${i}`} className={cls}>
                    {part}
                  </span>
                );
              });
            };

            return (
              <Reveal key={exp.id} preset={preset} delay={idx * 0.08}>
                <TiltCard
                  preset={preset}
                  className="group rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] md:p-9"
                >
                  <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 md:flex-row md:items-end">
                    <div>
                      <p className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold tracking-wide text-[#9a6a32] dark:text-[#e3b97c]">
                          {exp.cat[lang]}
                        </span>
                        <span className="text-[var(--ink-muted)]" aria-hidden="true">·</span>
                        <span className="font-medium tabular-nums text-[var(--ink-muted)]">{exp.status[lang]}</span>
                      </p>

                      <motion.h3
                        initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ ...cfg.transition, delay: idx * 0.06 + 0.08 }}
                        className="mt-2.5 inline-block font-display text-2xl font-bold tracking-tight text-[var(--ink)] md:text-[1.72rem]"
                      >
                        {exp.title[lang]}
                        <span
                          aria-hidden="true"
                          className="mt-1 block h-[2px] w-10 rounded-full bg-[var(--accent)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
                        />
                      </motion.h3>

                      <p className="mt-2 text-sm font-medium text-[var(--accent)]">{exp.org[lang]}</p>
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] transition-all duration-200 hover:bg-[var(--accent)] hover:text-[#fbf8f0]"
                      >
                        <span>{UI_COPY.proj.viewCase[lang]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <dl className="relative z-10 mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
                    {/* 01 · Focus (Warm Ochre accent) */}
                    <motion.div
                      initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ ...cfg.transition, delay: idx * 0.06 + 0.12 }}
                      className="rounded-[18px] bg-[#9a6a32]/[0.06] p-5 dark:bg-[#e3b97c]/[0.07]"
                    >
                      <dt className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#8c5d28] dark:text-[#e3b97c]">
                        <span className="tabular-nums opacity-75">01</span>
                        <span>{UI_COPY.exp.challenge[lang]}</span>
                      </dt>
                      <motion.div
                        aria-hidden="true"
                        initial={prefersReduced ? undefined : { scaleX: 0 }}
                        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.65, delay: idx * 0.06 + 0.18, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                        className="mt-2 h-[1.5px] w-full bg-[#9a6a32]/30 dark:bg-[#e3b97c]/30"
                      />
                      <dd className="mt-3 text-sm leading-[1.72] text-[var(--ink-soft)]">
                        {renderHighlighted(exp.challenge[lang], 'neutral')}
                      </dd>
                    </motion.div>

                    {/* 02 · What I Did (Olive Sage accent) */}
                    <motion.div
                      initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ ...cfg.transition, delay: idx * 0.06 + 0.2 }}
                      className="rounded-[18px] bg-[var(--accent-soft)]/75 p-5"
                    >
                      <dt className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--accent)]">
                        <span className="tabular-nums opacity-75">02</span>
                        <span>{UI_COPY.exp.action[lang]}</span>
                      </dt>
                      <motion.div
                        aria-hidden="true"
                        initial={prefersReduced ? undefined : { scaleX: 0 }}
                        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.65, delay: idx * 0.06 + 0.26, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                        className="mt-2 h-[1.5px] w-full bg-[var(--accent)]/35"
                      />
                      <dd className="mt-3 text-sm leading-[1.72] text-[var(--ink-soft)]">
                        {renderHighlighted(exp.action[lang], 'olive')}
                      </dd>
                    </motion.div>

                    {/* 03 · Outcome (Crisp Deep Olive tinted highlight) */}
                    <motion.div
                      initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ ...cfg.transition, delay: idx * 0.06 + 0.28 }}
                      className="rounded-[18px] border border-[var(--accent)]/25 bg-[#3f4a2f]/[0.09] p-5 dark:bg-[#8d9f5e]/[0.14]"
                    >
                      <dt className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#3f4a2f] dark:text-[#cfe0a0]">
                        <span className="tabular-nums opacity-75">03</span>
                        <span>{UI_COPY.exp.result[lang]}</span>
                      </dt>
                      <motion.div
                        aria-hidden="true"
                        initial={prefersReduced ? undefined : { scaleX: 0 }}
                        whileInView={prefersReduced ? undefined : { scaleX: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.65, delay: idx * 0.06 + 0.34, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                        className="mt-2 h-[1.5px] w-full bg-[#3f4a2f]/40 dark:bg-[#cfe0a0]/40"
                      />
                      <dd className="mt-3 text-sm leading-[1.72] font-medium text-[var(--ink)]">
                        {renderHighlighted(exp.result[lang], 'outcome')}
                      </dd>
                    </motion.div>
                  </dl>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
