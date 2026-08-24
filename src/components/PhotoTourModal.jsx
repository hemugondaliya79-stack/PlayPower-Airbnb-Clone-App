import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Share, Heart } from 'lucide-react';

export default function PhotoTourModal({ 
  isOpen, 
  onClose, 
  photos, 
  onOpenLightbox,
  isSaved,
  onToggleSave,
  onShare 
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const closeButtonRef = useRef(null);
  const containerRef = useRef(null);

  // Group photos by category
  const categories = ['All', ...new Set(photos.map((p) => p.category))];

  const filteredPhotos = activeCategory === 'All' 
    ? photos 
    : photos.filter((p) => p.category === activeCategory);

  // ESC key listener & focus management
  useEffect(() => {
    if (!isOpen) return;

    // Focus close button on mount
    closeButtonRef.current?.focus();

    // Prevent background scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    container?.addEventListener('keydown', handleTabKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      container?.removeEventListener('keydown', handleTabKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-40 bg-white flex flex-col overflow-hidden animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour gallery"
    >
      {/* Sticky Header Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DDDDDD] px-6 h-16 flex items-center justify-between">
        {/* Left: Back / Close Button */}
        <div className="flex items-center gap-3">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo tour"
            className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors focus:ring-2 focus:ring-[#FF385C]"
          >
            <ArrowLeft className="w-5 h-5 text-[#222222]" />
          </button>
          <span className="font-semibold text-lg text-[#222222]">Photo tour</span>
        </div>

        {/* Center: Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-2xl px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#222222] text-white shadow-sm'
                  : 'bg-[#F7F7F7] text-[#717171] hover:bg-[#EBEBEB] hover:text-[#222222]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right: Share & Save Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onShare}
            aria-label="Share listing"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#F7F7F7] text-sm font-semibold underline underline-offset-2 transition-colors focus:ring-2 focus:ring-[#FF385C]"
          >
            <Share className="w-4 h-4 stroke-[2]" />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={isSaved ? "Saved to wishlist" : "Save to wishlist"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#F7F7F7] text-sm font-semibold underline underline-offset-2 transition-colors focus:ring-2 focus:ring-[#FF385C]"
          >
            <Heart 
              className={`w-4 h-4 ${
                isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-[#222222] stroke-[2]'
              }`} 
            />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </header>

      {/* Main Gallery Scroll Area */}
      <main className="flex-1 overflow-y-auto px-8 py-10 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-2 gap-8">
          {filteredPhotos.map((photo) => {
            const originalIndex = photos.findIndex((p) => p.id === photo.id);
            return (
              <div
                key={photo.id}
                onClick={() => onOpenLightbox(originalIndex)}
                className="group cursor-pointer space-y-3 bg-white rounded-2xl overflow-hidden border border-[#DDDDDD] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLightbox(originalIndex);
                  }
                }}
                aria-label={`View photo ${originalIndex + 1}: ${photo.title}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#717171] uppercase tracking-wider mb-1">
                    <span>{photo.category}</span>
                    <span>Photo {originalIndex + 1} of {photos.length}</span>
                  </div>
                  <h3 className="font-semibold text-lg text-[#222222]">{photo.title}</h3>
                  <p className="text-sm text-[#717171] mt-1 leading-relaxed">{photo.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
