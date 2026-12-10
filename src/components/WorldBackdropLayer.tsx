import React from 'react';
import { resolveWorldAssets, type HeroWorldId } from '../data/heroWorlds';
import { assetUrl } from '../utils/assetUrl';
import { PixelNaturePhysics } from './PixelNaturePhysics';

interface WorldBackdropLayerProps {
  variant: 'hero' | 'footer';
  theme: 'light' | 'dark';
  currentWorld: HeroWorldId;
  previousWorld: HeroWorldId | null;
}

/**
 * Renders the static WebP fallback + looping video backdrop for the active world,
 * smoothly crossfading over the previous world without blank frames or flashes.
 */
export const WorldBackdropLayer: React.FC<WorldBackdropLayerProps> = ({
  variant,
  theme,
  currentWorld,
  previousWorld,
}) => {
  const objectPos = variant === 'footer' ? 'object-bottom' : 'object-[50%_76%]';

  const renderWorld = (world: HeroWorldId, key: string, animateIn: boolean) => {
    const { videoBase, fallbackImage, toneClass } = resolveWorldAssets(world, theme);
    return (
      <div
        key={key}
        className={`absolute inset-0 w-full h-full ${
          animateIn ? 'world-crossfade-in z-[2]' : 'z-[1]'
        }`}
      >
        <img
          src={assetUrl(fallbackImage)}
          alt=""
          decoding="async"
          className={`w-full h-full object-cover ${objectPos} [image-rendering:pixelated] ${toneClass}`}
        />
        <PixelNaturePhysics
          variant={variant}
          theme={theme}
          basePath={videoBase}
          className={`absolute inset-0 ${toneClass}`}
        />
      </div>
    );
  };

  return (
    <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 w-full h-full">
      {previousWorld &&
        previousWorld !== currentWorld &&
        renderWorld(previousWorld, `prev-${theme}-${previousWorld}`, false)}
      {renderWorld(currentWorld, `curr-${theme}-${currentWorld}`, previousWorld !== null && previousWorld !== currentWorld)}
    </div>
  );
};
