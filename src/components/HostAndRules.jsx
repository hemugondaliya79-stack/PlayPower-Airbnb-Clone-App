import React, { useState, useEffect } from 'react';
import { ShieldCheck, MessageCircle, Clock, HeartHandshake, X, FileText, Ban, CalendarDays } from 'lucide-react';

export default function HostAndRules({ listing }) {
  const host = listing.host;
  
  // Modal states
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Focus lock & ESC key listener for modals
  useEffect(() => {
    if (!showRulesModal && !showCancelModal) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowRulesModal(false);
        setShowCancelModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showRulesModal, showCancelModal]);

  return (
    <div className="divide-y divide-[#DDDDDD] text-[#222222] select-none">
      {/* Host Details Section */}
      <section className="py-12" aria-label="Host details">
        <div className="flex items-center gap-4 mb-6">
          <img
            src={host.avatar}
            alt={host.name}
            className="w-16 h-16 rounded-full object-cover border border-[#DDDDDD]"
          />
          <div>
            <h2 className="text-[22px] font-semibold text-[#222222]">
              Hosted by {host.name}
            </h2>
            <p className="text-sm text-[#717171]">
              Joined in 2021 · {host.yearsHosting} years hosting {host.coHost ? `· Co-host: ${host.coHost}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-6 text-sm text-[#222222] flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FF385C]" />
            <span className="font-semibold">{listing.reviewCount} Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-[#FF385C]" />
            <span className="font-semibold">Superhost</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#717171]" />
            <span>Response rate: <strong>{host.responseRate}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#717171]" />
            <span>Responds <strong>{host.responseTime}</strong></span>
          </div>
        </div>

        <p className="text-base text-[#222222] leading-relaxed max-w-3xl mb-6">
          {host.bio}
        </p>

        <button 
          type="button"
          className="border border-[#222222] font-semibold text-base px-6 py-3 rounded-lg hover:bg-[#F7F7F7] transition-colors focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
        >
          Contact host
        </button>
      </section>

      {/* Things to Know / House Rules Section */}
      <section className="py-12" aria-label="House rules and policies">
        <h2 className="text-[22px] font-semibold text-[#222222] mb-6">
          Things to know
        </h2>

        <div className="grid grid-cols-3 gap-8 text-base text-[#222222]">
          {/* House Rules Column */}
          <div>
            <h3 className="font-semibold text-lg mb-3">House rules</h3>
            <ul className="space-y-2 text-sm text-[#222222] mb-4">
              {listing.houseRules?.slice(0, 3).map((rule, idx) => (
                <li key={idx}>
                  <strong>{rule.title}:</strong> {rule.value}
                </li>
              ))}
            </ul>
            <button 
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="text-sm font-semibold underline hover:text-[#717171] flex items-center gap-1.5 cursor-pointer"
            >
              <span>Show all rules</span>
            </button>
          </div>

          {/* Safety & Property Column */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Safety & property</h3>
            <ul className="space-y-2 text-sm text-[#222222]">
              {listing.safetyDetails?.slice(0, 3).map((item, idx) => (
                <li key={idx} className="text-[#222222]">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Cancellation Policy Column */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Cancellation policy</h3>
            <p className="text-sm text-[#222222] leading-relaxed">
              Free cancellation for 48 hours. Cancel before check-in on Aug 22 for a partial refund.
            </p>
            <button 
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="mt-4 text-sm font-semibold underline hover:text-[#717171] block cursor-pointer"
            >
              Show more
            </button>
          </div>
        </div>

        {/* 1. House Rules Modal */}
        {showRulesModal && (
          <div 
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="All house rules modal"
          >
            <div className="bg-white rounded-2xl w-full max-w-xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-[#222222]">
              <div className="p-5 border-b border-[#DDDDDD] flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-[#222222]">House rules</h3>
                <button
                  type="button"
                  onClick={() => setShowRulesModal(false)}
                  aria-label="Close house rules modal"
                  className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors font-bold text-lg w-9 h-9 flex items-center justify-center focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#222222]" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                <p className="text-sm text-[#717171]">
                  You'll be staying in Rohan & Sneha's home, so please treat it with care and respect.
                </p>
                <div className="space-y-4">
                  {listing.houseRules?.map((rule, idx) => (
                    <div key={idx} className="flex gap-4">
                      <FileText className="w-5 h-5 text-[#FF385C] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm text-[#222222]">{rule.title}</h4>
                        <p className="text-sm text-[#717171] mt-0.5">{rule.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Cancellation Policy Visual Timeline Modal */}
        {showCancelModal && (
          <div 
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-label="Cancellation policy details modal"
          >
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-[#222222]">
              <div className="p-5 border-b border-[#DDDDDD] flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-[#222222]">Cancellation policy</h3>
                <button
                  type="button"
                  onClick={() => setShowCancelModal(false)}
                  aria-label="Close cancellation policy modal"
                  className="p-2 hover:bg-[#F7F7F7] rounded-full transition-colors font-bold text-lg w-9 h-9 flex items-center justify-center focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#222222]" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-8">
                <div>
                  <h4 className="font-bold text-base text-[#222222] mb-1">Cancel by August 22 for a full refund</h4>
                  <p className="text-sm text-[#717171]">
                    Here are the cancellation timelines relative to check-in on August 29, 2026.
                  </p>
                </div>

                {/* Visual Timeline Diagram */}
                <div className="relative pt-8 pb-12 px-4">
                  {/* Timeline Horizontal Line */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#DDDDDD] -translate-y-1/2" />
                  
                  {/* Active Line Segment */}
                  <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-green-500 -translate-y-1/2" />

                  {/* Timeline Nodes */}
                  <div className="relative flex justify-between">
                    {/* Node 1: Full Refund */}
                    <div className="flex flex-col items-center text-center max-w-[150px] relative">
                      <div className="w-6 h-6 rounded-full bg-green-500 border-4 border-white shadow-md z-10 mb-3" />
                      <span className="font-bold text-xs text-[#222222]">Aug 24 (Today)</span>
                      <span className="text-[10px] text-green-700 font-semibold mt-1">Full Refund</span>
                    </div>

                    {/* Node 2: 50% Refund */}
                    <div className="flex flex-col items-center text-center max-w-[150px] relative">
                      <div className="w-6 h-6 rounded-full bg-yellow-500 border-4 border-white shadow-md z-10 mb-3" />
                      <span className="font-bold text-xs text-[#222222]">Aug 26</span>
                      <span className="text-[10px] text-yellow-700 font-semibold mt-1">50% Refund</span>
                    </div>

                    {/* Node 3: No Refund */}
                    <div className="flex flex-col items-center text-center max-w-[150px] relative">
                      <div className="w-6 h-6 rounded-full bg-red-500 border-4 border-white shadow-md z-10 mb-3" />
                      <span className="font-bold text-xs text-[#222222]">Aug 29 (Check-in)</span>
                      <span className="text-[10px] text-red-700 font-semibold mt-1">No Refund</span>
                    </div>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#DDDDDD] text-sm leading-relaxed">
                  <div>
                    <h5 className="font-bold text-[#222222] mb-1.5 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-green-600" />
                      <span>Full refund window</span>
                    </h5>
                    <p className="text-[#717171] text-xs">
                      Cancel up to 48 hours before check-in for a full refund of the nightly rate. Cleaning fees are always refunded if you cancel before check-in.
                    </p>
                  </div>
                  <div>
                    <h5 className="font-bold text-[#222222] mb-1.5 flex items-center gap-2">
                      <Ban className="w-4 h-4 text-red-600" />
                      <span>No refund policy</span>
                    </h5>
                    <p className="text-[#717171] text-xs">
                      No refunds are available for cancellations made within 24 hours of the check-in date or during the stay.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
