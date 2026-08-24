import React from 'react';
import { MapPin } from 'lucide-react';

export default function LocationSection({ location }) {
  return (
    <section className="py-12 border-b border-[#DDDDDD]" aria-label="Location information">
      <h2 className="text-[22px] font-semibold text-[#222222] mb-2">
        Where you'll be
      </h2>
      <p className="text-base text-[#222222] mb-6">
        {location || "Candolim, Goa, India"}
      </p>

      {/* Map Preview Card */}
      <div className="relative w-full h-[440px] rounded-2xl overflow-hidden border border-[#DDDDDD] bg-[#e5e3df] shadow-inner flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
          alt="Map location in Candolim Goa"
          className="w-full h-full object-cover brightness-95 saturate-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        
        {/* Custom Marker Pin */}
        <div className="absolute flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-[#FF385C] text-white flex items-center justify-center shadow-2xl border-4 border-white animate-bounce">
            <MapPin className="w-7 h-7 fill-white text-[#FF385C]" />
          </div>
          <div className="bg-white/95 px-3.5 py-1 rounded-full text-xs font-bold text-[#222222] shadow-lg mt-2 border border-[#DDDDDD] backdrop-blur-xs">
            Exact location provided after booking
          </div>
        </div>
      </div>

      {/* Neighborhood Description */}
      <div className="mt-6 text-base text-[#222222] leading-relaxed max-w-3xl">
        <h3 className="font-semibold text-lg mb-2">Candolim, North Goa</h3>
        <p className="text-[#717171]">
          Located in a serene and upscale gated residential area of Candolim, just a 5-minute leisure walk from Candolim Beach and the popular beach shacks. You are moments away from top-rated restaurants including Fishermans Cove, Calamari, and Bob's Inn, yet secluded enough to enjoy a tranquil night in the private jacuzzi.
        </p>
      </div>
    </section>
  );
}
