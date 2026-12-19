import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Download } from 'lucide-react';
import { LINKS, UI_COPY, type Lang, type ProjectItem } from '../data/portfolioData';
import { CvCanvasViewer } from './CvCanvasViewer';

interface LightboxModalsProps {
  lang: Lang;
  certOpen: boolean;
  onCloseCert: () => void;
  cvOpen: boolean;
  onCloseCv: () => void;
  project: ProjectItem | null;
  onCloseProject: () => void;
}

export function LightboxModals({
  lang,
  certOpen,
  onCloseCert,
  cvOpen,
  onCloseCv,
  project,
  onCloseProject,
}: LightboxModalsProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseCert();
        onCloseCv();
        onCloseProject();
      }
    };
    if (certOpen || cvOpen || project) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [certOpen, cvOpen, project, onCloseCert, onCloseCv, onCloseProject]);

  return (
    <>
      {/* Certificate Modal */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onCloseCert}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#18130f]/82 p-4 backdrop-blur-sm md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Route IT Training Center UI/UX Design Diploma Certificate"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[960px] overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-2xl md:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-display text-base font-semibold text-[var(--ink)] md:text-lg">
                  {lang === 'ar'
                    ? 'دبلومة تصميم UI/UX — Route IT Training Center'
                    : 'UI/UX Design Diploma — Route IT Training Center'}
                </p>
                <button
                  type="button"
                  onClick={onCloseCert}
                  aria-label={UI_COPY.edu.certClose[lang]}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-hidden rounded-[18px] bg-[var(--recessed)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/certificate.webp`}
                  alt="Route IT Training Center Certificate"
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>
              <p className="mt-3 text-xs text-[var(--ink-muted)]">{UI_COPY.edu.certNote[lang]}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CV Preview Modal (stays in the same tab) */}
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onCloseCv}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#18130f]/82 p-4 backdrop-blur-sm md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'السيرة الذاتية — جنة جهاد' : 'CV — Ganna Gehad'}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[980px] flex-col overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-2xl md:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-base font-semibold text-[var(--ink)] md:text-lg">
                  {lang === 'ar' ? 'السيرة الذاتية — جنة جهاد' : 'Curriculum Vitae — Ganna Gehad'}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={LINKS.cv}
                    download="Ganna-Gehad-CV.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--ground)] transition-transform hover:scale-[1.03]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={onCloseCv}
                    aria-label={UI_COPY.edu.certClose[lang]}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <CvCanvasViewer url={LINKS.cv} lang={lang} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Case Study Quick Preview Modal */}
      <AnimatePresence>
        {project && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onCloseProject}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-[#18130f]/82 p-4 backdrop-blur-sm md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[920px] overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[var(--recessed)]">
                <img src={project.image} alt={project.alt[lang]} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={onCloseProject}
                  aria-label={UI_COPY.edu.certClose[lang]}
                  className="absolute top-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ground)]/92 text-[var(--ink)] shadow-md transition-transform hover:scale-105"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{project.num}</span> ·{' '}
                    {project.category[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">{project.name}</h3>
                  <p className="mt-1.5 max-w-[54ch] text-sm text-[var(--ink-soft)]">{project.goal[lang]}</p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--ground)] transition-transform hover:scale-[1.03]"
                >
                  <span>{UI_COPY.proj.viewCase[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
