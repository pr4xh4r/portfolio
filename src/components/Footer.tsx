import React, { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/theme';
import { useWorldCycle } from '../context/worldCycle';
import type { HeroWorldId } from '../data/heroWorlds';
import { sound } from '../utils/audio';
import { PixelMosaicEdge } from './PixelNatureAccents';
import { WorldBackdropLayer } from './WorldBackdropLayer';

interface FooterProps {
  onWarpTo: (sectionId: string) => void;
}

interface PixelCell {
  x: number;
  y: number;
  phase: number;
  spark: number;
  hoverEnergy: number;
}

interface WorldPalette {
  base: [number, number, number, number];
  mid: [number, number, number];
  bright: [number, number, number];
  peak: [number, number, number];
  alphaFloor: number;
  alphaSpan: number;
}

function resolveWorldWordmarkPalette(world: HeroWorldId, isDark: boolean): WorldPalette {
  switch (world) {
    case 'moon':
      // High-contrast monochrome greyscale (graphite -> gunmetal -> silver highlight) over bright lunar regolith
      return {
        base: [26, 30, 36, 0.58],
        mid: [58, 64, 74],
        bright: [108, 116, 128],
        peak: [242, 245, 250],
        alphaFloor: 0.62,
        alphaSpan: 0.34,
      };
    case 'mars':
      // Deep iron-oxide shadow base over sunlit red dunes with solar amber highlights
      return {
        base: [36, 14, 10, 0.50],
        mid: [242, 128, 42],
        bright: [255, 192, 68],
        peak: [255, 245, 204],
        alphaFloor: 0.58,
        alphaSpan: 0.40,
      };
    case 'titan':
      // Warm golden Saturn amber sparks over dark hydrocarbon shore
      return {
        base: [255, 224, 164, 0.30],
        mid: [232, 160, 56],
        bright: [255, 212, 98],
        peak: [255, 248, 218],
        alphaFloor: 0.42,
        alphaSpan: 0.54,
      };
    case 'universe':
      // Rich cosmic purple & lavender highlights over pitch-black deep space
      return {
        base: [196, 176, 255, 0.30],
        mid: [147, 88, 245],
        bright: [192, 120, 255],
        peak: [240, 218, 255],
        alphaFloor: 0.42,
        alphaSpan: 0.54,
      };
    case 'earth':
    default:
      return isDark
        ? {
            base: [195, 255, 180, 0.24],
            mid: [71, 200, 50],
            bright: [112, 230, 39],
            peak: [196, 255, 130],
            alphaFloor: 0.30,
            alphaSpan: 0.66,
          }
        : {
            base: [255, 255, 255, 0.48],
            mid: [200, 255, 188],
            bright: [112, 230, 39],
            peak: [255, 255, 255],
            alphaFloor: 0.50,
            alphaSpan: 0.46,
          };
  }
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Footer with an interactive blinking pixel-matrix `pr4xh4r` wordmark whose palette
 * adapts smoothly to the active world backdrop (Earth, Moon, Mars, Titan, Universe).
 */
export const Footer: React.FC<FooterProps> = ({
  onWarpTo,
}) => {
  const { theme } = useTheme();
  const { currentWorld, previousWorld } = useWorldCycle();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<HeroWorldId>(currentWorld);

  useEffect(() => {
    worldRef.current = currentWorld;
  }, [currentWorld]);

  const scrollToTop = () => {
    sound.playWarp();
    onWarpTo('hero');
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const frameInterval = isCoarsePointer ? 42 : 32;
    let rafId = 0;
    let isVisible = false;
    let cells: PixelCell[] = [];
    let cellSize = 8;
    let width = 0;
    let height = 0;
    let canvasLeft = 0;
    let canvasTop = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const initialIsDark = document.documentElement.classList.contains('dark');
    const first = resolveWorldWordmarkPalette(worldRef.current, initialIsDark);
    const activePalette: WorldPalette = {
      base: [...first.base],
      mid: [...first.mid],
      bright: [...first.bright],
      peak: [...first.peak],
      alphaFloor: first.alphaFloor,
      alphaSpan: first.alphaSpan,
    };

    const stepPaletteBlend = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const target = resolveWorldWordmarkPalette(worldRef.current, isDark);
      const speed = prefersReducedMotion ? 1 : 0.1;

      for (let i = 0; i < 4; i++) {
        activePalette.base[i] = lerpNum(activePalette.base[i], target.base[i], speed);
      }
      for (let i = 0; i < 3; i++) {
        activePalette.mid[i] = lerpNum(activePalette.mid[i], target.mid[i], speed);
        activePalette.bright[i] = lerpNum(activePalette.bright[i], target.bright[i], speed);
        activePalette.peak[i] = lerpNum(activePalette.peak[i], target.peak[i], speed);
      }
      activePalette.alphaFloor = lerpNum(activePalette.alphaFloor, target.alphaFloor, speed);
      activePalette.alphaSpan = lerpNum(activePalette.alphaSpan, target.alphaSpan, speed);
    };

    const buildWordmarkGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(96, Math.min(310, Math.floor(width * 0.215)));

      const dpr = Math.min(window.devicePixelRatio || 1, width < 640 || isCoarsePointer ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cellSize = Math.max(6, Math.min(12, Math.round(width / 118)));
      const gap = Math.max(1.2, cellSize * 0.18);

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.min(height * 1.02, width * 0.205);
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#ffffff';
      octx.font = `700 ${fontSize.toFixed(1)}px "Pixelify Sans", monospace`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText('pr4xh4r', width / 2, height * 0.54);

      const img = octx.getImageData(0, 0, width, height).data;
      const nextCells: PixelCell[] = [];

      for (let py = 0; py < height - cellSize + 1; py += cellSize) {
        for (let px = 0; px < width - cellSize + 1; px += cellSize) {
          const sx = Math.min(width - 1, Math.floor(px + cellSize * 0.5));
          const sy = Math.min(height - 1, Math.floor(py + cellSize * 0.5));
          const alpha = img[(sy * width + sx) * 4 + 3];
          if (alpha > 95) {
            nextCells.push({
              x: px + gap * 0.5,
              y: py + gap * 0.5,
              phase: (px * 0.037 + py * 0.053) % (Math.PI * 2),
              spark: Math.random(),
              hoverEnergy: 0,
            });
          }
        }
      }

      cells = nextCells;
    };

    const drawFrame = (nowMs: number) => {
      stepPaletteBlend();
      ctx.clearRect(0, 0, width, height);
      const t = nowMs * 0.001;
      const drawSize = Math.max(2, cellSize - Math.max(1.2, cellSize * 0.18));
      const hoverRadius = Math.max(85, width * 0.095);

      const baseR = Math.round(activePalette.base[0]);
      const baseG = Math.round(activePalette.base[1]);
      const baseB = Math.round(activePalette.base[2]);
      const baseA = activePalette.base[3];

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];

        if (prefersReducedMotion) {
          const staticAccent = (i * 17) % 11 === 0;
          ctx.fillStyle = staticAccent
            ? `rgba(${Math.round(activePalette.bright[0])}, ${Math.round(activePalette.bright[1])}, ${Math.round(activePalette.bright[2])}, 0.72)`
            : `rgba(${baseR}, ${baseG}, ${baseB}, ${baseA.toFixed(3)})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
          continue;
        }

        const speed = 1.6 + c.spark * 2.4;
        const blinkWave = Math.sin(t * speed + c.phase * 3.1 + c.spark * 6.283);
        const shimmer = blinkWave > 0.35 ? Math.pow((blinkWave - 0.35) / 0.65, 1.35) : 0;

        if (pointerActive) {
          const dx = c.x - pointerX;
          const dy = c.y - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < hoverRadius) {
            const target = 1 - dist / hoverRadius;
            c.hoverEnergy = Math.max(c.hoverEnergy, target);
          }
        }
        c.hoverEnergy *= 0.92;

        const energy = Math.min(1, Math.max(shimmer * 0.92, c.hoverEnergy));

        if (energy < 0.04) {
          ctx.fillStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${baseA.toFixed(3)})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
        } else {
          let r = activePalette.mid[0];
          let g = activePalette.mid[1];
          let b = activePalette.mid[2];
          if (energy > 0.72) {
            const k = (energy - 0.72) / 0.28;
            r = activePalette.bright[0] + (activePalette.peak[0] - activePalette.bright[0]) * k;
            g = activePalette.bright[1] + (activePalette.peak[1] - activePalette.bright[1]) * k;
            b = activePalette.bright[2] + (activePalette.peak[2] - activePalette.bright[2]) * k;
          } else if (energy > 0.3) {
            const k = (energy - 0.3) / 0.42;
            r = activePalette.mid[0] + (activePalette.bright[0] - activePalette.mid[0]) * k;
            g = activePalette.mid[1] + (activePalette.bright[1] - activePalette.mid[1]) * k;
            b = activePalette.mid[2] + (activePalette.bright[2] - activePalette.mid[2]) * k;
          }

          const alpha = activePalette.alphaFloor + energy * activePalette.alphaSpan;
          const pop = drawSize * (0.86 + energy * 0.18);
          const offset = (drawSize - pop) * 0.5;
          ctx.fillStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c.x + offset, c.y + offset, pop, pop);
        }
      }
    };

    let lastFrameTime = 0;

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (now - lastFrameTime >= frameInterval) {
        lastFrameTime = now;
        drawFrame(now);
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerEnter = () => {
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX - canvasLeft;
      pointerY = e.clientY - canvasTop;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onResize = () => {
      buildWordmarkGrid();
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
      drawFrame(performance.now());
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const themeObserver = new MutationObserver(() => {
      drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    visObserver.observe(container);

    let disposed = false;
    const init = () => {
      if (disposed) return;
      buildWordmarkGrid();
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
      drawFrame(performance.now());
      startLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    window.addEventListener('resize', onResize, { passive: true });
    if (supportsHover) {
      container.addEventListener('pointerenter', onPointerEnter, { passive: true });
      container.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      themeObserver.disconnect();
      visObserver.disconnect();
      window.removeEventListener('resize', onResize);
      if (supportsHover) {
        container.removeEventListener('pointerenter', onPointerEnter);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <footer className="relative overflow-hidden text-center z-10 bg-[var(--bg-page)]">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-[250px] sm:inset-0 sm:h-full"
      >
        <WorldBackdropLayer
          variant="footer"
          theme={theme === 'dark' ? 'dark' : 'light'}
          currentWorld={currentWorld}
          previousWorld={previousWorld}
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 footer-nature-veil" />
      <PixelMosaicEdge edge="top" className="relative z-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center pt-6 pb-4">
        <button
          onClick={scrollToTop}
          className="px-4 py-2.5 bg-white/85 dark:bg-black/75 hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-black/10 dark:border-white/15 text-[var(--text-heading)] text-xs font-medium flex items-center gap-2 rounded-none transition-colors cursor-pointer tracking-wide"
          title="Return to Top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* World-Aware Animated Pixel Matrix Wordmark */}
      <div
        ref={containerRef}
        aria-label="pr4xh4r"
        className="relative z-10 w-full overflow-hidden select-none flex justify-center items-end pt-2 pb-0"
      >
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>
    </footer>
  );
};
