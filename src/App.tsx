import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollBackdrop } from './components/ScrollBackdrop';

const ThreeBackdrop = lazy(() =>
  import('./components/ThreeBackdrop').then((m) => ({ default: m.ThreeBackdrop }))
);
import { MissionRail } from './components/MissionRail';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Hardware } from './components/Hardware';
import { SkillsArsenal } from './components/SkillsArsenal';
import { PhotoMarquee } from './components/PhotoMarquee';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const sections = Array.from(mainEl.querySelectorAll('section'));
    sections.forEach((sec) => {
      if (sec.id !== 'hero') {
        const rect = sec.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
          sec.classList.add('reveal-pending');
        }
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec) => {
      if (sec.id !== 'hero') observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  const handleWarpTo = (sectionId: string) => {
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-body)] font-sans overflow-x-hidden selection:bg-[var(--accent-soft)] selection:text-[var(--accent)] transition-colors duration-200">
      {/* Live 60fps Three.js 3D Flight Camera Starfield & Orbital Rings */}
      <Suspense fallback={null}>
        <ThreeBackdrop />
      </Suspense>

      {/* Realistic Full-Page Scrollytelling 3D-Parallax Backdrop */}
      <ScrollBackdrop />

      {/* Top Navigation */}
      <Navbar
        onWarpTo={handleWarpTo}
        hidden={isPhotoOpen}
      />

      {/* Sticky Scroll Chapter & Altitude Rail */}
      <MissionRail onWarpTo={handleWarpTo} />

      {/* Main Content Stream */}
      <main ref={mainRef} className="relative z-10 flex flex-col space-y-14 sm:space-y-20 pt-16">
        <Hero onWarpTo={handleWarpTo} />
        <StatsBanner />
        <About />
        <Experience />
        <Projects />
        <Hardware />
        <SkillsArsenal />
        <PhotoMarquee onModalOpenChange={setIsPhotoOpen} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onWarpTo={handleWarpTo} />
    </div>
  );
}

export default App;
