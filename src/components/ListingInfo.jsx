import React from 'react';
import ListingOverview from './ListingOverview';
import SleepingArrangements from './SleepingArrangements';
import ListingDescription from './ListingDescription';
import AmenitiesSection from './AmenitiesSection';
import HostAndRules from './HostAndRules';

export default function ListingInfo({ listing }) {
  return (
    <div className="space-y-2 text-[#222222]">
      {/* 1. Host Profile specs, favorite badge, and key highlights */}
      <ListingOverview listing={listing} />

      {/* 2. Where You'll Sleep configurations */}
      <SleepingArrangements arrangements={listing.sleepingArrangements} />

      {/* 3. Description Section ("About this space") */}
      <ListingDescription description={listing.description} />

      {/* 4. Amenities Grid ("What this place offers") */}
      <AmenitiesSection amenities={listing.amenities} />

      {/* 5. Host Card & Rules (moved inside ListingInfo left column) */}
      <HostAndRules listing={listing} />
    </div>
  );
}
