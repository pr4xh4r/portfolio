import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/theme';
import { assetUrl } from '../utils/assetUrl';

type AvatarVariant = 'theme_hoodie' | 'tshirt' | 'hoodie' | 'classic';

// Switch to 'tshirt', 'hoodie', or 'classic' anytime to revert
const ACTIVE_AVATAR: AvatarVariant = 'theme_hoodie';

interface AvatarConfig {
  src: string;
  darkSrc?: string;
  viewBox: string;
  aspectClass: string;
  sizeClass: string;
  leftLensPath: string;
  rightLensPath: string;
  glintOriginX: number;
  glintRectHeight: number;
  glintTransform: string;
}

const AVATAR_CONFIGS: Record<AvatarVariant, AvatarConfig> = {
  theme_hoodie: {
    src: '/hero_avatar_light.webp',
    darkSrc: '/hero_avatar_dark.webp',
    viewBox: '0 0 1065 910',
    aspectClass: 'aspect-[1065/910]',
    sizeClass: 'w-[325px] max-w-full sm:w-[475px] md:w-[555px] lg:w-[635px] xl:w-[685px]',
    leftLensPath:
      'M 465 276 Q 525 258 583 276 Q 593 314 579 348 Q 525 362 469 346 Q 455 312 465 276 Z',
    rightLensPath:
      'M 623 276 Q 669 258 713 278 Q 723 314 709 346 Q 669 360 623 344 Q 611 310 623 276 Z',
    glintOriginX: 280,
    glintRectHeight: 155,
    glintTransform: 'rotate(24 589 310)',
  },
  tshirt: {
    src: '/hero_avatar_tshirt.png',
    viewBox: '0 0 960 892',
    aspectClass: 'aspect-[960/892]',
    sizeClass: 'w-[330px] max-w-full sm:w-[460px] md:w-[535px] lg:w-[580px] xl:w-[620px]',
    leftLensPath:
      'M 378 270 Q 430 252 480 270 Q 492 304 476 340 Q 430 352 382 338 Q 368 304 378 270 Z',
    rightLensPath:
      'M 524 270 Q 574 252 624 270 Q 634 304 620 338 Q 574 352 528 340 Q 512 304 524 270 Z',
    glintOriginX: 190,
    glintRectHeight: 150,
    glintTransform: 'rotate(24 500 301)',
  },
  hoodie: {
    src: '/hero_avatar_hoodie.png',
    viewBox: '0 0 960 896',
    aspectClass: 'aspect-[960/896]',
    sizeClass: 'w-[330px] max-w-full sm:w-[460px] md:w-[535px] lg:w-[580px] xl:w-[620px]',
    leftLensPath:
      'M 378 274 Q 430 256 480 274 Q 492 308 476 344 Q 430 356 382 342 Q 368 308 378 274 Z',
    rightLensPath:
      'M 524 274 Q 574 256 624 274 Q 634 308 620 342 Q 574 356 528 344 Q 512 308 524 274 Z',
    glintOriginX: 190,
    glintRectHeight: 150,
    glintTransform: 'rotate(24 500 305)',
  },
  classic: {
    src: '/hero_avatar.png',
    viewBox: '0 0 811 694',
    aspectClass: 'aspect-[811/694]',
    sizeClass: 'w-[350px] max-w-full sm:w-[505px] md:w-[595px] lg:w-[640px] xl:w-[704px]',
    leftLensPath:
      'M 366 212 Q 405 198 442 212 Q 449 236 441 258 Q 405 270 368 256 Q 359 235 366 212 Z',
    rightLensPath:
      'M 470 212 Q 503 199 532 214 Q 539 236 530 258 Q 500 268 470 254 Q 463 234 470 212 Z',
    glintOriginX: 190,
    glintRectHeight: 120,
    glintTransform: 'rotate(24 445 230)',
  },
};

interface AnimatedHeroAvatarProps {
  alt: string;
}

/**
 * Renders the hero portrait with theme-aware black/white hoodie switching and
 * a compositor-driven specular glint clipped strictly inside both glasses lenses.
 */
export const AnimatedHeroAvatar: React.FC<AnimatedHeroAvatarProps> = ({ alt }) => {
  const { theme } = useTheme();
  const cfg = AVATAR_CONFIGS[ACTIVE_AVATAR];
  const resolvedSrc = theme === 'dark' && cfg.darkSrc ? cfg.darkSrc : cfg.src;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Preload alternate theme portrait when idle so theme switch is zero-latency
  useEffect(() => {
    if (!cfg.darkSrc) return;
    const altSrc = theme === 'dark' ? cfg.src : cfg.darkSrc;
    const preload = () => {
      const img = new Image();
      img.decoding = 'async';
      img.src = assetUrl(altSrc);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(preload, { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const tid = window.setTimeout(preload, 900);
    return () => window.clearTimeout(tid);
  }, [cfg.darkSrc, cfg.src, theme]);

  return (
    <div ref={containerRef} className={`relative ${cfg.sizeClass} ${cfg.aspectClass} select-none`}>
      <img
        src={assetUrl(resolvedSrc)}
        alt={alt}
        fetchPriority="high"
        decoding="async"
        className="w-full h-full object-contain block drop-shadow-[0_4px_12px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
      />

      <svg
        viewBox={cfg.viewBox}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="lensGlintGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#e8fff0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <clipPath id="glassesLensClip">
            <path d={cfg.leftLensPath} />
            <path d={cfg.rightLensPath} />
          </clipPath>
        </defs>

        <g clipPath="url(#glassesLensClip)">
          <g transform={cfg.glintTransform}>
            <rect
              x={cfg.glintOriginX}
              y={180}
              width={36}
              height={cfg.glintRectHeight}
              fill="url(#lensGlintGrad)"
              className="lens-glint-sweep"
              style={{ animationPlayState: isVisible ? 'running' : 'paused' }}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
