import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useLightbox } from '../context/LightboxContext';

export function LightboxModal() {
  const { items, activeIndex, closeLightbox, nextImage, prevImage } = useLightbox();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && items.length > 1) nextImage();
      if (e.key === 'ArrowLeft' && items.length > 1) prevImage();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, items.length, closeLightbox, nextImage, prevImage]);

  if (!isOpen || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md sm:p-6"
      onClick={closeLightbox}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 text-slate-200">
          <div className="flex items-center gap-2.5 min-w-0">
            {current.tag && (
              <span className="font-mono-tech shrink-0 rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[11px] font-medium text-sky-300">
                {current.tag}
              </span>
            )}
            <span className="truncate text-sm font-medium text-slate-200">
              {items.length > 1 ? `${(activeIndex ?? 0) + 1} / ${items.length}` : 'Media Preview'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <a
              href={current.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Original</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close media preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 transition hover:border-sky-400/50 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="relative flex min-h-[42vh] flex-1 items-center justify-center bg-slate-950/90 p-3 sm:min-h-[50vh] sm:p-5">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-slate-100 backdrop-blur transition hover:border-sky-400/60 hover:bg-slate-800"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/85 text-slate-100 backdrop-blur transition hover:border-sky-400/60 hover:bg-slate-800"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption bar */}
        {current.caption && (
          <div className="border-t border-slate-800 bg-slate-900 px-5 py-3.5 text-sm leading-relaxed text-slate-300">
            {current.caption}
          </div>
        )}
      </div>
    </div>
  );
}
