'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { TRIP_DATA } from '@/lib/constants';
import DriverCard from '@/components/DriverCard';
import FlashButton from '@/components/FlashButton';

interface ArrivedSheetProps {
  onReset: () => void;
}

export default function ArrivedSheet({ onReset }: ArrivedSheetProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-4 pt-1"
    >
      {/* Status row */}
      <motion.div variants={fadeInUp} className="flex items-center gap-3">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [1, 0.6, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-3 h-3 rounded-full bg-[#0D9E6F] flex-shrink-0"
          aria-hidden="true"
        />
        <div className="flex-1">
          <h2 className="text-[18px] font-bold text-[#1A1D21]">Your driver is arriving</h2>
          <p className="text-[12px] text-[#6B7280]">Stand near the curb · {TRIP_DATA.ip}</p>
        </div>
        <button
          className="px-3 py-1.5 border border-[#EF4444] rounded-full"
          aria-label="Emergency SOS"
        >
          <span className="text-[11px] font-semibold text-[#EF4444]" aria-hidden="true">SOS</span>
        </button>
      </motion.div>

      {/* Driver card */}
      <motion.div variants={fadeInUp}>
        <DriverCard />
      </motion.div>

      {/* Signal button */}
      <motion.div variants={fadeInUp} className="flex flex-col items-center py-2 gap-2">
        <FlashButton />
        <p className="text-[11px] text-[#9CA3AF] text-center">Stand near the curb for better visibility</p>
      </motion.div>

    </motion.div>
  );
}
