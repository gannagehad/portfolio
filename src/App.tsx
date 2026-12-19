import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { UI_COPY, type Lang, type Theme, type MotionPreset, type ProjectItem } from './data/portfolioData';
import { Atmosphere } from './components/Atmosphere';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducation } from './components/AboutEducation';
import { SkillsAndExperience } from './components/SkillsAndExperience';
import { ProjectsServices } from './components/ProjectsServices';
import { AchievementsTestimonials } from './components/AchievementsTestimonials';
import { ContactFooter } from './components/ContactFooter';
import { LightboxModals } from './components/LightboxModals';
import { MotionSwitcher } from './components/MotionSwitcher';

function getInitialLang(): Lang {
  try {
    return localStorage.getItem('gg-lang') === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('gg-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialPreset(): MotionPreset {
  try {
    const saved = localStorage.getItem('gg-motion');
    if (saved === 'editorial' || saved === 'spring' || saved === 'kinetic') return saved;
  } catch {
    // ignore
  }
  return 'spring';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [preset, setPreset] = useState<MotionPreset>(getInitialPreset);
  const [replayKey, setReplayKey] = useState(0);
  const [certOpen, setCertOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showFloatingCta, setShowFloatingCta] = useState(true);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let ticking = false;

    const update = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 16) {
        setShowFloatingCta(true);
      } else if (currentY > lastY) {
        setShowFloatingCta(false);
      } else if (currentY < lastY) {
        setShowFloatingCta(true);
      }
      lastY = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title =
      lang === 'ar'
        ? 'جنة جهاد — مصممة UI/UX | مهندسة حاسبات'
        : 'Ganna Gehad — UI/UX Designer | Computer Engineer';
    try {
      localStorage.setItem('gg-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('gg-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('gg-motion', preset);
    } catch {
      // ignore
    }
  }, [preset]);

  const handleToggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  const handleToggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative isolate min-h-screen overflow-x-clip">
        <Atmosphere />
        <IntroLoader lang={lang} replayKey={replayKey} />

        <div className="relative z-10">
          <Navbar
            lang={lang}
            theme={theme}
            onToggleLang={handleToggleLang}
            onToggleTheme={handleToggleTheme}
          />

          <main id="main">
            <HeroSection
              lang={lang}
              preset={preset}
              replayKey={replayKey}
              onOpenCv={() => setCvOpen(true)}
            />
            <AboutEducation
              lang={lang}
              preset={preset}
              onOpenCert={() => setCertOpen(true)}
            />
            <SkillsAndExperience lang={lang} preset={preset} />
            <ProjectsServices
              lang={lang}
              preset={preset}
              onSelectProject={setSelectedProject}
            />
            <AchievementsTestimonials lang={lang} preset={preset} />
            <ContactFooter lang={lang} preset={preset} />
          </main>
        </div>

        <LightboxModals
          lang={lang}
          certOpen={certOpen}
          onCloseCert={() => setCertOpen(false)}
          cvOpen={cvOpen}
          onCloseCv={() => setCvOpen(false)}
          project={selectedProject}
          onCloseProject={() => setSelectedProject(null)}
        />

        <div className="pointer-events-none fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
          <a
            href="#contact"
            aria-hidden={!showFloatingCta}
            tabIndex={showFloatingCta ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[var(--ground)]/20 bg-[var(--ink)] px-4 py-2 font-display text-xs font-semibold text-[var(--ground)] shadow-[var(--shadow-deep)] transition-[translate,scale,opacity] duration-[250ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:px-6 sm:py-3 sm:text-sm ${
              showFloatingCta
                ? 'pointer-events-auto translate-y-0 opacity-100 hover:-translate-y-0.5 hover:scale-[1.03]'
                : 'pointer-events-none translate-y-20 opacity-0'
            }`}
          >
            {UI_COPY.floatingCta[lang]}
          </a>
        </div>

        <MotionSwitcher
          lang={lang}
          preset={preset}
          onChangePreset={setPreset}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setReplayKey((k) => k + 1);
          }}
        />
      </div>
    </MotionConfig>
  );
}
