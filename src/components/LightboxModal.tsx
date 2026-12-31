import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types/school';
import { formatDisplayDate } from '../services/schoolRepository';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#071528]/95 text-white"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="text-xs text-[#CBD5E1] tabular-nums">
          <span>{item.category}</span>
          <span className="mx-2 text-white/30" aria-hidden="true">·</span>
          <span>
            {activeIndex + 1} / {items.length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors"
          aria-label="Close image viewer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
        <button
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#0B1F3A]/80 text-white hover:bg-[#0B1F3A] sm:left-6"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex max-h-[70vh] w-full max-w-5xl items-center justify-center">
          <SafeImage
            src={item.imageUrl}
            alt={item.title}
            fallbackTitle={item.title}
            fallbackSubtitle={item.caption}
            className="max-h-[70vh] w-auto max-w-full object-contain border border-white/10"
          />
        </div>

        <button
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#0B1F3A]/80 text-white hover:bg-[#0B1F3A] sm:right-6"
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="border-t border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif text-xl font-medium text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">{item.caption}</p>
          </div>
          <p className="text-xs text-[#E5C672] shrink-0 tabular-nums">
            {formatDisplayDate(item.date)}
          </p>
        </div>
      </div>
    </div>
  );
};
