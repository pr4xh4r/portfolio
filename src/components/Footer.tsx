import React, { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';

interface FooterProps {
  onWarpTo: (sectionId: string) => void;
}

interface PixelCell {
  x: number;
  y: number;
  nx: number;
  ny: number;
  phase: number;
  spark: number;
  hoverEnergy: number;
}

/**
 * Footer with an interactive blinking green pixel-matrix animation forming
 * the `pr4xh4r` wordmark, with organic Build X green twinkle and cursor glow.
 */
export const Footer: React.FC<FooterProps> = ({ onWarpTo }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    let rafId = 0;
    let isVisible = true;
    let cells: PixelCell[] = [];
    let cellSize = 8;
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const getPalette = () => {
      const isDark = document.documentElement.classList.contains('dark');
      return {
        isDark,
        base: isDark ? [255, 255, 255, 0.065] : [14, 19, 14, 0.075],
        mid: isDark ? [30, 160, 18] : [21, 128, 36],
        bright: isDark ? [112, 230, 39] : [30, 160, 18],
        peak: isDark ? [168, 255, 102] : [71, 200, 50],
      };
    };

    let palette = getPalette();

    const buildWordmarkGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      // Responsive band height proportional to 19vw wordmark
      height = Math.max(96, Math.min(310, Math.floor(width * 0.215)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Step size scales cleanly from mobile (~6px) to desktop (~12px) for fast rendering
      cellSize = Math.max(6, Math.min(12, Math.round(width / 118)));
      const gap = Math.max(1.2, cellSize * 0.18);

      // Sample 'pr4xh4r' in Pixelify Sans onto an offscreen canvas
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
              nx: px / Math.max(1, width),
              ny: py / Math.max(1, height),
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
      ctx.clearRect(0, 0, width, height);
      const t = nowMs * 0.001;
      const drawSize = Math.max(2, cellSize - Math.max(1.2, cellSize * 0.18));
      const hoverRadius = Math.max(85, width * 0.095);

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];

        if (prefersReducedMotion) {
          const staticGreen = (i * 17) % 11 === 0;
          ctx.fillStyle = staticGreen
            ? `rgba(${palette.bright[0]}, ${palette.bright[1]}, ${palette.bright[2]}, 0.45)`
            : `rgba(${palette.base[0]}, ${palette.base[1]}, ${palette.base[2]}, ${palette.base[3]})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
          continue;
        }

        // Organic independent blinking/twinkling green pixels (no left-to-right sweep)
        const speed = 1.6 + (c.spark * 2.4);
        const blinkWave = Math.sin(t * speed + c.phase * 3.1 + c.spark * 6.283);
        const shimmer = blinkWave > 0.35 ? Math.pow((blinkWave - 0.35) / 0.65, 1.35) : 0;

        // Interactive cursor glow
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
          ctx.fillStyle = `rgba(${palette.base[0]}, ${palette.base[1]}, ${palette.base[2]}, ${palette.base[3]})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
        } else {
          // Interpolate green color & subtle pixel pop
          let r = palette.mid[0];
          let g = palette.mid[1];
          let b = palette.mid[2];
          if (energy > 0.72) {
            const k = (energy - 0.72) / 0.28;
            r = Math.round(palette.bright[0] + (palette.peak[0] - palette.bright[0]) * k);
            g = Math.round(palette.bright[1] + (palette.peak[1] - palette.bright[1]) * k);
            b = Math.round(palette.bright[2] + (palette.peak[2] - palette.bright[2]) * k);
          } else if (energy > 0.3) {
            const k = (energy - 0.3) / 0.42;
            r = Math.round(palette.mid[0] + (palette.bright[0] - palette.mid[0]) * k);
            g = Math.round(palette.mid[1] + (palette.bright[1] - palette.mid[1]) * k);
            b = Math.round(palette.mid[2] + (palette.bright[2] - palette.mid[2]) * k);
          }

          const alpha = palette.isDark
            ? 0.14 + energy * 0.82
            : 0.16 + energy * 0.72;
          const pop = drawSize * (0.86 + energy * 0.18);
          const offset = (drawSize - pop) * 0.5;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c.x + offset, c.y + offset, pop, pop);
        }
      }
    };

    let lastFrameTime = 0;

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      if (now - lastFrameTime >= 32) {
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
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onResize = () => {
      buildWordmarkGrid();
      drawFrame(performance.now());
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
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
      drawFrame(performance.now());
      startLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    window.addEventListener('resize', onResize, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      visObserver.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-10 pb-0 overflow-hidden text-center z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center pb-8">
        {/* Return to top button */}
        <button
          onClick={scrollToTop}
          className="px-4 py-2.5 bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-body)] text-xs font-medium flex items-center gap-2 rounded-none transition-colors cursor-pointer tracking-wide"
          title="Return to Top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Animated Green Pixel Matrix Wordmark */}
      <div
        ref={containerRef}
        aria-label="pr4xh4r"
        className="w-full overflow-hidden select-none flex justify-center items-end pt-3 pb-0 border-t border-[var(--border-muted)]"
      >
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>
    </footer>
  );
};
