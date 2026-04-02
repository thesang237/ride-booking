'use client';

/** Decorative iOS-style status bar. Hidden from assistive tech via aria-hidden. */
export default function StatusBar() {
  return (
    <div
      className="absolute top-0 left-0 right-0 h-14 flex items-end justify-between px-8 pb-1.5 z-40"
      aria-hidden="true"
    >
      <span className="text-[12px] font-semibold text-[#1A1D21]">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <div className="flex items-end gap-0.5">
          {[3, 5, 7, 9].map((h, i) => (
            <div key={i} className="w-1 rounded-sm bg-[#1A1D21]" style={{ height: h }} />
          ))}
        </div>
        {/* Wi-Fi */}
        <svg width="15" height="11" viewBox="0 0 24 17" fill="#1A1D21">
          <path d="M12 13.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0-5a8 8 0 0 1 6.5 3.3l-1.9 1.9A5.5 5.5 0 0 0 12 12a5.5 5.5 0 0 0-4.6 1.7L5.5 11.8A8 8 0 0 1 12 8.5zm0-5A14 14 0 0 1 21.8 7L20 8.8A11.5 11.5 0 0 0 12 5.5 11.5 11.5 0 0 0 4 8.8L2.2 7A14 14 0 0 1 12 3.5z" />
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="w-6 h-3 rounded-[3px] border border-[#1A1D21] relative p-0.5">
            <div className="h-full rounded-[1px] bg-[#1A1D21]" style={{ width: '80%' }} />
          </div>
          <div className="w-0.5 h-1.5 rounded-full bg-[#1A1D21]" />
        </div>
      </div>
    </div>
  );
}
