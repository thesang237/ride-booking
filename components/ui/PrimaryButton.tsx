'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

type PrimaryButtonProps = HTMLMotionProps<'button'> & {
  children: ReactNode;
};

/**
 * Brand gradient CTA button. Accepts all Framer Motion button props so it
 * participates in stagger animations when `variants` is provided by a parent.
 */
export default function PrimaryButton({
  children,
  className,
  style,
  ...props
}: PrimaryButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      {...props}
      className={`rounded-full text-white font-semibold shadow-lg ${className ?? ''}`}
      style={{
        background: 'linear-gradient(135deg, #F22A70 0%, #c4164f 100%)',
        ...style,
      }}
    >
      {children}
    </motion.button>
  );
}
