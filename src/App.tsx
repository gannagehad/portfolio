import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Lang, Theme, MotionPreset, ProjectItem } from './data/portfolioData';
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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
            <HeroSection lang={lang} preset={preset} />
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
          project={selectedProject}
          onCloseProject={() => setSelectedProject(null)}
        />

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
