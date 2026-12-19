import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { Lang } from '../data/portfolioData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CvCanvasViewerProps {
  url: string;
  lang: Lang;
}

export function CvCanvasViewer({ url, lang }: CvCanvasViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    const renderTasks: pdfjsLib.RenderTask[] = [];

    const renderPdf = async () => {
      setStatus('loading');
      const container = containerRef.current;
      if (!container) return;
      container.innerHTML = '';

      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch CV');
        const data = new Uint8Array(await res.arrayBuffer());
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({
          data,
          standardFontDataUrl: `${import.meta.env.BASE_URL}pdf-fonts/`,
          useSystemFonts: true,
        });

        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const targetWidth = Math.max(280, Math.min(860, (container.clientWidth || 760) - 24));
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const displayScale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: displayScale * dpr });

          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          canvas.className = 'mx-auto block h-auto w-full max-w-[860px] rounded-xl bg-white shadow-sm';
          canvas.setAttribute('aria-label', `${lang === 'ar' ? 'صفحة' : 'Page'} ${pageNum}`);
          container.appendChild(canvas);

          const task = page.render({ canvas, viewport });
          renderTasks.push(task);
          await task.promise;
        }

        if (!cancelled) setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      for (const task of renderTasks) {
        try {
          task.cancel();
        } catch {
          // ignore cancellation errors
        }
      }
      if (loadingTask) {
        loadingTask.destroy().catch(() => {
          // ignore cleanup errors
        });
      }
    };
  }, [url, lang]);

  return (
    <div className="relative max-h-[74vh] w-full overflow-y-auto rounded-[18px] border border-[var(--line)] bg-[var(--recessed)] p-3 sm:p-5">
      {status === 'loading' && (
        <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-sm text-[var(--ink-soft)]">
          <span className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--line-strong)] border-t-[var(--accent)]" />
          <span>{lang === 'ar' ? 'جاري تحميل السيرة الذاتية...' : 'Loading CV preview...'}</span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 p-6 text-center text-sm text-[var(--ink-soft)]">
          <p className="font-medium text-[var(--ink)]">
            {lang === 'ar'
              ? 'مقدرناش نعرض المعاينة هنا، تقدري تحمّلي الملف مباشرة من زرار التحميل فوق.'
              : 'Could not render the preview here. You can download the PDF directly using the button above.'}
          </p>
        </div>
      )}

      <div
        ref={containerRef}
        className={`flex flex-col gap-4 ${status === 'ready' ? 'opacity-100' : 'h-0 overflow-hidden opacity-0'}`}
      />
    </div>
  );
}
