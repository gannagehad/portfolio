import { Award, Quote } from 'lucide-react';
import { UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { Reveal, SplitHeading, TiltCard } from './MotionPrimitives';

interface AchievementsTestimonialsProps {
  lang: Lang;
  preset: MotionPreset;
}

export function AchievementsTestimonials({ lang, preset }: AchievementsTestimonialsProps) {
  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 md:px-8">
      {/* 08 · Achievements */}
      <section
        id="achievements"
        className="scroll-mt-24 rounded-[32px] border border-[var(--line)] bg-[var(--recessed)]/55 px-6 py-14 sm:px-10 md:px-14 md:py-16"
      >
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.ach.kicker[lang]}
          </p>
        </Reveal>
        <SplitHeading
          key={`ach-h2-${lang}-${preset}`}
          prefix={UI_COPY.ach.hPrefix[lang]}
          accent={UI_COPY.ach.hAccent[lang]}
          preset={preset}
          className="font-display text-balance text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <Reveal preset={preset} delay={0.12}>
          <TiltCard
            preset={preset}
            className="mt-8 flex flex-col items-start gap-4 rounded-[22px] border border-dashed border-[var(--line-strong)] bg-[var(--surface)]/80 p-7 sm:flex-row sm:items-center md:p-8"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]"
            >
              <Award className="h-5 w-5" />
            </span>
            <p className="max-w-[65ch] text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {UI_COPY.ach.line[lang]}
            </p>
          </TiltCard>
        </Reveal>
      </section>

      {/* 09 · Testimonials */}
      <section
        id="testimonials"
        className="scroll-mt-24 rounded-[32px] border border-[var(--line)] bg-[var(--surface)] px-6 py-14 sm:px-10 md:px-14 md:py-16"
      >
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.tst.kicker[lang]}
          </p>
        </Reveal>
        <SplitHeading
          key={`tst-h2-${lang}-${preset}`}
          prefix={UI_COPY.tst.hPrefix[lang]}
          accent={UI_COPY.tst.hAccent[lang]}
          preset={preset}
          className="font-display text-balance text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <Reveal preset={preset} delay={0.12}>
          <TiltCard
            preset={preset}
            className="mt-8 flex flex-col items-start gap-4 rounded-[22px] border border-dashed border-[var(--line-strong)] bg-[var(--ground)]/70 p-7 sm:flex-row sm:items-center md:p-8"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]"
            >
              <Quote className="h-5 w-5" />
            </span>
            <p className="max-w-[65ch] text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {UI_COPY.tst.line[lang]}
            </p>
          </TiltCard>
        </Reveal>
      </section>
    </div>
  );
}
