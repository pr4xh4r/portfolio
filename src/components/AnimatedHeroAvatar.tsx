import React, { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

type AvatarVariant = 'tshirt' | 'hoodie' | 'classic';

// Switch to 'hoodie' or 'classic' anytime to revert
const ACTIVE_AVATAR: AvatarVariant = 'tshirt';

const AVATAR_CONFIGS: Record<
  AvatarVariant,
  {
    src: string;
    viewBox: string;
    aspectClass: string;
    sizeClass: string;
    leftLensPath: string;
    rightLensPath: string;
    glintOriginX: number;
    glintRectHeight: number;
    glintSweepStart: number;
    glintSweepRange: number;
    glintTransform: string;
  }
> = {
  tshirt: {
    src: '/hero_avatar_tshirt.png',
    viewBox: '0 0 960 892',
    aspectClass: 'aspect-[960/892]',
    sizeClass: 'w-[330px] max-w-full sm:w-[460px] md:w-[535px] lg:w-[580px] xl:w-[620px]',
    leftLensPath:
      'M 378 270 Q 430 252 480 270 Q 492 304 476 340 Q 430 352 382 338 Q 368 304 378 270 Z',
    rightLensPath:
      'M 524 270 Q 574 252 624 270 Q 634 304 620 338 Q 574 352 528 340 Q 512 304 524 270 Z',
    glintOriginX: 340,
    glintRectHeight: 150,
    glintSweepStart: -150,
    glintSweepRange: 440,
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
    glintOriginX: 340,
    glintRectHeight: 150,
    glintSweepStart: -150,
    glintSweepRange: 440,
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
    glintOriginX: 330,
    glintRectHeight: 120,
    glintSweepStart: -140,
    glintSweepRange: 360,
    glintTransform: 'rotate(24 445 230)',
  },
};

interface AnimatedHeroAvatarProps {
  alt: string;
}

/**
 * Renders the hero portrait with a subtle periodic specular glint clipped strictly
 * inside both glasses lenses.
 */
export const AnimatedHeroAvatar: React.FC<AnimatedHeroAvatarProps> = ({ alt }) => {
  const cfg = AVATAR_CONFIGS[ACTIVE_AVATAR];
  const [glintOffset, setGlintOffset] = useState(cfg.glintSweepStart);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let timerId = 0;
    let animId = 0;
    let cancelled = false;

    const runGlint = () => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 900;

      const step = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - start) / duration);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        setGlintOffset(cfg.glintSweepStart + eased * cfg.glintSweepRange);
        if (p < 1) {
          animId = requestAnimationFrame(step);
        } else {
          setGlintOffset(cfg.glintSweepStart);
          timerId = window.setTimeout(runGlint, 5000 + Math.random() * 2500);
        }
      };

      animId = requestAnimationFrame(step);
    };

    timerId = window.setTimeout(runGlint, 1600);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [cfg.glintSweepStart, cfg.glintSweepRange]);

  return (
    <div className={`relative ${cfg.sizeClass} ${cfg.aspectClass} select-none`}>
      <img
        src={assetUrl(cfg.src)}
        alt={alt}
        decoding="async"
        className="w-full h-full object-contain block drop-shadow-[0_18px_36px_rgba(0,0,0,0.32)]"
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
          <rect
            x={cfg.glintOriginX + glintOffset}
            y={180}
            width={36}
            height={cfg.glintRectHeight}
            transform={cfg.glintTransform}
            fill="url(#lensGlintGrad)"
          />
        </g>
      </svg>
    </div>
  );
};
