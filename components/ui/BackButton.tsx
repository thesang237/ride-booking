'use client';

interface BackButtonProps {
  onClick: () => void;
  /** Use frosted glass style when overlaid on a map */
  frosted?: boolean;
}

export default function BackButton({ onClick, frosted = false }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Go back"
      className={`w-9 h-9 rounded-full flex items-center justify-center ${
        frosted ? 'bg-white/80 backdrop-blur shadow-sm' : 'bg-[#F7F8FA]'
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1A1D21"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  );
}
