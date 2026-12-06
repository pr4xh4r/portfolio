import React, { useEffect, useRef } from 'react';
import { assetUrl } from '../utils/assetUrl';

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
    range: [0.0, 0.0, 0.14, 0.27],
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
    range: [0.16, 0.26, 0.39, 0.50],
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
    range: [0.38, 0.49, 0.61, 0.72],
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
    range: [0.60, 0.70, 0.81, 0.90],
    darkMaxOpacity: 0.32,
    lightMaxOpacity: 0.34,
    desktopClass: 'md:w-full md:h-full md:object-cover md:object-bottom',
    mobileClass: 'w-full h-auto object-contain object-bottom',
  },
  {
    id: 'deep-space',
    code: '05',
    title: 'Deep Space',
    src: '/colosseum_06_deep_space.png',
    range: [0.79, 0.89, 1.0, 1.0],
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
 * Zero-rerender 60fps DOM-ref scroll backdrop rendering edge-framed etched
 * illustrations with calm 2D vertical parallax and hidden inactive layers.
 */
export const ScrollBackdrop: React.FC = () => {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isDarkRef = useRef(
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    let rafId = 0;
    let docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let targetProgress = Math.min(1, Math.max(0, window.scrollY / docHeight));
    let currentProgress = targetProgress;

    const applyFrames = () => {
      const dark = isDarkRef.current;

      for (let i = 0; i < STORY_CHAPTERS.length; i++) {
        const ch = STORY_CHAPTERS[i];
        const w = chapterWeight(currentProgress, ch.range);

        const el = layerRefs.current[i];
        if (!el) continue;

        const opacity = w * (dark ? ch.darkMaxOpacity : ch.lightMaxOpacity);
        if (opacity < 0.004) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          continue;
        }

        el.style.visibility = 'visible';
        el.style.opacity = opacity.toFixed(3);

        const mid = (ch.range[1] + ch.range[2]) * 0.5;
        const localDelta = currentProgress - mid;
        const shiftY =
          ch.id === 'civilization'
            ? -currentProgress * 55
            : ch.id === 'rocket'
              ? -localDelta * 135
              : -localDelta * 70;
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      }
    };

    const tick = () => {
      const dp = targetProgress - currentProgress;
      if (Math.abs(dp) > 0.0004) {
        currentProgress += dp * 0.14;
        applyFrames();
        rafId = requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        applyFrames();
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      schedule();
    };

    const onResize = () => {
      docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };

    const themeObserver = new MutationObserver(() => {
      isDarkRef.current = document.documentElement.classList.contains('dark');
      applyFrames();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    applyFrames();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {STORY_CHAPTERS.map((ch, idx) => {
        const isBottomAnchored = ch.id === 'civilization' || ch.id === 'earth-orbit';
        return (
          <div
            key={ch.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            className={`absolute inset-0 flex justify-center ${
              isBottomAnchored ? 'items-end' : 'items-center'
            }`}
            style={{ opacity: idx === 0 ? 0.34 : 0, visibility: idx === 0 ? 'visible' : 'hidden' }}
          >
            {ch.id === 'crypto-ai-robot' ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={assetUrl('/colosseum_02_robot.png')}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 w-[125px] sm:w-[190px] md:w-[240px] lg:w-[285px] xl:w-[325px] h-auto object-contain object-left invert dark:invert-0"
                />
                <img
                  src={assetUrl('/colosseum_02_network.png')}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="w-[40%] sm:w-[36%] md:w-[32%] max-w-[440px] h-auto object-contain object-center opacity-50 invert dark:invert-0"
                />
                <img
                  src={assetUrl('/colosseum_02_crypto.png')}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 w-[125px] sm:w-[190px] md:w-[240px] lg:w-[285px] xl:w-[325px] h-auto object-contain object-right invert dark:invert-0"
                />
              </div>
            ) : (
              <img
                src={assetUrl(ch.src)}
                alt=""
                loading={idx <= 1 ? 'eager' : 'lazy'}
                decoding="async"
                className={`${ch.mobileClass} ${ch.desktopClass} invert dark:invert-0`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
