'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { TRIP_DATA, DRIVER_INFO } from '@/lib/constants';
import PrimaryButton from '@/components/ui/PrimaryButton';

interface MatchFoundSheetProps {
  onContinue: () => void;
}

export default function MatchFoundSheet({ onContinue }: MatchFoundSheetProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-4 pt-1"
    >
      {/* Header */}
      <motion.div variants={fadeInUp} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-2 h-2 rounded-full bg-[#0D9E6F] animate-pulse" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-[#0D9E6F] uppercase tracking-wider">Match Found</span>
          </div>
          <h2 className="text-[20px] font-bold text-[#1A1D21]">Walk to {TRIP_DATA.ip}</h2>
          <p className="text-[13px] text-[#6B7280] mt-0.5">{TRIP_DATA.walkTime} walk · intercept point ready</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-[#E8F7F1] flex items-center justify-center text-2xl" aria-hidden="true">
          ☕
        </div>
      </motion.div>

      {/* Savings bar */}
      <motion.div variants={fadeInUp} className="flex items-center gap-3">
        <div className="bg-[#F22A70] rounded-full px-3 py-1.5 flex items-center gap-1.5 flex-shrink-0">
          <span className="text-white text-[12px] font-bold">Save {TRIP_DATA.savings}</span>
        </div>
        <div className="flex-1 h-2 rounded-full bg-[#F7F8FA] overflow-hidden" role="presentation">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#0D9E6F] to-[#10B981]"
            initial={{ width: 0 }}
            animate={{ width: '60%' }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <div className="text-right">
          <div className="text-[11px] text-[#9CA3AF] line-through">{TRIP_DATA.originalPrice}</div>
          <div className="text-[15px] font-bold text-[#0D9E6F]">{TRIP_DATA.price}</div>
        </div>
      </motion.div>

      {/* Mini driver card */}
      <motion.div
        variants={fadeInUp}
        className="flex items-center gap-3 bg-[#F7F8FA] rounded-[12px] px-3 py-3"
      >
        <div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D9E6F] to-[#087A54] flex items-center justify-center text-white text-sm font-bold"
          aria-hidden="true"
        >
          {DRIVER_INFO.initials}
        </div>
        <div className="flex-1">
          <div className="text-[14px] font-semibold text-[#1A1D21]">{DRIVER_INFO.name}</div>
          <div className="flex items-center gap-1 mt-0.5">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B" stroke="none" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-[12px] text-[#6B7280]">{DRIVER_INFO.rating} · {DRIVER_INFO.car}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] text-[#9CA3AF]">arrives in</div>
          <div className="text-[16px] font-bold text-[#F22A70]">{DRIVER_INFO.eta}</div>
        </div>
      </motion.div>

      {/* CTA */}
      <PrimaryButton
        variants={fadeInUp}
        onClick={onContinue}
        className="w-full h-14 text-[16px] flex items-center justify-center gap-2"
      >
        🚶 Confirm &amp; start walking
      </PrimaryButton>

      <motion.p variants={fadeInUp} className="text-center text-[12px] text-[#9CA3AF]">
        Auto-confirming ·{' '}
        <button className="text-[#1A73E8] underline-offset-2 hover:underline">
          Change pickup point
        </button>
      </motion.p>
    </motion.div>
  );
}
