import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { UI_COPY, type Lang, type Theme } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', key: 'home' as const },
  { id: 'about', key: 'about' as const },
  { id: 'education', key: 'education' as const },
  { id: 'certificates', key: 'certificates' as const },
  { id: 'skills', key: 'skills' as const },
  { id: 'experience', key: 'experience' as const },
  { id: 'projects', key: 'projects' as const },
  { id: 'services', key: 'services' as const },
  { id: 'achievements', key: 'achievements' as const },
  { id: 'testimonials', key: 'testimonials' as const },
];

export function Navbar({ lang, theme, onToggleLang, onToggleTheme }: NavbarProps) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--ground)]/90 backdrop-blur-md border-b border-[var(--line)]'
          : 'bg-[var(--ground)]/75 backdrop-blur-sm border-b border-[var(--line)]/50'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 md:px-7 xl:h-[70px] xl:flex-nowrap xl:py-0">
        {/* Brand mark & wordmark */}
        <a
          href="#home"
          className="order-1 flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[17px] font-semibold tracking-tight text-[var(--ink)]"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/${theme === 'dark' ? 'mark-dark.webp' : 'mark-light.webp'}`}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg object-contain"
          />
          <span>{UI_COPY.brand[lang]}</span>
        </a>

        {/* All 10 section links ALWAYS visible (single row on xl, neat wrapped row below xl — no hamburger!) */}
        <nav
          aria-label={lang === 'ar' ? 'أقسام الصفحة' : 'Sections'}
          className="order-3 flex w-full flex-wrap items-center justify-center gap-x-1 gap-y-1 border-t border-[var(--line)]/60 pt-2 xl:order-2 xl:w-auto xl:flex-nowrap xl:gap-x-0.5 xl:border-t-0 xl:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActive(item.id)}
                className={`relative whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-[12.5px] font-medium transition-colors duration-200 md:text-[13px] xl:py-1.5 ${
                  isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-soft)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-soft)]"
                  />
                )}
                {UI_COPY.nav[item.key][lang]}
              </a>
            );
          })}
        </nav>

        {/* Contact CTA, Language & Theme toggles */}
        <div className="order-2 flex shrink-0 items-center gap-2 xl:order-3">
          <a
            href="#contact"
            className="inline-flex whitespace-nowrap shrink-0 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--ground)] transition-transform duration-200 hover:scale-[1.03] sm:px-4 sm:py-2"
          >
            {UI_COPY.nav.contact[lang]}
          </a>
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)] sm:h-9 sm:w-9"
          >
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)] sm:h-9 sm:w-9"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked progress hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[var(--accent)]"
        style={{
          scaleX: smoothProgress,
          transformOrigin: lang === 'ar' ? 'right center' : 'left center',
        }}
      />
    </header>
  );
}
