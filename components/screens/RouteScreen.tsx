'use client';

import { useState } from 'react';
import BackButton from '@/components/ui/BackButton';
import PrimaryButton from '@/components/ui/PrimaryButton';
import SavingsBadge from '@/components/ui/SavingsBadge';
import { TRIP_DATA } from '@/lib/constants';

type RideOption = 'pro' | 'commute';

interface RouteScreenProps {
  onBack: () => void;
}

export default function RouteScreen({ onBack }: RouteScreenProps) {
  const [selected, setSelected] = useState<RideOption>('commute');

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      {/* Header */}
      <div className="pt-14 px-5 pb-3 flex items-center gap-3 border-b border-[#F7F8FA]">
        <BackButton onClick={onBack} />
        <h1 className="text-[17px] font-semibold text-[#1A1D21] flex-1 text-center">Choose your ride</h1>
        <div className="w-9" aria-hidden="true" />
      </div>

      {/* Map preview */}
      <div className="h-[200px] relative overflow-hidden" style={{ background: '#eae6df' }} aria-hidden="true">
        <svg viewBox="0 0 390 200" className="w-full h-full">
          <rect width="390" height="200" fill="#eae6df" />
          <path d="M0,80 Q195,70 390,85" stroke="white" strokeWidth="10" fill="none" />
          <path d="M0,140 Q195,130 390,145" stroke="white" strokeWidth="8" fill="none" />
          <path d="M100,0 Q98,100 102,200" stroke="white" strokeWidth="8" fill="none" />
          <path d="M260,0 Q258,100 262,200" stroke="white" strokeWidth="10" fill="none" />
          <path d="M100,30 Q130,60 160,95 Q195,125 240,160" stroke="#0D9E6F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="100" cy="30" r="10" fill="#1A73E8" />
          <text x="100" y="34" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">A</text>
          <circle cx="240" cy="160" r="10" fill="#0D9E6F" />
          <text x="240" y="164" textAnchor="middle" fontSize="8" fill="white" fontWeight="700">B</text>
          <circle cx="170" cy="100" r="6" fill="#0D9E6F" opacity="0.7" />
          <circle cx="170" cy="100" r="11" fill="#0D9E6F" opacity="0.15" />
          <rect x="60" y="10" width="34" height="15" rx="7" fill="#1A73E8" opacity="0.9" />
          <text x="77" y="21" textAnchor="middle" fontSize="8" fill="white" fontWeight="600">You</text>
          <rect x="195" y="150" width="78" height="15" rx="7" fill="#0D9E6F" opacity="0.9" />
          <text x="234" y="161" textAnchor="middle" fontSize="8" fill="white" fontWeight="600">Bitexco Tower</text>
        </svg>
      </div>

      {/* Options */}
      <div className="flex-1 px-4 pt-4 space-y-3 overflow-y-auto">
        {/* Aura Pro */}
        <button
          onClick={() => setSelected('pro')}
          aria-pressed={selected === 'pro'}
          className={`w-full rounded-[12px] p-4 flex items-center gap-3 border-2 text-left transition-all ${
            selected === 'pro' ? 'border-[#0D9E6F] bg-[#E8F7F1]' : 'border-[#E5E7EB] bg-white'
          }`}
        >
          <div className="w-10 h-10 rounded-[8px] bg-[#F7F8FA] flex items-center justify-center" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8">
              <rect x="1" y="3" width="22" height="13" rx="3" />
              <path d="M1 20l2-4h18l2 4" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-[15px] font-semibold text-[#1A1D21]">Aura Pro</div>
            <div className="text-[12px] text-[#6B7280]">6 min pickup · door to door</div>
          </div>
          <div className="text-[16px] font-bold text-[#1A1D21]">45,000đ</div>
        </button>

        {/* Aura Commute */}
        <button
          onClick={() => setSelected('commute')}
          aria-pressed={selected === 'commute'}
          className={`w-full rounded-[12px] p-4 flex items-center gap-3 border-2 text-left transition-all ${
            selected === 'commute' ? 'border-[#0D9E6F] bg-[#E8F7F1]' : 'border-[#E5E7EB] bg-white'
          }`}
        >
          <div className="w-10 h-10 rounded-[8px] bg-[#E8F7F1] flex items-center justify-center" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <circle cx="7" cy="6" r="2.5" stroke="#0D9E6F" />
              <path d="M7 9v6" stroke="#0D9E6F" strokeLinecap="round" />
              <path d="M5 12l2-2 2 2" stroke="#0D9E6F" strokeLinecap="round" />
              <rect x="13" y="4" width="9" height="11" rx="2.5" stroke="#0D9E6F" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-[15px] font-semibold text-[#1A1D21]">Aura Commute</div>
            <div className="text-[12px] text-[#6B7280]">{TRIP_DATA.walkTime} walk · intercept pickup</div>
            <div className="text-[11px] text-[#0D9E6F] mt-0.5">→ {TRIP_DATA.ip} pickup</div>
          </div>
          <div className="text-right">
            <SavingsBadge label={`Save ${TRIP_DATA.savings}`} className="text-[11px] px-2 py-0.5 mb-1 inline-block" />
            <div className="text-[16px] font-bold text-[#0D9E6F]">{TRIP_DATA.price}</div>
          </div>
        </button>

        {/* Payment */}
        <div className="border-t border-[#E5E7EB] py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-5 bg-[#1A73E8] rounded flex items-center justify-center" aria-hidden="true">
              <span className="text-white text-[8px] font-bold">VISA</span>
            </div>
            <span className="text-[13px] text-[#1A1D21]">···· 4242</span>
          </div>
          <button className="text-[13px] text-[#1A73E8] font-medium">Change</button>
        </div>

        <PrimaryButton className="w-full h-14 text-[16px]">
          {selected === 'commute'
            ? `Choose Commute — ${TRIP_DATA.price}`
            : 'Choose Pro — 45,000đ'}
        </PrimaryButton>
      </div>
    </div>
  );
}
