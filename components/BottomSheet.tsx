'use client';

import { motion } from 'framer-motion';
import { bottomSheetVariants } from '@/lib/animations';
import { ReactNode } from 'react';

interface BottomSheetProps {
  children: ReactNode;
  className?: string;
  frosted?: boolean;
  height?: string;
}

export default function BottomSheet({ children, className = '', frosted = false, height }: BottomSheetProps) {
  return (
    <motion.div
      variants={bottomSheetVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`absolute bottom-0 left-0 right-0 rounded-t-[24px] overflow-hidden ${
        frosted
          ? 'bg-white/80 backdrop-blur-xl'
          : 'bg-white'
      } shadow-[0_-4px_24px_rgba(0,0,0,0.1)] ${className}`}
      style={height ? { height } : undefined}
    >
      {/* Drag handle */}
      <div className="flex justify-center pt-3 pb-1">
        <div className="w-10 h-1 rounded-full bg-[#E5E7EB]" />
      </div>
      <div className="px-5 pb-8">
        {children}
      </div>
    </motion.div>
  );
}
