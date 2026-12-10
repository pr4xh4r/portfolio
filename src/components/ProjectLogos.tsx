import React from 'react';
import { useTheme } from '../context/theme';
import { assetUrl } from '../utils/assetUrl';

interface ProjectLogoAsset {
  src: string;
  darkSrc?: string;
  alt: string;
  isPhoto?: boolean;
}

const PROJECT_LOGO_ASSETS: Record<string, ProjectLogoAsset> = {
  // Hardware projects (custom app-style brand SVGs)
  'hw-krishimitra': { src: '/logos/krishimitra.svg', alt: 'Krishi Mitra logo' },
  'hw-emo': { src: '/logos/emo.svg', alt: 'EMO robot logo' },
  'hw-smartcar': { src: '/logos/smartcar.png', alt: 'SmartCar logo' },
  'hw-smartpark': { src: '/logos/smartpark.svg', alt: 'SmartPark AI logo' },

  // Software projects (real brand logos/favicons fetched from repos)
  agyp: { src: '/logos/agyp.svg', alt: 'agyp logo' },
  cryptocompanion: { src: '/logos/cryptocompanion.svg', alt: 'CryptoCompanion logo' },
  filo: { src: '/logos/filo-light.webp', darkSrc: '/logos/filo-dark.webp', alt: 'Filo app icon' },
  wagr: { src: '/logos/wagr.svg', alt: 'Wagr logo' },

  // Organization
  buildx: { src: '/logos/buildx.svg', alt: 'Build X logo' },
};

interface ProjectLogoProps {
  id: string;
  className?: string;
}

/**
 * Renders the real logo or photo thumbnail fetched from each project's repository.
 */
export const ProjectLogo: React.FC<ProjectLogoProps> = ({ id, className = 'w-full h-full' }) => {
  const { theme } = useTheme();
  const asset = PROJECT_LOGO_ASSETS[id];
  if (!asset) {
    return (
      <span className="font-mono text-[10px] font-bold uppercase text-[var(--accent)]">
        {id.slice(0, 2)}
      </span>
    );
  }

  const resolvedSrc = theme === 'dark' && asset.darkSrc ? asset.darkSrc : asset.src;

  return (
    <img
      src={assetUrl(resolvedSrc)}
      alt={asset.alt}
      loading="lazy"
      decoding="async"
      className={`${className} select-none ${
        asset.isPhoto ? 'object-cover' : 'object-contain p-1'
      }`}
    />
  );
};
