'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { DRIVER_INFO } from '@/lib/constants';

interface DriverCardProps {
  compact?: boolean;
}

export default function DriverCard({ compact = false }: DriverCardProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full bg-[#0D9E6F] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
          aria-hidden="true"
        >
          {DRIVER_INFO.initials}
        </div>
        <span className="text-[13px] font-medium text-[#1A1D21]">
          {DRIVER_INFO.name.split(' ')[0]} {DRIVER_INFO.name.split(' ')[1]?.[0]}.
        </span>
        <div className="w-px h-4 bg-[#E5E7EB] mx-1" aria-hidden="true" />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" aria-hidden="true">
          <rect x="1" y="3" width="22" height="13" rx="3" />
          <path d="M1 20l2-4h18l2 4" />
        </svg>
        <span className="text-[13px] text-[#6B7280]">{DRIVER_INFO.plate}</span>
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-3"
    >
      {/* Driver info row */}
      <motion.div variants={fadeInUp} className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative">
          <div
            className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0D9E6F] to-[#087A54] flex items-center justify-center text-white text-lg font-bold"
            aria-hidden="true"
          >
            {DRIVER_INFO.initials}
          </div>
          {/* Verified badge */}
          <div
            className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#10B981] border-2 border-white flex items-center justify-center"
            aria-label="Verified driver"
          >
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        {/* Name + rating */}
        <div className="flex-1">
          <span className="text-[16px] font-semibold text-[#1A1D21]">{DRIVER_INFO.name}</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#F59E0B" stroke="none" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-[14px] font-semibold text-[#1A1D21]">{DRIVER_INFO.rating}</span>
            <span className="text-[13px] text-[#9CA3AF]">· {DRIVER_INFO.trips.toLocaleString()} trips</span>
          </div>
        </div>

        {/* ETA */}
        <div className="text-right">
          <div className="text-[11px] text-[#9CA3AF] font-medium">ETA</div>
          <div className="text-[18px] font-bold text-[#0D9E6F]">{DRIVER_INFO.eta}</div>
        </div>
      </motion.div>

      {/* Car details */}
      <motion.div
        variants={fadeInUp}
        className="flex items-center gap-3 bg-[#F7F8FA] rounded-[12px] px-4 py-3"
      >
        <div className="w-10 h-10 rounded-[8px] bg-white shadow-sm flex items-center justify-center" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8">
            <rect x="1" y="3" width="22" height="13" rx="3" />
            <path d="M1 20l2-4h18l2 4" />
            <circle cx="5.5" cy="16.5" r="1.5" fill="#6B7280" />
            <circle cx="18.5" cy="16.5" r="1.5" fill="#6B7280" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="text-[14px] font-semibold text-[#1A1D21]">{DRIVER_INFO.car}</div>
          <div className="text-[12px] text-[#6B7280] mt-0.5">
            <span className="font-mono bg-[#E5E7EB] px-1.5 py-0.5 rounded text-[11px]">
              {DRIVER_INFO.plate}
            </span>
          </div>
        </div>
        <div className="text-[11px] font-medium text-[#10B981] bg-[#E8F7F1] px-2 py-1 rounded-full">EV</div>
      </motion.div>
    </motion.div>
  );
}
