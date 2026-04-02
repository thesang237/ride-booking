'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { confettiPiece } from '@/lib/animations';

const COLORS = ['#0D9E6F', '#F22A70', '#1A73E8', '#F59E0B', '#10B981'];

const PIECES = Array.from({ length: 11 }, (_, i) => ({
  id: i,
  color: COLORS[i % COLORS.length],
  left: `${5 + i * 9}%`,
  width: 6 + (i % 3) * 3,
  height: 6 + (i % 4) * 2,
  borderRadius: i % 2 === 0 ? '50%' : '2px',
}));

interface ConfettiProps {
  visible: boolean;
}

export default function Confetti({ visible }: ConfettiProps) {
  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-30 overflow-hidden"
        >
          {PIECES.map(piece => (
            <motion.div
              key={piece.id}
              className="absolute top-1/3"
              style={{
                left: piece.left,
                width: piece.width,
                height: piece.height,
                backgroundColor: piece.color,
                borderRadius: piece.borderRadius,
              }}
              variants={confettiPiece(piece.id)}
              initial="hidden"
              animate="visible"
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
