import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, RotateCcw, X } from 'lucide-react';
import { UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';

interface MotionSwitcherProps {
  lang: Lang;
  preset: MotionPreset;
  onChangePreset: (p: MotionPreset) => void;
  onReplayIntro: () => void;
}

const PRESET_ORDER: MotionPreset[] = ['editorial', 'spring', 'kinetic'];

export function MotionSwitcher({ lang, preset, onChangePreset, onReplayIntro }: MotionSwitcherProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 end-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="w-64 rounded-[22px] border border-[var(--line)] bg-[var(--surface)]/95 p-4 shadow-[var(--shadow-deep)] backdrop-blur-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-sm font-semibold text-[var(--ink)]">{UI_COPY.motion.title[lang]}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-1.5">
              {PRESET_ORDER.map((id) => {
                const active = preset === id;
                const copy = UI_COPY.motion.presets[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangePreset(id)}
                    className={`flex w-full flex-col items-start rounded-xl border px-3.5 py-2.5 text-start transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-transparent hover:bg-[var(--recessed)]/70 text-[var(--ink-soft)]'
                    }`}
                  >
                    <span className="text-sm font-semibold">{copy.label[lang]}</span>
                    <span className="text-[11px] text-[var(--ink-muted)]">{copy.hint[lang]}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onReplayIntro();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--recessed)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{UI_COPY.motion.replay[lang]}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)]/92 px-4 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-[var(--shadow-soft)] backdrop-blur-md transition-transform duration-200 hover:scale-[1.03]"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>{UI_COPY.motion.toggle[lang]}</span>
      </button>
    </div>
  );
}
