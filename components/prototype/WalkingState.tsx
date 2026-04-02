'use client';

import { motion } from 'framer-motion';
import DualProgress from '@/components/DualProgress';
import { TRIP_DATA, WALKING_STEPS, COUNTDOWN_STEPS } from '@/lib/constants';

interface WalkingStateProps {
  walkStep: number;
  userProgress: number;
  driverProgress: number;
}

export default function WalkingState({ walkStep, userProgress, driverProgress }: WalkingStateProps) {
  const stepIndex = Math.min(walkStep, WALKING_STEPS.length - 1);
  const remaining = WALKING_STEPS[stepIndex];
  const countdown = COUNTDOWN_STEPS[stepIndex];
  // Driver starts ~1.2km away and closes in as driverProgress → 1
  const driverDistance = Math.max(50, 1200 - Math.floor(driverProgress * 1150));

  return (
    <>
      {/* Floating top card */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="absolute top-16 left-4 right-4 z-20 bg-white/85 backdrop-blur-xl rounded-2xl shadow-lg p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[11px] font-medium text-[#6B7280]">Walking to</div>
            <div className="text-[16px] font-bold text-[#1A1D21]">{TRIP_DATA.ip} ☕</div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0D9E6F] rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-md"
            aria-label="Live tracking active"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
            <span className="text-white text-[11px] font-semibold" aria-hidden="true">LIVE</span>
          </motion.div>
        </div>
        <DualProgress
          userDistance={remaining}
          driverDistance={driverDistance}
          userProgress={userProgress}
          driverProgress={driverProgress}
          countdown={countdown}
        />
      </motion.div>

      {/* Bottom distance pill */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', damping: 25 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="bg-[#1A1D21]/90 backdrop-blur-sm rounded-full px-5 py-3 flex items-center gap-2.5 shadow-lg">
          <motion.span
            animate={{ x: [0, 2, 0], y: [0, -1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            aria-hidden="true"
          >
            🚶
          </motion.span>
          <span className="text-white text-[13px] font-semibold">{remaining}m remaining</span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#0D9E6F] animate-pulse" aria-hidden="true" />
        </div>
      </motion.div>
    </>
  );
}
