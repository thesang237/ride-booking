'use client';

import TabBar from '@/components/ui/TabBar';

const RECENT_DESTINATIONS = [
  { name: 'Bitexco Financial Tower', area: 'District 1' },
  { name: 'VNUHCM — Thu Duc Campus', area: 'Thu Duc' },
  { name: 'Aeon Mall Binh Tan', area: 'Binh Tan' },
];

export default function HomeScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white pt-14">
      <div className="px-5 pt-5 pb-3">
        {/* Greeting */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden="true">☀️</span>
              <h2 className="text-[20px] font-semibold text-[#1A1D21]">Good morning, Minh</h2>
            </div>
            <p className="text-[13px] text-[#6B7280] mt-0.5">Thu Duc · Tuesday</p>
          </div>
          <div
            className="w-10 h-10 rounded-full bg-[#0D9E6F] flex items-center justify-center"
            role="img"
            aria-label="Minh's profile"
          >
            <span className="text-white text-[14px] font-semibold" aria-hidden="true">M</span>
          </div>
        </div>

        {/* Search bar */}
        <div
          className="flex items-center gap-3 bg-[#F7F8FA] rounded-[16px] px-4 py-3.5 shadow-sm"
          role="search"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <span className="flex-1 text-[15px] text-[#9CA3AF]">Where are you going?</span>
          <button aria-label="Voice search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" aria-hidden="true">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8" />
            </svg>
          </button>
        </div>
      </div>

      {/* Recent destinations */}
      <div className="px-5">
        <p className="text-[12px] font-medium text-[#9CA3AF] uppercase tracking-wider mb-2" aria-hidden="true">
          Recent
        </p>
        <ul aria-label="Recent destinations">
          {RECENT_DESTINATIONS.map(dest => (
            <li key={dest.name}>
              <button
                className="w-full flex items-center gap-3 py-3 border-b border-[#F7F8FA] last:border-0 text-left"
                aria-label={`${dest.name}, ${dest.area}`}
              >
                <div className="w-9 h-9 rounded-[10px] bg-[#F7F8FA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-medium text-[#1A1D21] truncate">{dest.name}</p>
                  <p className="text-[12px] text-[#9CA3AF]">{dest.area}</p>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Map preview */}
      <div className="flex-1 relative overflow-hidden mt-2" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, #eae6df 0%, #f0ede8 100%)' }}
        >
          <svg viewBox="0 0 400 280" className="w-full h-full opacity-70">
            <path d="M0,70 Q150,60 300,75 Q360,80 400,72" stroke="#fff" strokeWidth="10" fill="none" />
            <path d="M0,130 Q200,118 400,135" stroke="#fff" strokeWidth="14" fill="none" />
            <path d="M0,190 Q180,178 400,195" stroke="#fff" strokeWidth="8" fill="none" />
            <path d="M100,0 Q98,100 102,200 Q104,240 100,280" stroke="#fff" strokeWidth="8" fill="none" />
            <path d="M220,0 Q218,90 222,190 Q225,240 220,280" stroke="#fff" strokeWidth="14" fill="none" />
            <path d="M320,0 Q318,100 322,200 Q325,250 320,280" stroke="#fff" strokeWidth="8" fill="none" />
            <circle cx="200" cy="140" r="10" fill="#0D9E6F" />
            <circle cx="200" cy="140" r="18" fill="#0D9E6F" opacity="0.2" />
          </svg>
        </div>
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white to-transparent" />
      </div>

      <TabBar />
    </div>
  );
}
