'use client';

import { motion } from 'framer-motion';

interface DualProgressProps {
  userDistance: number;    // meters remaining
  driverDistance: number;  // meters remaining
  userProgress: number;    // 0–1
  driverProgress: number;  // 0–1
  countdown: string;
}

export default function DualProgress({
  userDistance,
  driverDistance,
  userProgress,
  driverProgress,
  countdown,
}: DualProgressProps) {
  const driverDistanceLabel =
    driverDistance > 1000
      ? `${(driverDistance / 1000).toFixed(1)}km`
      : `${driverDistance}m`;

  return (
    <div className="space-y-3">
      {/* Meeting countdown */}
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-[#6B7280]">Meeting in</span>
        <div className="flex items-center gap-1.5" aria-live="polite" aria-atomic="true">
          <div className="w-2 h-2 rounded-full bg-[#0D9E6F] animate-pulse" aria-hidden="true" />
          <span className="text-[20px] font-bold text-[#0D9E6F]">{countdown}</span>
        </div>
      </div>

      {/* Dual progress bars */}
      <div className="grid grid-cols-2 gap-3">
        {/* Walker (you) */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="2.5" aria-hidden="true">
              <circle cx="12" cy="5" r="3" />
              <path d="M12 8v8M9 11l3-3 3 3M9 19l3-3 3 3" />
            </svg>
            <span className="text-[11px] font-semibold text-[#1A73E8]">You</span>
            <span className="text-[11px] text-[#9CA3AF] ml-auto">{userDistance}m</span>
          </div>
          <div
            className="h-2 rounded-full bg-[#E3F0FF] overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(userProgress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`You: ${userDistance}m remaining`}
          >
            <motion.div
              className="h-full rounded-full bg-[#1A73E8]"
              initial={{ width: 0 }}
              animate={{ width: `${userProgress * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Driver */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FF6B35" strokeWidth="2" aria-hidden="true">
              <rect x="1" y="3" width="22" height="13" rx="3" />
              <path d="M1 20l2-4h18l2 4" />
            </svg>
            <span className="text-[11px] font-semibold text-[#FF6B35]">Driver</span>
            <span className="text-[11px] text-[#9CA3AF] ml-auto">{driverDistanceLabel}</span>
          </div>
          <div
            className="h-2 rounded-full bg-[#FFF0EB] overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(driverProgress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Driver: ${driverDistanceLabel} remaining`}
          >
            <motion.div
              className="h-full rounded-full bg-[#FF6B35]"
              initial={{ width: 0 }}
              animate={{ width: `${driverProgress * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
