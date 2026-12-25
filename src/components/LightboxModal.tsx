import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  id?: string;
  src: string;
  title?: string;
  subtitle?: string;
  type?: 'image' | 'youtube';
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (items.length > 1 && e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (items.length > 1 && e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (items.length <= 1 || current.type === 'youtube') return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (
      items.length <= 1 ||
      current.type === 'youtube' ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const deltaX = endX - touchStartX.current;
    const deltaY = endY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/95 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Media viewer'}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition cursor-pointer"
        aria-label="Close lightbox"
      >
        <X className="h-6 w-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="hidden sm:flex absolute left-4 md:left-6 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition cursor-pointer items-center justify-center"
            aria-label="Previous item"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="hidden sm:flex absolute right-4 md:right-6 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition cursor-pointer items-center justify-center"
            aria-label="Next item"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {current.type === 'youtube' ? (
          <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black border border-white/10">
            <iframe
              key={current.src}
              src={`${current.src}${current.src.includes('?') ? '&' : '?'}autoplay=1`}
              title={current.title || 'RPS Video'}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <img
            key={current.id || current.src}
            src={current.src}
            alt={current.title || 'RPS Dharuhera Gallery'}
            className="max-h-[75vh] sm:max-h-[80vh] w-auto max-w-full rounded-xl object-contain shadow-2xl bg-white/5 transition-opacity duration-200"
          />
        )}

        <div className="mt-4 flex flex-col items-center text-center text-white max-w-2xl">
          {current.title && <p className="text-base font-semibold">{current.title}</p>}
          {current.subtitle && <p className="text-sm text-white/75 mt-1">{current.subtitle}</p>}
          {items.length > 1 && (
            <div className="mt-3 flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                className="sm:hidden inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>
              <p className="text-xs font-semibold text-[#D6AD60] tracking-wider">
                {activeIndex + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={goNext}
                className="sm:hidden inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
                aria-label="Next photo"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
