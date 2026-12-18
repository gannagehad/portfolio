import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UI_COPY, type Lang } from '../data/portfolioData';

interface IntroLoaderProps {
  lang: Lang;
  replayKey: number;
  onComplete?: () => void;
}

export function IntroLoader({ lang, replayKey, onComplete }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const t = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1050);
    return () => window.clearTimeout(t);
  }, [replayKey, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`intro-${replayKey}`}
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--ground)]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.35 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="flex items-baseline gap-0.5 font-display text-6xl font-semibold tracking-tight text-[var(--ink)]">
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                G
              </motion.span>
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-[var(--accent)]"
              >
                G
              </motion.span>
            </div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[var(--line)]">
              <motion.div
                className="h-full bg-[var(--accent)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: lang === 'ar' ? 'right center' : 'left center' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p className="text-xs tracking-wide text-[var(--ink-muted)]">{UI_COPY.loader[lang]}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
