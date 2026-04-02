'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import SavingsBadge from '@/components/ui/SavingsBadge';
import PrimaryButton from '@/components/ui/PrimaryButton';
import { TRIP_DATA, DRIVER_INFO } from '@/lib/constants';

interface TripCompleteScreenProps {
  onDone: () => void;
}

export default function TripCompleteScreen({ onDone }: TripCompleteScreenProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="absolute inset-0 flex flex-col bg-white pt-14 overflow-y-auto"
    >
      <div className="flex-1 px-5 py-4 space-y-4">
        {/* Success checkmark */}
        <div className="flex flex-col items-center gap-2 py-2">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 300 }}
            className="w-20 h-20 rounded-full bg-[#E8F7F1] flex items-center justify-center"
            aria-hidden="true"
          >
            <motion.svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0D9E6F"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.polyline
                points="20 6 9 17 4 12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
            </motion.svg>
          </motion.div>
          <h1 className="text-[24px] font-bold text-[#1A1D21]">You've arrived safely!</h1>
          <p className="text-[14px] text-[#6B7280]">Great commute today, Minh</p>
        </div>

        {/* Trip summary */}
        <div className="bg-[#F7F8FA] rounded-[16px] p-3 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#1A73E8] flex-shrink-0" aria-hidden="true" />
            <span className="text-[13px] text-[#6B7280] flex-1 truncate">{TRIP_DATA.ip}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <span className="text-[13px] text-[#6B7280] flex-1 truncate text-right">{TRIP_DATA.to}</span>
            <div className="w-2 h-2 rounded-full bg-[#0D9E6F] flex-shrink-0" aria-hidden="true" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[TRIP_DATA.totalTime, TRIP_DATA.distance, 'Aura Commute'].map(p => (
              <span key={p} className="text-[11px] font-medium bg-white border border-[#E5E7EB] text-[#6B7280] px-2.5 py-1 rounded-full">
                {p}
              </span>
            ))}
          </div>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-[24px] font-bold text-[#0D9E6F]">{TRIP_DATA.price}</span>
            <span className="text-[14px] text-[#9CA3AF] line-through">{TRIP_DATA.originalPrice}</span>
            <SavingsBadge label={`−${TRIP_DATA.savings}`} className="ml-auto text-[11px] px-2 py-0.5" />
          </div>
          <div className="flex items-center gap-2 text-[#0D9E6F]">
            <span aria-hidden="true">🌿</span>
            <span className="text-[12px] font-medium">{TRIP_DATA.co2Saved} CO₂ saved today</span>
          </div>
        </div>

        {/* Star rating */}
        <div className="space-y-2">
          <p className="text-[15px] font-medium text-[#1A1D21]">
            How was your ride with {DRIVER_INFO.name.split(' ')[0]}?
          </p>
          <div
            role="radiogroup"
            aria-label={`Rate your ride with ${DRIVER_INFO.name}`}
            className="flex items-center gap-3"
          >
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                role="radio"
                aria-checked={rating === star}
                aria-label={`${star} star${star !== 1 ? 's' : ''}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(0)}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill={(hovered || rating) >= star ? '#F59E0B' : 'none'}
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Streak */}
        <div className="bg-[#E8F7F1] rounded-[16px] p-3">
          <div className="flex items-center gap-2 mb-2">
            <span aria-hidden="true">🔥</span>
            <span className="text-[15px] font-bold text-[#1A1D21]">3-day commute streak!</span>
          </div>
          <div
            className="h-2 rounded-full bg-[#C8EAD8] overflow-hidden mb-2"
            role="progressbar"
            aria-valuenow={60}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Streak progress: 3 of 5 rides"
          >
            <div className="h-full rounded-full bg-[#0D9E6F]" style={{ width: '60%' }} />
          </div>
          <p className="text-[12px] text-[#0D9E6F] font-medium">2 more for a free ride 🎁</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onDone}
            className="flex-1 py-3.5 rounded-full border-2 border-[#E5E7EB] text-[#1A1D21] font-semibold text-[15px]"
          >
            Done
          </button>
          <PrimaryButton className="flex-1 py-3.5 text-[15px]" style={{ boxShadow: '0 4px 12px rgba(242,42,112,0.3)' }}>
            Tip {DRIVER_INFO.name.split(' ')[0]} 💝
          </PrimaryButton>
        </div>

        {/* Replay Flow */}
        <motion.button
          variants={fadeInUp}
          onClick={onDone}
          whileTap={{ scale: 0.97 }}
          aria-label="Replay prototype flow from the beginning"
          className="w-full h-12 rounded-full border border-[#E5E7EB] text-[#6B7280] font-medium text-[14px] mt-2"
        >
          ↺ Replay flow
        </motion.button>
      </div>
    </motion.div>
  );
}
