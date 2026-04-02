'use client';

import { motion } from 'framer-motion';

/** Transient "Finding your match..." loading state between Route Options and IP Preview. */
export default function SearchingScreen() {
  return (
    <div className="absolute inset-0 bg-white pt-14 flex flex-col items-center justify-center gap-6">
      {/* Radar pulse */}
      <div className="relative w-28 h-28" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2 border-[#0D9E6F]"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.65, ease: 'easeOut' }}
          />
        ))}
        <div className="absolute inset-0 rounded-full bg-[#E8F7F1] flex items-center justify-center">
          <div className="flex items-center gap-0.5">
            {/* Walking person */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <circle cx="7" cy="5" r="2" stroke="#0D9E6F" />
              <path d="M7 8v7M5 11l2-2 2 2M5 18l2-2 2 2" stroke="#0D9E6F" strokeLinecap="round" />
            </svg>
            {/* Arrow */}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0D9E6F" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {/* Car */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0D9E6F" strokeWidth="2">
              <rect x="1" y="6" width="22" height="11" rx="2" />
              <path d="M1 17l2-4h18l2 4" />
              <circle cx="5.5" cy="17" r="1.5" fill="#0D9E6F" />
              <circle cx="18.5" cy="17" r="1.5" fill="#0D9E6F" />
            </svg>
          </div>
        </div>
      </div>

      {/* Status text */}
      <div className="text-center">
        <h2 className="text-[20px] font-bold text-[#1A1D21] mb-1">Finding your match</h2>
        <p className="text-[14px] text-[#6B7280]">Matching drivers on your route…</p>
      </div>

      {/* Animated loading dots */}
      <div className="flex gap-2" role="status" aria-label="Searching for a driver">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-[#0D9E6F]"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Route label */}
      <div className="flex items-center gap-2 bg-[#F7F8FA] rounded-full px-4 py-2">
        <div className="w-2 h-2 rounded-full bg-[#1A73E8]" aria-hidden="true" />
        <span className="text-[12px] text-[#6B7280]">Thu Duc</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[12px] text-[#6B7280]">Bitexco Tower</span>
        <div className="w-2 h-2 rounded-full bg-[#0D9E6F]" aria-hidden="true" />
      </div>
    </div>
  );
}
