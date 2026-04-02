'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';

interface FlashButtonProps {
  onFlash?: () => void;
}

const COOLDOWN_MS = 1800;

export default function FlashButton({ onFlash }: FlashButtonProps) {
  const [isFlashing, setIsFlashing] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  const handleTap = useCallback(() => {
    if (isFlashing) return;
    setIsFlashing(true);
    setTapCount(c => c + 1);
    onFlash?.();
    setTimeout(() => setIsFlashing(false), COOLDOWN_MS);
  }, [isFlashing, onFlash]);

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        onClick={handleTap}
        aria-label={isFlashing ? 'Signalling driver…' : 'Signal driver with flash'}
        aria-pressed={isFlashing}
        className="relative w-16 h-16 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F22A70] focus-visible:ring-offset-2"
        whileTap={{ scale: 0.92 }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(242,42,112,0.3) 0%, rgba(242,42,112,0) 70%)' }}
          animate={
            isFlashing
              ? { scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }
              : { scale: [1, 1.25, 1], opacity: [0.4, 0.15, 0.4] }
          }
          transition={
            isFlashing
              ? { duration: 0.4, repeat: 3, ease: 'easeOut' }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
          aria-hidden="true"
        />

        {/* Button face */}
        <motion.div
          className="relative w-full h-full rounded-full flex items-center justify-center"
          style={{
            background: isFlashing
              ? 'linear-gradient(135deg, #fff 0%, #ffe0ec 100%)'
              : 'linear-gradient(135deg, #F22A70 0%, #c4164f 100%)',
            boxShadow: isFlashing
              ? '0 0 30px 10px rgba(242,42,112,0.5), 0 4px 16px rgba(242,42,112,0.3)'
              : '0 4px 16px rgba(242,42,112,0.35)',
          }}
          animate={
            isFlashing
              ? {
                  boxShadow: [
                    '0 0 30px 10px rgba(242,42,112,0.6)',
                    '0 0 60px 20px rgba(255,255,255,0.8)',
                    '0 0 30px 10px rgba(242,42,112,0.6)',
                  ],
                }
              : {}
          }
          transition={{ duration: 0.4, repeat: isFlashing ? 3 : 0 }}
          aria-hidden="true"
        >
          {/* Flash / lightning icon */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isFlashing ? '#F22A70' : 'white'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </motion.div>
      </motion.button>

      <span className="text-[11px] font-medium text-[#6B7280]" aria-live="polite">
        {tapCount > 0 ? `Signalled ${tapCount}×` : 'Tap to signal'}
      </span>

      {/* Full-screen flash overlay */}
      <AnimatePresence>
        {isFlashing && (
          <motion.div
            className="fixed inset-0 bg-white pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0, 0.5, 0, 0.3, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut', times: [0, 0.1, 0.3, 0.4, 0.6, 0.7, 1] }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
