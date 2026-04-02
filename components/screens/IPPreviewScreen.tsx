'use client';

import BackButton from '@/components/ui/BackButton';
import PrimaryButton from '@/components/ui/PrimaryButton';
import SavingsBadge from '@/components/ui/SavingsBadge';
import { TRIP_DATA } from '@/lib/constants';

interface IPPreviewScreenProps {
  onBack: () => void;
  onConfirm: () => void;
}

export default function IPPreviewScreen({ onBack, onConfirm }: IPPreviewScreenProps) {
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      {/* Floating header over map */}
      <div className="absolute top-0 left-0 right-0 pt-14 px-5 pb-3 flex items-center gap-3 z-20">
        <BackButton onClick={onBack} frosted />
        <div className="flex-1 text-center">
          <span className="text-[15px] font-semibold text-[#1A1D21] bg-white/80 backdrop-blur px-3 py-1 rounded-full">
            Intercept Point
          </span>
        </div>
        <div className="w-9" aria-hidden="true" />
      </div>

      {/* Map */}
      <div
        className="h-[52%] relative overflow-hidden"
        style={{ background: '#eae6df' }}
        aria-label={`Map showing ${TRIP_DATA.ip} intercept point`}
        role="img"
      >
        <svg viewBox="0 0 390 440" className="w-full h-full">
          <rect width="390" height="440" fill="#eae6df" />
          {/* Streets */}
          <path d="M0,100 Q195,88 390,105" stroke="white" strokeWidth="12" fill="none" />
          <path d="M0,180 Q195,168 390,185" stroke="white" strokeWidth="10" fill="none" />
          <path d="M0,260 Q195,248 390,265" stroke="white" strokeWidth="12" fill="none" />
          <path d="M0,340 Q195,328 390,345" stroke="white" strokeWidth="8" fill="none" />
          <path d="M90,0 Q88,200 92,440" stroke="white" strokeWidth="10" fill="none" />
          <path d="M195,0 Q193,200 197,440" stroke="white" strokeWidth="14" fill="none" />
          <path d="M300,0 Q298,200 302,440" stroke="white" strokeWidth="8" fill="none" />
          {/* City blocks */}
          <rect x="100" y="110" width="80" height="60" rx="3" fill="#ddd7ce" opacity="0.7" />
          <rect x="205" y="110" width="85" height="60" rx="3" fill="#ddd7ce" opacity="0.6" />
          <rect x="100" y="195" width="80" height="55" rx="3" fill="#e2dbd2" opacity="0.6" />
          <rect x="205" y="195" width="85" height="55" rx="3" fill="#e2dbd2" opacity="0.7" />
          <rect x="100" y="275" width="80" height="55" rx="3" fill="#ddd7ce" opacity="0.6" />
          <rect x="205" y="275" width="85" height="55" rx="3" fill="#e2dbd2" opacity="0.65" />
          {/* Route */}
          <path d="M195,50 Q195,160 195,220" stroke="#0D9E6F" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Pulse rings */}
          <circle cx="195" cy="220" r="32" fill="#0D9E6F" opacity="0.06">
            <animate attributeName="r" values="18;34;18" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.1;0;0.1" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="195" cy="220" r="22" fill="#0D9E6F" opacity="0.1">
            <animate attributeName="r" values="12;22;12" dur="2s" repeatCount="indefinite" begin="0.3s" />
          </circle>
          <circle cx="195" cy="220" r="12" fill="#0D9E6F" opacity="0.9" />
          <circle cx="195" cy="220" r="6" fill="white" />
          {/* Other markers */}
          <circle cx="155" cy="195" r="5" fill="#6B7280" opacity="0.5" />
          <circle cx="240" cy="240" r="5" fill="#6B7280" opacity="0.5" />
          {/* Label */}
          <rect x="140" y="198" width="110" height="18" rx="9" fill="white" opacity="0.95" />
          <text x="195" y="211" textAnchor="middle" fontSize="9" fill="#1A1D21" fontWeight="600">Highland Coffee ☕</text>
        </svg>

        {/* Street view thumbnail */}
        <div
          className="absolute bottom-4 left-4 w-28 h-20 rounded-[10px] overflow-hidden shadow-md border-2 border-white"
          aria-label="Street view of Highland Coffee storefront"
        >
          <div className="w-full h-full bg-gradient-to-br from-[#8B7355] to-[#6B5B45] flex flex-col items-center justify-center gap-1">
            <span className="text-2xl" aria-hidden="true">☕</span>
            <span className="text-white text-[9px] font-semibold text-center px-1">Highland Coffee storefront</span>
          </div>
          <div className="absolute top-1.5 left-1.5 bg-black/50 rounded px-1" aria-hidden="true">
            <span className="text-white text-[8px] font-medium">Street View</span>
          </div>
        </div>
      </div>

      {/* Info sheet */}
      <div className="flex-1 bg-white/90 backdrop-blur-xl rounded-t-[24px] -mt-5 shadow-[0_-4px_24px_rgba(0,0,0,0.1)] px-5 pt-5 pb-6 flex flex-col gap-4 overflow-y-auto">
        <div className="w-10 h-1 rounded-full bg-[#E5E7EB] mx-auto -mt-1" aria-hidden="true" />

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-[#1A1D21]">{TRIP_DATA.ip}</h3>
            <p className="text-[13px] text-[#6B7280]">Nguyen Hue, District 1</p>
          </div>
          <div className="w-12 h-12 rounded-[12px] bg-[#FFF5E6] flex items-center justify-center text-2xl" aria-hidden="true">
            ☕
          </div>
        </div>

        {/* Walk + distance badges */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#E3F0FF] rounded-full px-3 py-2">
            <span aria-hidden="true">🚶</span>
            <span className="text-[13px] font-semibold text-[#1A73E8]">{TRIP_DATA.walkTime} walk</span>
          </div>
          <div className="flex items-center gap-2 bg-[#E8F7F1] rounded-full px-3 py-2">
            <span aria-hidden="true">📍</span>
            <span className="text-[13px] font-semibold text-[#0D9E6F]">{TRIP_DATA.walkDistance} away</span>
          </div>
        </div>

        {/* Savings card */}
        <div className="bg-[#FFF5F9] rounded-[12px] p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-semibold text-[#1A1D21]">Your savings</span>
            <SavingsBadge label={`Save ${TRIP_DATA.savings}`} className="text-[11px] px-2.5 py-1" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[13px] text-[#9CA3AF] line-through">{TRIP_DATA.originalPrice}</span>
            <span className="text-[16px] font-bold text-[#0D9E6F]">{TRIP_DATA.price}</span>
            <span className="text-[12px] text-[#6B7280] ml-auto">
              Save {/* 45k - 27k */}18,000đ
            </span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-[#E5E7EB] overflow-hidden" role="presentation">
            <div className="h-full rounded-full bg-gradient-to-r from-[#0D9E6F] to-[#10B981]" style={{ width: '60%' }} />
          </div>
        </div>

        <button className="text-[13px] text-[#1A73E8] text-center font-medium">
          Change pickup point
        </button>

        <PrimaryButton onClick={onConfirm} className="w-full h-14 text-[16px]">
          Confirm &amp; start walking
        </PrimaryButton>
      </div>
    </div>
  );
}
