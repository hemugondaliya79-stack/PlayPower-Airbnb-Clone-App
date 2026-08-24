import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronDown, Flag, Tag, Plus, Minus, Calendar } from 'lucide-react';

export default function BookingWidget({ listing }) {
  const [isReserved, setIsReserved] = useState(false);
  const [claimedPromo, setClaimedPromo] = useState(false);

  // Dynamic booking states (default dates loaded initially)
  const [checkIn, setCheckIn] = useState('2026-08-24');
  const [checkOut, setCheckOut] = useState('2026-08-29');
  
  // Guest counts
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(1);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);

  // Dropdown states
  const [showCalendar, setShowCalendar] = useState(false);
  const [showGuests, setShowGuests] = useState(false);

  // Refs for clicking outside
  const calendarRef = useRef(null);
  const guestRef = useRef(null);

  // Click outside listener to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
      if (guestRef.current && !guestRef.current.contains(event.target)) {
        setShowGuests(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const currency = listing.currency || "₹";
  const pricePerNight = listing.pricePerNight || 4899;
  const cleaningFee = listing.cleaningFee || 1200;

  // Recalculate nights
  const getNights = () => {
    if (!checkIn || !checkOut) return 0;
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = d2 - d1;
    if (isNaN(diff) || diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const hasDates = checkIn !== '' && checkOut !== '';
  const nights = getNights();
  const basePrice = pricePerNight * nights;
  
  // Promo code 10% discount
  const promoDiscount = (claimedPromo && hasDates) ? Math.round(basePrice * 0.1) : 0;
  const discountablePrice = basePrice - promoDiscount;

  // Dynamic fees based on basePrice proportions
  const serviceFee = hasDates ? Math.round(discountablePrice * 0.0736) : 0;
  const taxes = hasDates ? Math.round(discountablePrice * 0.0408) : 0;
  const totalPrice = hasDates ? (discountablePrice + cleaningFee + serviceFee + taxes) : 0;

  const formatPrice = (num) => {
    return `${currency}${Number(num).toLocaleString('en-IN')}`;
  };

  const guestText = () => {
    const totalGuests = adults + childrenCount;
    let text = `${totalGuests} guest${totalGuests > 1 ? 's' : ''}`;
    if (infants > 0) {
      text += `, ${infants} infant${infants > 1 ? 's' : ''}`;
    }
    if (pets > 0) {
      text += `, ${pets} pet${pets > 1 ? 's' : ''}`;
    }
    return text;
  };

  // Generate calendar days for August 2026 (Sat start)
  const daysInAugust = Array.from({ length: 31 }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: 6 }, (_, i) => i); 

  const handleDaySelect = (day) => {
    const dateStr = `2026-08-${String(day).padStart(2, '0')}`;
    
    // Selecting check-in
    if (showCalendar === 'checkin' || !checkIn) {
      setCheckIn(dateStr);
      // If check-out is before or equal to new check-in, set checkout to 1 day after
      if (!checkOut || new Date(checkOut) <= new Date(dateStr)) {
        const nextDay = new Date(dateStr);
        nextDay.setDate(nextDay.getDate() + 1);
        setCheckOut(nextDay.toISOString().split('T')[0]);
      }
      setShowCalendar('checkout'); 
    } 
    // Selecting check-out
    else if (showCalendar === 'checkout') {
      if (new Date(dateStr) > new Date(checkIn)) {
        setCheckOut(dateStr);
        setShowCalendar(false);
      } else {
        setCheckIn(dateStr);
        const nextDay = new Date(dateStr);
        nextDay.setDate(nextDay.getDate() + 1);
        setCheckOut(nextDay.toISOString().split('T')[0]);
      }
    }
  };

  const isSelected = (day) => {
    if (!hasDates) return false;
    const dateStr = `2026-08-${String(day).padStart(2, '0')}`;
    return dateStr === checkIn || dateStr === checkOut;
  };

  const isInRange = (day) => {
    if (!hasDates) return false;
    const dateStr = `2026-08-${String(day).padStart(2, '0')}`;
    return new Date(dateStr) > new Date(checkIn) && new Date(dateStr) < new Date(checkOut);
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return 'Add date';
    const parts = dateStr.split('-');
    return `${parts[1]}/${parts[2]}/${parts[0]}`;
  };

  const handleReserve = () => {
    if (!hasDates) {
      setShowCalendar('checkin');
    } else {
      setIsReserved(true);
    }
  };

  return (
    <aside className="sticky top-28 bg-white rounded-2xl border border-[#DDDDDD] p-6 shadow-xl w-full max-w-[370px] ml-auto select-none">
      {/* Promotional Banner */}
      <div className="mb-5 p-3 rounded-xl bg-[#F7F7F7] border border-[#EBEBEB] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-[#222222]">
          <Tag className="w-4 h-4 text-[#FF385C] flex-shrink-0" />
          <span>
            <strong>Get 10% off</strong> your next stay. <span className="text-[#717171] underline cursor-pointer">Terms apply</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => setClaimedPromo(!claimedPromo)}
          className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
            claimedPromo 
              ? 'bg-[#FF385C] text-white' 
              : 'bg-white border border-[#DDDDDD] text-[#222222] hover:bg-gray-100'
          }`}
        >
          {claimedPromo ? "Applied 10%" : "Claim"}
        </button>
      </div>

      {/* Pricing Header */}
      <div className="flex items-baseline justify-between mb-5">
        <div>
          <span className="text-[22px] font-bold text-[#222222]">
            {hasDates ? formatPrice(totalPrice) : formatPrice(pricePerNight)}
          </span>
          <span className="text-sm text-[#717171] font-normal"> {hasDates ? `for ${nights} nights` : 'night'}</span>
        </div>
        <div className="flex items-center gap-1 text-sm font-semibold text-[#222222]">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>{listing.rating}</span>
          <span className="text-[#717171]">·</span>
          <span className="text-[#717171] underline cursor-pointer">{listing.reviewCount} reviews</span>
        </div>
      </div>

      {/* Interactive Date and Guest Box wrapper */}
      <div className="relative mb-4">
        <div className="border border-[#B0B0B0] rounded-xl overflow-hidden bg-white">
          <div className="grid grid-cols-2 divide-x divide-[#B0B0B0] border-b border-[#B0B0B0]">
            <div 
              onClick={() => setShowCalendar(showCalendar === 'checkin' ? false : 'checkin')}
              className={`p-2.5 cursor-pointer transition-colors ${showCalendar === 'checkin' ? 'bg-[#F7F7F7]' : 'hover:bg-gray-50'}`}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">CHECK-IN</div>
              <div className={`text-sm font-medium ${checkIn ? 'text-[#222222]' : 'text-[#717171]'}`}>
                {checkIn ? formatDateDisplay(checkIn) : 'Add date'}
              </div>
            </div>
            <div 
              onClick={() => setShowCalendar(showCalendar === 'checkout' ? false : 'checkout')}
              className={`p-2.5 cursor-pointer transition-colors ${showCalendar === 'checkout' ? 'bg-[#F7F7F7]' : 'hover:bg-gray-50'}`}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">CHECKOUT</div>
              <div className={`text-sm font-medium ${checkOut ? 'text-[#222222]' : 'text-[#717171]'}`}>
                {checkOut ? formatDateDisplay(checkOut) : 'Add date'}
              </div>
            </div>
          </div>
          
          <div 
            onClick={() => setShowGuests(!showGuests)}
            className="p-2.5 flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#222222]">GUESTS</div>
              <div className="text-sm text-[#222222] font-medium">{guestText()}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#717171]" />
          </div>
        </div>

        {/* 1. Date Range Picker Dropdown */}
        {showCalendar && (
          <div 
            ref={calendarRef}
            className="absolute top-[102px] left-0 z-30 w-[320px] bg-white border border-[#DDDDDD] rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 text-[#222222]"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm text-[#222222]">August 2026</h4>
              <div className="flex items-center gap-1.5 text-xs text-[#717171]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Select Dates</span>
              </div>
            </div>
            
            {/* Week Headers */}
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-[#717171] mb-2 uppercase tracking-wide">
              <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
            </div>
            
            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-y-1 text-center text-xs font-semibold">
              {/* Empty offsets */}
              {emptyDays.map((offset) => (
                <div key={`offset-${offset}`} />
              ))}
              {/* Day cells */}
              {daysInAugust.map((day) => {
                const selected = isSelected(day);
                const ranged = isInRange(day);
                const past = day < 24; 
                return (
                  <button
                    key={`day-${day}`}
                    type="button"
                    disabled={past}
                    onClick={() => handleDaySelect(day)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      past ? 'text-gray-300 cursor-not-allowed font-normal' :
                      selected ? 'bg-[#FF385C] text-white font-bold shadow-md hover:bg-[#E00B41]' :
                      ranged ? 'bg-[#FF385C]/10 text-[#FF385C] rounded-none' :
                      'hover:bg-[#F7F7F7] cursor-pointer text-[#222222]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions: Clear Dates & Close */}
            <div className="flex justify-between items-center mt-4 pt-3 border-t border-[#EBEBEB]">
              <button
                type="button"
                onClick={() => {
                  setCheckIn('');
                  setCheckOut('');
                  setShowCalendar('checkin');
                }}
                className="text-xs font-semibold underline text-[#222222] hover:text-black cursor-pointer"
              >
                Clear dates
              </button>
              <button
                type="button"
                onClick={() => setShowCalendar(false)}
                className="bg-[#222222] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-black cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* 2. Guest Count Selector Dropdown */}
        {showGuests && (
          <div 
            ref={guestRef}
            className="absolute top-[102px] right-0 z-30 w-[290px] bg-white border border-[#DDDDDD] rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 text-[#222222]"
          >
            <div className="space-y-4 divide-y divide-[#EBEBEB]">
              {/* Adults Counter */}
              <div className="flex items-center justify-between pt-1">
                <div>
                  <div className="font-bold text-sm text-[#222222]">Adults</div>
                  <div className="text-[11px] text-[#717171]">Age 13 or above</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={adults <= 1}
                    onClick={() => setAdults(adults - 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold">{adults}</span>
                  <button
                    type="button"
                    disabled={(adults + childrenCount) >= 3}
                    onClick={() => setAdults(adults + 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Children Counter */}
              <div className="flex items-center justify-between pt-3">
                <div>
                  <div className="font-bold text-sm text-[#222222]">Children</div>
                  <div className="text-[11px] text-[#717171]">Ages 2 – 12</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={childrenCount <= 0}
                    onClick={() => setChildrenCount(childrenCount - 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold">{childrenCount}</span>
                  <button
                    type="button"
                    disabled={(adults + childrenCount) >= 3}
                    onClick={() => setChildrenCount(childrenCount + 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Infants Counter */}
              <div className="flex items-center justify-between pt-3">
                <div>
                  <div className="font-bold text-sm text-[#222222]">Infants</div>
                  <div className="text-[11px] text-[#717171]">Under 2</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={infants <= 0}
                    onClick={() => setInfants(infants - 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold">{infants}</span>
                  <button
                    type="button"
                    disabled={infants >= 2}
                    onClick={() => setInfants(infants + 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Pets Counter */}
              <div className="flex items-center justify-between pt-3">
                <div>
                  <div className="font-bold text-sm text-[#222222]">Pets</div>
                  <div className="text-[11px] text-[#717171]">Bringing a service animal?</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={pets <= 0}
                    onClick={() => setPets(pets - 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-semibold">{pets}</span>
                  <button
                    type="button"
                    disabled={pets >= 2}
                    onClick={() => setPets(pets + 1)}
                    className="w-8 h-8 rounded-full border border-[#B0B0B0] flex items-center justify-center hover:border-black active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-[#222222] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
            
            <p className="text-[10px] text-[#717171] mt-4 leading-normal">
              This place has a maximum limit of 3 guests, not including infants. Pets are permitted upon host review.
            </p>
          </div>
        )}
      </div>

      {/* Prominent Red Reserve / Availability Button */}
      <button
        type="button"
        onClick={handleReserve}
        className="w-full py-3.5 rounded-lg bg-gradient-to-r from-[#FF385C] via-[#E61E4D] to-[#D70466] hover:opacity-95 text-white font-semibold text-base shadow-md transition-all active:scale-[0.98] focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
      >
        {isReserved ? "Reservation Dates Locked ✓" : hasDates ? "Reserve" : "Check availability"}
      </button>

      <p className="text-center text-xs text-[#717171] mt-3 font-normal">
        You won't be charged yet
      </p>

      {/* Dynamic Price Calculation Breakdown */}
      {hasDates ? (
        <div className="mt-6 space-y-3 text-base text-[#222222] animate-in fade-in duration-200">
          <div className="flex justify-between">
            <span className="underline hover:text-black cursor-pointer">{formatPrice(pricePerNight)} x {nights} nights</span>
            <span>{formatPrice(basePrice)}</span>
          </div>
          {claimedPromo && (
            <div className="flex justify-between text-[#FF385C] font-semibold">
              <span className="underline cursor-pointer">10% Promo Discount</span>
              <span>-{formatPrice(promoDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="underline hover:text-black cursor-pointer">Cleaning fee</span>
            <span>{formatPrice(cleaningFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="underline hover:text-black cursor-pointer">Airbnb service fee</span>
            <span>{formatPrice(serviceFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="underline hover:text-black cursor-pointer">Occupancy taxes and fees</span>
            <span>{formatPrice(taxes)}</span>
          </div>

          <div className="pt-4 border-t border-[#DDDDDD] flex justify-between font-bold text-lg text-[#222222]">
            <span>Total before taxes</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>
      ) : (
        <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-dashed border-[#DDDDDD] text-center text-xs text-[#717171] leading-relaxed">
          Select check-in and checkout dates to see exact pricing details, promo discounts, and service fees.
        </div>
      )}

      {/* Report this listing */}
      <div className="mt-6 text-center">
        <button 
          type="button"
          className="text-xs text-[#717171] hover:text-[#222222] font-semibold underline flex items-center justify-center gap-1.5 mx-auto transition-colors cursor-pointer"
        >
          <Flag className="w-3 h-3" />
          <span>Report this listing</span>
        </button>
      </div>
    </aside>
  );
}
