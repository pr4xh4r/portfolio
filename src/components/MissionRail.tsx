import React, { useEffect, useRef } from 'react';

interface MissionRailProps {
  hidden?: boolean;
}

/**
 * Zero-rerender sticky 2px scroll-progress hairline driven purely by GPU scaleX.
 */
export const MissionRail: React.FC<MissionRailProps> = ({ hidden = false }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hidden) return;
    let rafId = 0;
    let docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const update = () => {
      rafId = 0;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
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
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-14 left-0 right-0 h-[2px] bg-[var(--border-muted)] z-30 pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--accent-fill)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
