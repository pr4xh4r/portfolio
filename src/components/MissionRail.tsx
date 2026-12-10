import React, { useEffect, useState } from 'react';

interface MissionRailProps {
  hidden?: boolean;
}

/**
 * Sticky 2px scroll-progress hairline directly below the navbar.
 */
export const MissionRail: React.FC<MissionRailProps> = ({ hidden = false }) => {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let lastPct = -1;

    const update = () => {
      rafId = 0;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (Math.abs(pct - lastPct) >= 0.35) {
        lastPct = pct;
        setScrollPct(pct);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const onResize = () => {
      docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-14 left-0 right-0 h-[2px] bg-[var(--border-muted)] z-30 pointer-events-none"
    >
      <div
        className="h-full bg-[var(--accent-fill)] transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />
    </div>
  );
};
