import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { sound } from '../utils/audio';
import { assetUrl } from '../utils/assetUrl';

interface PhotoItem {
  id: string;
  src: string;
}

const ALL_PHOTOS: PhotoItem[] = [
  { id: 'a', src: '/photos/a.jpg' },
  { id: 'b', src: '/photos/b.jpg' },
  { id: 'c', src: '/photos/c.jpg' },
  { id: 'd', src: '/photos/d.jpg' },
  { id: 'e', src: '/photos/e.jpg' },
  { id: 'f', src: '/photos/f.jpg' },
  { id: 'g', src: '/photos/g.jpg' },
  { id: 'h', src: '/photos/h.jpg' },
  { id: 'i', src: '/photos/i.jpg' },
  { id: 'j', src: '/photos/j.jpg' },
  { id: 'k', src: '/photos/k.jpg' },
  { id: 'l', src: '/photos/l.jpg' },
  { id: 'm', src: '/photos/m.jpg' },
  { id: 'n', src: '/photos/n.jpg' },
  { id: 'o', src: '/photos/o.jpg' },
  { id: 'p', src: '/photos/p.jpg' },
  { id: 'q', src: '/photos/q.jpg' },
  { id: 's', src: '/photos/s.jpg' },
  { id: 't', src: '/photos/t.jpg' },
  { id: 'u', src: '/photos/u.jpg' },
  { id: 'v', src: '/photos/v.jpg' },
  { id: 'w', src: '/photos/w.jpg' },
  { id: 'x', src: '/photos/x.jpg' },
  { id: 'y', src: '/photos/y.jpg' },
  { id: 'z', src: '/photos/z.jpg' },
];

const TOP_ROW_PHOTOS = ALL_PHOTOS.slice(0, 13);
const BOTTOM_ROW_PHOTOS = ALL_PHOTOS.slice(13);

interface PhotoMarqueeProps {
  onModalOpenChange?: (isOpen: boolean) => void;
}

export const PhotoMarquee: React.FC<PhotoMarqueeProps> = ({ onModalOpenChange }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleOpenPhoto = (photoId: string) => {
    sound.playBlip(680, 0.03);
    const idx = ALL_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setSelectedIndex(idx);
      onModalOpenChange?.(true);
    }
  };

  const handleCloseModal = useCallback(() => {
    sound.playBlip(440, 0.03);
    setSelectedIndex(null);
    onModalOpenChange?.(false);
  }, [onModalOpenChange]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    sound.playBlip(550, 0.03);
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length
    );
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    sound.playBlip(600, 0.03);
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % ALL_PHOTOS.length));
  }, [selectedIndex]);

  // Keyboard navigation for modal
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleCloseModal, handlePrev, handleNext]);

  const renderTile = (photo: PhotoItem, keyPrefix: string) => (
    <button
      key={`${keyPrefix}-${photo.id}`}
      type="button"
      onClick={() => handleOpenPhoto(photo.id)}
      aria-label={`Open snapshot ${photo.id.toUpperCase()}`}
      className="group relative overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] rounded-none cursor-pointer select-none transition-colors w-52 sm:w-64 md:w-72 aspect-[4/3] shrink-0"
    >
      <img
        src={assetUrl(photo.src)}
        alt={`Snapshot ${photo.id.toUpperCase()}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
      />
    </button>
  );

  const renderMarqueeRow = (photos: PhotoItem[], direction: 'left' | 'right', rowKey: string) => (
    <div className="photo-marquee-viewport w-full">
      <div
        className={`photo-marquee-track ${
          direction === 'left' ? 'photo-marquee-left' : 'photo-marquee-right'
        }`}
        style={{
          animationPlayState: selectedIndex !== null ? 'paused' : undefined,
        }}
      >
        {[0, 1].map((dupIdx) => (
          <div
            key={`${rowKey}-strip-${dupIdx}`}
            aria-hidden={dupIdx === 1}
            className="flex items-center gap-3 pr-3 shrink-0"
          >
            {photos.map((photo) => renderTile(photo, `${rowKey}-${dupIdx}`))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="photos" className="relative py-12 sm:py-16 w-full overflow-hidden">
      {/* Section Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-left">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
            Snapshots
          </h2>
          <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
        </div>
      </div>

      {/* Dual-Row Seamless Marquee */}
      <div className="space-y-3">
        {renderMarqueeRow(TOP_ROW_PHOTOS, 'left', 'top')}
        {renderMarqueeRow(BOTTOM_ROW_PHOTOS, 'right', 'bottom')}
      </div>

      {/* Simple Lightbox Modal (portaled above Navbar & MissionRail stacking contexts) */}
      {selectedIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
            onClick={handleCloseModal}
          >
            {/* Close Cross Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseModal();
              }}
              aria-label="Close snapshot"
              title="Close (Esc)"
              className="fixed right-4 top-4 z-10 p-2 rounded-none bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Button (outside image) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous snapshot"
              title="Previous photo (Arrow Left)"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-none bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={assetUrl(ALL_PHOTOS[selectedIndex].src)}
              alt={`Snapshot ${ALL_PHOTOS[selectedIndex].id.toUpperCase()}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[calc(100vw-6.5rem)] sm:max-w-[calc(100vw-10rem)] w-auto object-contain select-none"
            />

            {/* Next Button (outside image) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next snapshot"
              title="Next photo (Arrow Right)"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-none bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>,
          document.body
        )}
    </section>
  );
};
