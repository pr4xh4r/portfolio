import React, { useEffect, useState } from 'react';
import { sound } from '../utils/audio';

interface MissionRailProps {
  onWarpTo: (sectionId: string) => void;
}

const CHAPTERS = [
  { id: 'hero', code: '00', label: 'Launchpad' },
  { id: 'about', code: '01', label: 'About' },
  { id: 'experience', code: '02', label: 'Experience' },
  { id: 'projects', code: '03', label: 'Software' },
  { id: 'hardware', code: '04', label: 'Hardware' },
  { id: 'skills', code: '05', label: 'Skills' },
  { id: 'photos', code: '06', label: 'Gallery' },
  { id: 'contact', code: '07', label: 'Contact' },
];

const STORY_STAGES = [
  { maxPct: 16, label: 'Earth Civilization' },
  { maxPct: 36, label: 'Crypto, AI & Robotics' },
  { maxPct: 53, label: 'Rocket Ascent' },
  { maxPct: 71, label: 'Planet Earth' },
  { maxPct: 86, label: 'Satellite & ISS' },
  { maxPct: 101, label: 'Deep Space' },
];

/**
 * Sticky scroll-progress hairline + chapter altitude rail inspired by scrollytelling timelines.
 */
export const MissionRail: React.FC<MissionRailProps> = ({ onWarpTo }) => {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  const activeStage = STORY_STAGES.find((s) => scrollPct < s.maxPct) ?? STORY_STAGES[STORY_STAGES.length - 1];

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top 2px live mission progress hairline directly below navbar */}
      <div
        aria-hidden="true"
        className="fixed top-14 left-0 right-0 h-[2px] bg-[var(--border-muted)] z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[var(--accent-fill)] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Wide-screen Sticky Altitude Chapter Rail */}
      <aside
        aria-label="Mission chapter navigation"
        className="hidden 2xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-1.5 font-mono text-[10px]"
      >
        <div className="mb-1 pb-1.5 border-b border-[var(--border-muted)]">
          <div className="text-[var(--accent)] tracking-wider font-semibold">
            {Math.round(scrollPct)}% Altitude
          </div>
          <div className="text-[10px] font-sans text-[var(--text-dim)] mt-0.5">
            {activeStage.label}
          </div>
        </div>
        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                sound.playBlip(680, 0.03);
                onWarpTo(ch.id);
              }}
              className={`text-left flex items-center gap-2 py-0.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[var(--text-dim)] hover:text-[var(--text-heading)]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive ? 'bg-[var(--accent)]' : 'bg-[var(--border-subtle)]'}`} />
              <span>{ch.label}</span>
            </button>
          );
        })}
      </aside>
    </>
  );
};
