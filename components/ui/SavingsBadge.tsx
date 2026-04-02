interface SavingsBadgeProps {
  label: string;
  className?: string;
}

/** Pink pill badge for displaying savings, e.g. "Save 40%". */
export default function SavingsBadge({ label, className = '' }: SavingsBadgeProps) {
  return (
    <span
      className={`bg-[#F22A70] text-white font-bold rounded-full ${className}`}
    >
      {label}
    </span>
  );
}
