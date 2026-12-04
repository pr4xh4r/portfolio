import React, { useEffect, useState } from 'react';

interface BackdropState {
  progress: number;
  mx: number;
  my: number;
}

interface StoryChapter {
  id: string;
  code: string;
  title: string;
  src: string;
  /** [fadeInStart, peakStart, peakEnd, fadeOutEnd] */
  range: [number, number, number, number];
  darkMaxOpacity: number;
  lightMaxOpacity: number;
  desktopClass: string;
  mobileClass: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'civilization',
    code: '01',
    title: 'Earth Civilization',
    src: '/colosseum_01_civilization.png',
    range: [0.0, 0.0, 0.12, 0.23],
    darkMaxOpacity: 0.34,
    lightMaxOpacity: 0.36,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-bottom',
    mobileClass: 'w-full h-auto object-contain object-bottom',
  },
  {
    id: 'crypto-ai-robot',
    code: '02',
    title: 'Crypto, AI & Robotics',
    src: '/colosseum_02_crypto_ai_robot.png',
    range: [0.13, 0.22, 0.33, 0.42],
    darkMaxOpacity: 0.24,
    lightMaxOpacity: 0.24,
    desktopClass: 'md:w-full md:h-full md:object-contain md:object-center',
    mobileClass: 'w-[96%] h-auto object-contain object-center',
  },
  {
    id: 'rocket',
    code: '03',
    title: 'Rocket Ascent',
    src: '/colosseum_03_rocket.png',
    range: [0.32, 0.41, 0.50, 0.59],
    darkMaxOpacity: 0.32,
    lightMaxOpacity: 0.34,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-center',
    mobileClass: 'w-full h-auto object-contain object-right',
  },
  {
    id: 'earth-orbit',
    code: '04',
    title: 'Planet Earth',
    src: '/colosseum_04_earth.png',
    range: [0.49, 0.58, 0.67, 0.76],
    darkMaxOpacity: 0.32,
    lightMaxOpacity: 0.34,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-bottom',
    mobileClass: 'w-full h-auto object-contain object-bottom',
  },
  {
    id: 'iss-satellite',
    code: '05',
    title: 'Satellite & ISS',
    src: '/colosseum_05_iss_satellite.png',
    range: [0.66, 0.74, 0.83, 0.91],
    darkMaxOpacity: 0.30,
    lightMaxOpacity: 0.32,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-center',
    mobileClass: 'w-full h-auto object-contain object-center',
  },
  {
    id: 'deep-space',
    code: '06',
    title: 'Deep Space',
    src: '/colosseum_06_deep_space.png',
    range: [0.81, 0.90, 1.0, 1.0],
    darkMaxOpacity: 0.32,
    lightMaxOpacity: 0.34,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-center',
    mobileClass: 'w-full h-full object-cover object-center',
  },
];

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

const chapterWeight = (progress: number, [inStart, peakStart, peakEnd, outEnd]: [number, number, number, number]): number => {
  const fadeIn = inStart === peakStart ? 1 : smoothstep(inStart, peakStart, progress);
  const fadeOut = peakEnd === outEnd ? 1 : 1 - smoothstep(peakEnd, outEnd, progress);
  return Math.max(0, Math.min(1, fadeIn * fadeOut));
};

/**
 * Full-page 60fps damped 3D-parallax scrollytelling backdrop rendering airy
 * edge-framed etched copperplate illustrations across desktop and mobile viewports.
 */
