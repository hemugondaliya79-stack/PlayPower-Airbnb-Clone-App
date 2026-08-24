import React from 'react';
import { Share, Heart } from 'lucide-react';

export default function ListingHeader({ listing, isSaved, onToggleSave, onShare }) {
  return (
    <section className="pt-6 pb-4" aria-label="Listing title and actions">
      <div className="flex items-start justify-between gap-4">
        {/* Left: Property Title */}
        <h1 className="text-[26px] leading-8 font-semibold text-[#222222] tracking-tight">
          {listing.title}
        </h1>

        {/* Right: Share & Save Action Buttons */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={onShare}
            aria-label="Share this listing"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F7F7F7] text-sm font-medium text-[#222222] underline underline-offset-2 transition-colors focus:ring-2 focus:ring-[#FF385C]"
          >
            <Share className="w-4 h-4 stroke-[2]" />
            <span>Share</span>
          </button>
          
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F7F7F7] text-sm font-medium text-[#222222] underline underline-offset-2 transition-colors focus:ring-2 focus:ring-[#FF385C]"
          >
            <Heart 
              className={`w-4 h-4 transition-all duration-200 ${
                isSaved 
                  ? 'fill-[#FF385C] text-[#FF385C] scale-110' 
                  : 'text-[#222222] stroke-[2]'
              }`} 
            />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
