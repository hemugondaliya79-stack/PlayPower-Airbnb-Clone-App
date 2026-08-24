import React, { useState } from 'react';
import { Star, Search } from 'lucide-react';

export default function ReviewsSection({ listing }) {
  const [searchQuery, setSearchQuery] = useState('');

  const breakdown = listing.ratingsBreakdown || {
    cleanliness: 5.0,
    accuracy: 5.0,
    checkIn: 5.0,
    communication: 4.9,
    location: 4.9,
    value: 4.9,
  };

  const categories = [
    { label: 'Cleanliness', score: breakdown.cleanliness },
    { label: 'Accuracy', score: breakdown.accuracy },
    { label: 'Communication', score: breakdown.communication },
    { label: 'Location', score: breakdown.location },
    { label: 'Check-in', score: breakdown.checkIn },
    { label: 'Value', score: breakdown.value },
  ];

  const filteredReviews = listing.reviews?.filter((rev) => 
    rev.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rev.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rev.location.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <section className="py-12 border-b border-[#DDDDDD]" aria-label="Guest reviews">
      {/* Score Header & Search Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2">
          <Star className="w-6 h-6 fill-current text-[#222222]" />
          <h2 className="text-[22px] font-semibold text-[#222222]">
            {listing.rating} · {listing.reviewCount} reviews
          </h2>
        </div>

        {/* Real-time search keyword box */}
        <div className="relative w-full max-w-xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reviews..."
            className="w-full pl-9 pr-4 py-2 border border-[#DDDDDD] rounded-full text-xs text-[#222222] placeholder-[#717171] focus:outline-none focus:ring-2 focus:ring-[#FF385C] focus:border-transparent transition-all"
          />
          <div className="absolute left-3 top-2.5 text-[#717171]">
            <Search className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Rating Category Bars (2 columns) */}
      <div className="grid grid-cols-2 gap-x-20 gap-y-4 mb-10">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-base text-[#222222]">{cat.label}</span>
            <div className="flex items-center gap-3 w-1/2">
              <div className="w-full bg-[#DDDDDD] h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-[#222222] h-full rounded-full" 
                  style={{ width: `${(cat.score / 5) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-[#222222] w-6 text-right">
                {cat.score.toFixed(1)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Review Cards Grid (2 columns) */}
      <div className="grid grid-cols-2 gap-x-20 gap-y-8">
        {filteredReviews.map((rev) => (
          <div key={rev.id} className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <img
                src={rev.avatar}
                alt={rev.author}
                className="w-12 h-12 rounded-full object-cover border border-[#DDDDDD]"
              />
              <div>
                <h3 className="font-semibold text-base text-[#222222]">{rev.author}</h3>
                <p className="text-xs text-[#717171]">{rev.location} · {rev.date}</p>
              </div>
            </div>
            <p className="text-base text-[#222222] leading-relaxed">
              {rev.content}
            </p>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-10">
          <p className="text-sm text-[#717171]">No reviews match your keyword search "{searchQuery}"</p>
        </div>
      )}

      <button 
        type="button"
        aria-label={`Show all ${listing.reviewCount} reviews`}
        className="mt-8 border border-[#222222] font-semibold text-base px-6 py-3 rounded-lg hover:bg-[#F7F7F7] transition-colors focus:ring-2 focus:ring-[#FF385C]"
      >
        Show all {listing.reviewCount} reviews
      </button>
    </section>
  );
}
