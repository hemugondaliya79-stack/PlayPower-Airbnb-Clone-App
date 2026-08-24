import React, { useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Share, Heart } from 'lucide-react';

export default function Lightbox({
  isOpen,
  currentIndex,
  photos,
  onClose,
  onNext,
  onPrev,
  onSelectIndex,
  isSaved,
  onToggleSave,
  onShare,
}) {
  const closeBtnRef = useRef(null);
  const containerRef = useRef(null);

  // Keyboard navigation listener (ESC to close, LEFT / RIGHT arrows)
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (!isOpen) return;

    // Focus close button on open for accessibility
    closeBtnRef.current?.focus();

    // Prevent background scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus trap implementation
    const container = containerRef.current;
    const focusableElements = container?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) || [];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    container?.addEventListener('keydown', handleTabKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      container?.removeEventListener('keydown', handleTabKey);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex] || photos[0];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen image lightbox"
    >
      {/* Lightbox Top Header */}
      <header className="px-6 py-4 flex items-center justify-between text-white z-20">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox (ESC)"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 text-white text-sm font-semibold transition-colors focus:ring-2 focus:ring-white focus:outline-none"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
          <span>Close</span>
        </button>

        {/* Dynamic Image Counter */}
        <div className="text-sm font-semibold tracking-wider text-white/90">
          {currentIndex + 1} of {photos.length}
        </div>

        {/* Share & Save Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onShare}
            aria-label="Share photo"
            className="p-2.5 rounded-full hover:bg-white/10 text-white transition-colors focus:ring-2 focus:ring-white focus:outline-none"
          >
            <Share className="w-4 h-4 stroke-[2]" />
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={isSaved ? "Saved" : "Save"}
            className="p-2.5 rounded-full hover:bg-white/10 text-white transition-colors focus:ring-2 focus:ring-white focus:outline-none"
          >
            <Heart
              className={`w-4 h-4 ${
                isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-white stroke-[2]'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Main Lightbox Body (Center Image & Previous/Next Navigation Arrows) */}
      <main className="relative flex-1 flex items-center justify-center px-16 min-h-0">
        {/* Previous Button (Left Arrow) */}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photo (Left arrow key)"
          className="absolute left-6 z-20 w-12 h-12 rounded-full border border-white/30 bg-black/40 hover:bg-black/80 hover:scale-105 active:scale-95 text-white flex items-center justify-center transition-all focus:ring-2 focus:ring-white focus:outline-none shadow-lg"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Big Central Image */}
        <div className="relative max-w-5xl max-h-[75vh] w-full flex items-center justify-center">
          <img
            key={currentPhoto.id || currentIndex}
            src={currentPhoto.url}
            alt={currentPhoto.title}
            className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl transition-opacity duration-200 animate-in fade-in"
          />
        </div>

        {/* Next Button (Right Arrow) */}
        <button
          type="button"
          onClick={onNext}
          aria-label="Next photo (Right arrow key)"
          className="absolute right-6 z-20 w-12 h-12 rounded-full border border-white/30 bg-black/40 hover:bg-black/80 hover:scale-105 active:scale-95 text-white flex items-center justify-center transition-all focus:ring-2 focus:ring-white focus:outline-none shadow-lg"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>
      </main>

      {/* Lightbox Photo Thumbnail Ribbon */}
      <div className="w-full max-w-2xl mx-auto px-6 py-2 z-20 flex justify-center gap-2 overflow-x-auto select-none no-scrollbar">
        {photos.map((photo, index) => {
          const active = index === currentIndex;
          return (
            <button
              key={photo.id || index}
              type="button; cursor-pointer"
              onClick={() => onSelectIndex(index)}
              aria-label={`Show image ${index + 1}`}
              className={`w-14 h-10 rounded-md overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                active 
                  ? 'border-[#FF385C] scale-110 opacity-100' 
                  : 'border-transparent opacity-50 hover:opacity-80'
              }`}
            >
              <img 
                src={photo.url} 
                alt="" 
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {/* Lightbox Footer (Title & Caption) */}
      <footer className="px-6 py-5 text-center text-white/90 z-20 max-w-3xl mx-auto w-full">
        <h3 className="text-base font-semibold text-white">{currentPhoto.title}</h3>
        <p className="text-xs text-white/70 mt-1">{currentPhoto.caption}</p>
      </footer>
    </div>
  );
}
