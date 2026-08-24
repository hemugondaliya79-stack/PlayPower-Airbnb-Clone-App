import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function ListingDescription({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="py-8 border-b border-[#DDDDDD] text-[#222222]">
      <h2 className="text-[22px] font-semibold text-[#222222] mb-4">
        About this space
      </h2>
      
      <div className={`text-base leading-relaxed text-[#222222] whitespace-pre-line relative ${!isExpanded ? 'line-clamp-6' : ''}`}>
        {description}
      </div>

      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-4 font-semibold underline flex items-center gap-1 hover:text-[#717171] transition-colors text-base focus:outline-none focus:ring-2 focus:ring-[#FF385C] rounded cursor-pointer"
      >
        <span>{isExpanded ? 'Show less' : 'Show more'}</span>
        <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? '-rotate-90' : ''}`} />
      </button>
    </div>
  );
}
