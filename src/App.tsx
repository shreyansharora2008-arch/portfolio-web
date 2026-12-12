import { lazy, Suspense, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { BookmarkProgress } from './components/BookmarkProgress';
import { ChapterTransition } from './components/motion/ChapterTransition';
import { HeroBookSection } from './sections/HeroBookSection';
import { AboutSection } from './sections/AboutSection';
import { JourneySection } from './sections/JourneySection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { BeyondSection } from './sections/BeyondSection';
import { ContactSection } from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const DustParticlesCanvas = lazy(() =>
  import('./components/DustParticlesCanvas').then((m) => ({
    default: m.DustParticlesCanvas,
  }))
);

export function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh).catch(() => undefined);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />
      <Suspense fallback={null}>
        <DustParticlesCanvas />
      </Suspense>
      <Header />
      <BookmarkProgress />

      <main>
        <HeroBookSection />
        <AboutSection />
        <ChapterTransition label="Chapter II" />
        <JourneySection />
        <ChapterTransition label="Chapter III" />
        <ProjectsSection />
        <ChapterTransition label="Chapter IV" />
        <SkillsSection />
        <ChapterTransition label="Chapter V" />
        <ExperienceSection />
        <ChapterTransition label="Chapter VI" />
        <BeyondSection />
        <ChapterTransition label="Chapter VII" />
        <ContactSection />
      </main>
    </MotionConfig>
  );
}

export default App;
