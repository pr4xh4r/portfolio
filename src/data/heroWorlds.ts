export type HeroWorldId = 'earth' | 'moon' | 'mars' | 'titan' | 'universe';

export const LIGHT_WORLD_SEQUENCE: HeroWorldId[] = [
  'earth',
  'mars',
  'moon',
  'titan',
  'universe',
];

export const DARK_WORLD_SEQUENCE: HeroWorldId[] = [
  'earth',
  'moon',
  'mars',
  'titan',
  'universe',
];

export function getWorldSequence(theme: 'light' | 'dark'): HeroWorldId[] {
  return theme === 'dark' ? DARK_WORLD_SEQUENCE : LIGHT_WORLD_SEQUENCE;
}

export function resolveWorldAssets(
  world: HeroWorldId,
  theme: 'light' | 'dark'
): { videoBase: string; fallbackImage: string; toneClass: string } {
  if (world === 'earth') {
    const base = theme === 'dark' ? '/backgrounds/nature-night' : '/backgrounds/nature-day';
    return { videoBase: base, fallbackImage: `${base}.webp`, toneClass: '' };
  }

  const base = `/backgrounds/planet-${world}`;
  const toneClass = world === 'mars' ? 'hero-world-mars' : 'hero-world-cosmic';
  return { videoBase: base, fallbackImage: `${base}.webp`, toneClass };
}
