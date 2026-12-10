import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { PixelMosaicEdge } from './components/PixelNatureAccents';
import { WorldBackdropLayer } from './components/WorldBackdropLayer';
import { useTheme } from './context/theme';
import { getWorldSequence } from './data/heroWorlds';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { stripBasePath, withBasePath } from './utils/assetUrl';
import { BuildDetailPage } from './pages/BuildDetailPage';
import {
  hardwareToBuild,
  projectToBuild,
  type PortfolioBuild,
} from './utils/portfolioBuilds';

const ThreeBackdrop = lazy(() =>
  import('./components/ThreeBackdrop').then((m) => ({ default: m.ThreeBackdrop }))
);
import { MissionRail } from './components/MissionRail';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Hardware } from './components/Hardware';
import { SkillsArsenal } from './components/SkillsArsenal';
import { PhotoMarquee } from './components/PhotoMarquee';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const ALL_BUILDS: PortfolioBuild[] = [
  ...PORTFOLIO_DATA.hardware.map(hardwareToBuild),
  ...PORTFOLIO_DATA.projects.map(projectToBuild),
];

function getCurrentNormalizedPath(): string {
  if (typeof window === 'undefined') return '/';
  return stripBasePath(window.location.pathname);
}

export function App() {
  const { theme } = useTheme();
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [route, setRoute] = useState<string>(getCurrentNormalizedPath);
  const [loopState, setLoopState] = useState<{ prev: number | null; curr: number }>({
    prev: null,
    curr: 0,
  });
  const mainRef = useRef<HTMLElement>(null);
  const themeMode = theme === 'dark' ? 'dark' : 'light';
  const worldSequence = getWorldSequence(themeMode);
  const currentWorld = worldSequence[loopState.curr % worldSequence.length];
  const previousWorld =
    loopState.prev !== null ? worldSequence[loopState.prev % worldSequence.length] : null;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timerId = window.setInterval(() => {
      if (document.hidden) return;
      setLoopState((prev) => ({
        prev: prev.curr,
        curr: (prev.curr + 1) % 5,
      }));
    }, 7000);

    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    const handlePopState = () => setRoute(getCurrentNormalizedPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const buildMatch = route.match(/^\/x\/([^/]+)\/?$/);
  const selectedBuild = buildMatch
    ? ALL_BUILDS.find((b) => b.id === buildMatch[1]) ?? null
    : null;

  const nextBuild = selectedBuild
    ? (() => {
        const siblings = ALL_BUILDS.filter((b) => b.section === selectedBuild.section);
        const idx = siblings.findIndex((b) => b.id === selectedBuild.id);
        return siblings[(idx + 1) % siblings.length] ?? null;
      })()
    : null;

  const navigate = useCallback((target: string) => {
    const [rawPath, hashPart] = target.split('#');
    const targetPath = rawPath ? (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) : '/';
    const url = withBasePath(targetPath) + (hashPart ? `#${hashPart}` : '');

    window.history.pushState(null, '', url);
    setRoute(targetPath);

    if (hashPart) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(hashPart);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (selectedBuild) return;
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const sections = Array.from(mainEl.querySelectorAll('section'));
    sections.forEach((sec) => {
      if (sec.id !== 'hero') {
        const rect = sec.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
          sec.classList.add('reveal-pending');
        } else {
          sec.classList.remove('reveal-pending');
          sec.classList.add('reveal-visible');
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

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView();
    }

    return () => observer.disconnect();
  }, [selectedBuild]);

  const handleWarpTo = useCallback(
    (sectionId: string) => {
      if (selectedBuild) {
        navigate(`/#${sectionId}`);
        return;
      }
      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [selectedBuild, navigate]
  );

  const handleOpenBuild = useCallback(
    (id: string) => {
      navigate(`/x/${id}`);
    },
    [navigate]
  );

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-body)] font-sans overflow-x-hidden selection:bg-[var(--accent-soft)] selection:text-[var(--accent)] transition-colors duration-200">
      {/* Live 60fps Three.js 3D Flight Camera Starfield & Orbital Rings */}
      <Suspense fallback={null}>
        <ThreeBackdrop />
      </Suspense>

      {/* Top Hero Canopy (hidden on /x/:id spec sheets) */}
      {!selectedBuild && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-14 sm:h-[480px] md:h-[540px] lg:h-[620px] overflow-hidden z-[1]"
        >
          <div className="relative w-full aspect-[16/10] sm:aspect-auto sm:h-full">
            <WorldBackdropLayer
              variant="hero"
              theme={themeMode}
              currentWorld={currentWorld}
              previousWorld={previousWorld}
            />
            <div className="absolute inset-0 z-[3] hero-nature-veil" />
            <PixelMosaicEdge edge="bottom" className="absolute inset-x-0 bottom-0 z-[4]" />
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        onWarpTo={handleWarpTo}
        hidden={isPhotoOpen}
      />

      {/* Sticky Top Scroll Progress Hairline */}
      <MissionRail hidden={isPhotoOpen} />

      {/* Main Content Stream or Dedicated /x/:id Documentation Sheet */}
      {selectedBuild ? (
        <main className="relative z-10">
          <BuildDetailPage
            key={selectedBuild.id}
            build={selectedBuild}
            nextBuild={nextBuild}
            onNavigate={navigate}
          />
        </main>
      ) : (
        <main ref={mainRef} className="relative z-10 flex flex-col space-y-14 sm:space-y-20 pt-16">
          <Hero onWarpTo={handleWarpTo} />
          <StatsBanner />
          <About />
          <Hardware onSelectBuild={handleOpenBuild} />
          <Projects onSelectBuild={handleOpenBuild} />
          <SkillsArsenal />
          <PhotoMarquee onModalOpenChange={setIsPhotoOpen} />
          <Contact />
        </main>
      )}

      {/* Footer */}
      <Footer
        onWarpTo={handleWarpTo}
        currentWorld={currentWorld}
        previousWorld={previousWorld}
      />
    </div>
  );
}

export default App;