export const ScrollBackdrop: React.FC = () => {
  const [state, setState] = useState<BackdropState>({ progress: 0, mx: 0, my: 0 });
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;

    const readScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    };

    const tick = () => {
      const dp = targetProgress - currentProgress;
      const dx = targetMx - currentMx;
      const dy = targetMy - currentMy;

      if (Math.abs(dp) > 0.0003 || Math.abs(dx) > 0.0005 || Math.abs(dy) > 0.0005) {
        currentProgress += dp * 0.085;
        currentMx += dx * 0.06;
        currentMy += dy * 0.06;
        setState({ progress: currentProgress, mx: currentMx, my: currentMy });
        rafId = requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        currentMx = targetMx;
        currentMy = targetMy;
        setState({ progress: currentProgress, mx: currentMx, my: currentMy });
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readScroll();
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      schedule();
    };

    readScroll();
    if (Math.abs(targetProgress - currentProgress) > 0.0003) {
      schedule();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const { progress, mx, my } = state;

  let activeChapter = STORY_CHAPTERS[0];
  let bestWeight = -1;
  for (const ch of STORY_CHAPTERS) {
    const w = chapterWeight(progress, ch.range);
    if (w > bestWeight) {
      bestWeight = w;
      activeChapter = ch;
    }
  }

  const getLayerTransform = (ch: StoryChapter): string => {
    const mid = (ch.range[1] + ch.range[2]) * 0.5;
    const localDelta = progress - mid;

    if (ch.id === 'civilization') {
      const liftY = -progress * 70 - my * 6;
      const scale = 1.0 + Math.min(0.05, progress * 0.2);
      return `perspective(1200px) translate3d(${(-mx * 10).toFixed(1)}px, ${liftY.toFixed(1)}px, 0) rotateX(${(my * 1.4).toFixed(2)}deg) rotateY(${(-mx * 1.4).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }

    if (ch.id === 'rocket') {
      const climbY = -localDelta * 180 - my * 8;
      return `perspective(1200px) translate3d(${(-mx * 14).toFixed(1)}px, ${climbY.toFixed(1)}px, 0) rotateX(${(my * 1.8).toFixed(2)}deg) rotateY(${(-mx * 2.0).toFixed(2)}deg) scale(1.02)`;
    }

    if (ch.id === 'iss-satellite') {
      const driftY = -localDelta * 95 - my * 10;
      const tiltZ = localDelta * 4;
      return `perspective(1200px) translate3d(${(-mx * 16).toFixed(1)}px, ${driftY.toFixed(1)}px, 0) rotateX(${(my * 2.0).toFixed(2)}deg) rotateY(${(-mx * 2.4).toFixed(2)}deg) rotate(${tiltZ.toFixed(2)}deg) scale(1.02)`;
    }

    const driftY = -localDelta * 100 - my * 8;
    return `perspective(1200px) translate3d(${(-mx * 12).toFixed(1)}px, ${driftY.toFixed(1)}px, 0) rotateX(${(my * 1.5).toFixed(2)}deg) rotateY(${(-mx * 1.8).toFixed(2)}deg) scale(1.02)`;
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
      >
        {STORY_CHAPTERS.map((ch) => {
          const weight = chapterWeight(progress, ch.range);
          const layerOpacity = weight * (isDark ? ch.darkMaxOpacity : ch.lightMaxOpacity);
          const isBottomAnchored = ch.id === 'civilization' || ch.id === 'earth-orbit';

          return (
            <div
              key={ch.id}
              className={`absolute inset-0 flex justify-center ${
                isBottomAnchored ? 'items-end' : 'items-center'
              } will-change-[opacity,transform]`}
              style={{
                opacity: layerOpacity,
                transform: getLayerTransform(ch),
              }}
            >
              <img
                src={ch.src}
                alt=""
                loading="eager"
                decoding="async"
                className={`${ch.mobileClass} ${ch.desktopClass} invert dark:invert-0 [mask-image:radial-gradient(ellipse_96%_92%_at_50%_50%,black_68%,transparent_100%)]`}
              />
            </div>
          );
        })}
      </div>

      {/* Subtle Bottom-Right Scrollytelling Chapter Pill */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-[3px] bg-[var(--bg-surface-alpha)] border border-[var(--border-subtle)] backdrop-blur-md text-[10px] sm:text-[11px] text-[var(--text-muted)] shadow-[var(--shadow-card)] select-none"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        <span className="font-mono text-[9px] sm:text-[10px] text-[var(--accent)] font-semibold">{activeChapter.code}</span>
        <span className="text-[var(--text-heading)] font-medium">{activeChapter.title}</span>
      </div>
    </>
  );
};
