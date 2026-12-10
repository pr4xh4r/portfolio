import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

export interface PixelNaturePhysicsProps {
  variant: 'hero' | 'footer';
  theme: 'light' | 'dark';
  basePath?: string;
  className?: string;
}

/**
 * Plays a seamless looping pixel-art scene video (VP9 WebM or MP4) synced to the
 * active world and theme over its static WebP fallback. Automatically pauses when
 * scrolled offscreen or hidden, and respects prefers-reduced-motion.
 */
export function PixelNaturePhysics({
  variant,
  theme,
  basePath,
  className = '',
}: PixelNaturePhysicsProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const resolvedBase =
    basePath ?? (theme === 'dark' ? '/backgrounds/nature-night' : '/backgrounds/nature-day');

  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isVideoReady = !reducedMotion && loadedKey === resolvedBase;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    let isVisible = true;
    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        void video.play().catch(() => {
          // Ignore autoplay rejections when power-saving policies intervene
        });
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    io.observe(video);

    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [loadedKey, reducedMotion, resolvedBase]);

  if (reducedMotion) return null;

  const objectPositionClass = variant === 'footer' ? 'object-bottom' : 'object-[50%_76%]';

  return (
    <video
      key={resolvedBase}
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedData={() => setLoadedKey(resolvedBase)}
      onCanPlay={() => setLoadedKey(resolvedBase)}
      onPlaying={() => setLoadedKey(resolvedBase)}
      onError={() => setLoadedKey((prev) => (prev === resolvedBase ? null : prev))}
      className={`pointer-events-none select-none w-full h-full object-cover ${objectPositionClass} [image-rendering:pixelated] transition-opacity duration-500 ${
        isVideoReady ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      <source src={assetUrl(`${resolvedBase}.webm`)} type="video/webm" />
      <source src={assetUrl(`${resolvedBase}.mp4`)} type="video/mp4" />
    </video>
  );
}
