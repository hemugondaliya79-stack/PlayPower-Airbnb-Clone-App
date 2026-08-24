import React, { useState, useEffect } from 'react';
import { 
  Wifi, Tv, Utensils, Waves, Car, Wind, Sparkles, WashingMachine, Coffee, Bath
} from 'lucide-react';

const topAmenitiesList = [
  { name: 'Private heated Jacuzzi', icon: Bath },
  { name: 'Fast fiber WiFi – 200 Mbps', icon: Wifi },
  { name: 'Shared outdoor swimming pool', icon: Waves },
  { name: 'Free on-site parking', icon: Car },
  { name: '43-inch 4K Smart TV with Netflix', icon: Tv },
  { name: 'Full modular kitchen', icon: Utensils },
  { name: 'Daikin air conditioning', icon: Wind },
  { name: 'Automatic washing machine', icon: WashingMachine },
  { name: 'Balcony overlooking greenery', icon: Sparkles },
  { name: 'Electric kettle & toaster', icon: Coffee },
];

export default function AmenitiesSection({ amenities }) {
  const [showAllModal, setShowAllModal] = useState(false);

  const totalCount = amenities?.reduce((acc, cat) => acc + cat.items.length, 0) || 32;

  // ESC key listener & body scroll lock
  useEffect(() => {
    if (!showAllModal) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowAllModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showAllModal]);

  return (
    <div className="py-8 border-b border-[#DDDDDD] text-[#222222]">
      <h2 className="text-[22px] font-semibold text-[#222222] mb-6">
        What this place offers
      </h2>

      <div className="grid grid-cols-2 gap-y-4 gap-x-8">
        {topAmenitiesList.map((item, index) => {
          const IconComp = item.icon;
          return (
            <div key={index} className="flex items-center gap-4 text-[#222222]">
              <IconComp className="w-6 h-6 text-[#222222] flex-shrink-0" />
              <span className="text-base">{item.name}</span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setShowAllModal(true)}
        aria-label={`Show all ${totalCount} amenities`}
        className="mt-8 border border-[#222222] font-semibold text-base px-6 py-3 rounded-lg hover:bg-[#F7F7F7] transition-colors focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
      >
        Show all {totalCount} amenities
      </button>

      {/* Amenities Modal */}
      {showAllModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="All amenities modal"
        >
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#DDDDDD] flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold text-[#222222]">What this place offers</h3>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close amenities modal"
                className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors font-bold text-lg w-9 h-9 flex items-center justify-center focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-8 divide-y divide-[#DDDDDD]">
              {amenities?.map((cat, idx) => (
                <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                  <h4 className="font-semibold text-lg text-[#222222] mb-4">{cat.category}</h4>
                  <div className="space-y-3.5">
                    {cat.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-base text-[#222222]">
                        <span className="w-2 h-2 rounded-full bg-[#222222]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
