import React from 'react';
import { BedDouble, Sofa } from 'lucide-react';

export default function SleepingArrangements({ arrangements }) {
  return (
    <div className="py-8 border-b border-[#DDDDDD] text-[#222222]">
      <h2 className="text-[22px] font-semibold text-[#222222] mb-5">
        Where you'll sleep
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {arrangements?.map((room) => {
          const isSofa = room.icon === 'Sofa';
          return (
            <div
              key={room.id}
              className="p-5 rounded-2xl border border-[#DDDDDD] flex flex-col justify-between hover:border-[#222222] transition-colors"
            >
              <div>
                <div className="mb-4 text-[#222222]">
                  {isSofa ? <Sofa className="w-6 h-6" /> : <BedDouble className="w-6 h-6" />}
                </div>
                <h3 className="font-semibold text-base text-[#222222]">{room.room}</h3>
                <p className="text-sm text-[#717171] mt-1">{room.bedType}</p>
              </div>
              <p className="text-xs text-[#717171] mt-3">{room.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
