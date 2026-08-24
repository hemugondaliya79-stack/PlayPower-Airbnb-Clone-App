import React from 'react';
import { Trophy, KeyRound, Sparkles, MapPin, CalendarCheck2, ShieldCheck } from 'lucide-react';

const highlightIconMap = {
  Trophy,
  Sparkles,
  KeyRound,
  MapPin,
  CalendarCheck2,
};

export default function ListingOverview({ listing }) {
  return (
    <div className="py-6 border-b border-[#DDDDDD] text-[#222222]">
      {/* Host Specs Row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[#222222] leading-tight">
            Entire serviced apartment in Candolim, India
          </h2>
          <p className="text-[15px] text-[#717171] mt-1 font-normal">
            {listing.specs.guests} guests · {listing.specs.bedrooms} bedroom{listing.specs.bedrooms > 1 ? 's' : ''} · {listing.specs.beds} bed{listing.specs.beds > 1 ? 's' : ''} · {listing.specs.baths} bathroom{listing.specs.baths > 1 ? 's' : ''}
          </p>
        </div>
        <div className="relative flex-shrink-0 ml-4">
          <img
            src={listing.host.avatar}
            alt={listing.host.name}
            className="w-14 h-14 rounded-full object-cover border border-[#DDDDDD]"
          />
          {listing.host.isSuperhost && (
            <div 
              className="absolute -bottom-1 -right-1 bg-[#FF385C] text-white p-1 rounded-full shadow-sm" 
              title="Superhost"
            >
              <ShieldCheck className="w-3 h-3" />
            </div>
          )}
        </div>
      </div>

      {/* Guest Favourite Badge Section */}
      {listing.isGuestFavorite && (
        <div className="mt-6 p-4 rounded-2xl border border-[#DDDDDD] bg-white flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🏅</div>
            <div>
              <div className="font-semibold text-base text-[#222222]">Guest favourite</div>
              <div className="text-xs text-[#717171]">One of the most loved homes on Airbnb, according to guests</div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-right">
            <div>
              <div className="font-bold text-lg leading-tight text-[#222222]">{listing.rating}</div>
              <div className="text-[11px] text-[#717171]">★★★★★</div>
            </div>
            <div className="h-8 w-[1px] bg-[#DDDDDD]" aria-hidden="true" />
            <div>
              <div className="font-bold text-lg leading-tight text-[#222222]">{listing.reviewCount}</div>
              <div className="text-[11px] text-[#717171] underline font-medium cursor-pointer">Reviews</div>
            </div>
          </div>
        </div>
      )}

      {/* Highlights List */}
      <div className="mt-8 space-y-6">
        {listing.highlights.map((highlight, idx) => {
          const IconComp = highlightIconMap[highlight.icon] || Trophy;
          return (
            <div key={idx} className="flex items-start gap-4">
              <IconComp className="w-6 h-6 text-[#222222] flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-base text-[#222222]">{highlight.title}</h3>
                <p className="text-sm text-[#717171] mt-0.5 leading-snug">{highlight.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
