import React from 'react';
import { Grid3X3 } from 'lucide-react';

export default function PhotoGrid({ photos, onOpenPhotoTour, onOpenLightbox }) {
  const heroPhoto = photos[0];
  const gridPhotos = photos.slice(1, 5);

  return (
    <section className="relative my-3 select-none" aria-label="Listing photo gallery">
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[440px] rounded-2xl overflow-hidden">
        {/* Large Primary Image on Left (2 cols, 2 rows) */}
        {heroPhoto && (
          <div 
            onClick={() => onOpenLightbox(0)}
            className="col-span-2 row-span-2 relative cursor-pointer group overflow-hidden bg-[#f0f0f0]"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox(0);
              }
            }}
            aria-label={`View photo 1: ${heroPhoto.title} in lightbox`}
          >
            <img
              src={heroPhoto.url}
              alt={heroPhoto.title}
              className="w-full h-full object-cover group-hover:scale-[1.025] group-hover:brightness-95 transition-all duration-300 ease-out"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
          </div>
        )}

        {/* 4 Smaller Grid Images on Right (2x2 Grid) */}
        {gridPhotos.map((photo, index) => {
          const photoIndex = index + 1;
          return (
            <div
              key={photo.id || photoIndex}
              onClick={() => onOpenLightbox(photoIndex)}
              className="relative cursor-pointer group overflow-hidden bg-[#f0f0f0]"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenLightbox(photoIndex);
                }
              }}
              aria-label={`View photo ${photoIndex + 1}: ${photo.title} in lightbox`}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-[1.025] group-hover:brightness-95 transition-all duration-300 ease-out"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
            </div>
          );
        })}
      </div>

      {/* Floating "Show all photos" button at bottom right */}
      <button
        type="button"
        onClick={onOpenPhotoTour}
        aria-label={`Show all ${photos.length} photos`}
        className="absolute bottom-5 right-5 bg-white/95 hover:bg-white text-[#222222] font-semibold text-sm px-3.5 py-1.5 rounded-lg border border-[#222222] shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2 transition-all duration-150 backdrop-blur-sm focus:ring-2 focus:ring-[#FF385C]"
      >
        <Grid3X3 className="w-4 h-4" />
        <span>Show all photos</span>
      </button>
    </section>
  );
}
