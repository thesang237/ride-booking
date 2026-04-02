'use client';

import { motion } from 'framer-motion';
import DriverCard from '@/components/DriverCard';
import { TRIP_DATA } from '@/lib/constants';

export default function InRideScreen() {
  return (
    <div className="absolute inset-0" style={{ background: '#eae6df' }}>
      {/* Full-screen map */}
      <svg
        viewBox="0 0 390 844"
        className="absolute inset-0 w-full h-full"
        aria-label={`Live map: driving to ${TRIP_DATA.to}`}
        role="img"
        style={{ transform: 'scaleY(-1)', transformOrigin: 'center' }}
      >
        <rect width="390" height="844" fill="#eae6df" />
        {/* Streets */}
        <path d="M0,180 Q195,168 390,185" stroke="white" strokeWidth="12" fill="none" />
        <path d="M0,350 Q195,338 390,355" stroke="white" strokeWidth="10" fill="none" />
        <path d="M0,520 Q195,508 390,525" stroke="white" strokeWidth="14" fill="none" />
        <path d="M0,680 Q195,668 390,685" stroke="white" strokeWidth="10" fill="none" />
        <path d="M80,0 Q78,400 82,844" stroke="white" strokeWidth="8" fill="none" />
        <path d="M195,0 Q193,400 197,844" stroke="white" strokeWidth="14" fill="none" />
        <path d="M310,0 Q308,400 312,844" stroke="white" strokeWidth="10" fill="none" />
        {/* City blocks */}
        <rect x="90" y="200" width="95" height="140" rx="3" fill="#ddd7ce" opacity="0.7" />
        <rect x="205" y="200" width="95" height="140" rx="3" fill="#e2dbd2" opacity="0.6" />
        <rect x="90" y="360" width="95" height="150" rx="3" fill="#ddd7ce" opacity="0.6" />
        <rect x="205" y="360" width="95" height="150" rx="3" fill="#ddd7ce" opacity="0.7" />
        <rect x="90" y="530" width="95" height="140" rx="3" fill="#e2dbd2" opacity="0.65" />
        <rect x="205" y="530" width="95" height="140" rx="3" fill="#ddd7ce" opacity="0.6" />
        {/* Route - full path (dashed, faded background) */}
        <path d="M195,120 Q195,300 195,700" stroke="#0D9E6F" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.2" strokeDasharray="12 6" />
        {/* Route - remaining portion (solid green, tail at driver dot, head at destination) */}
        <motion.path
          stroke="#0D9E6F"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          initial={{ d: "M195,420 Q195,560 195,700" }}
          animate={{ d: "M195,700 Q195,700 195,700" }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        {/* Driver dot moving along the route */}
        <motion.circle
          cx="195"
          initial={{ cy: 420 }}
          animate={{ cy: 700 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          r="14"
          fill="#F22A70"
        />
        <motion.circle
          cx="195"
          initial={{ cy: 420 }}
          animate={{ cy: 700 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          r="7"
          fill="white"
        />
        {/* Destination */}
        <circle cx="195" cy="700" r="10" fill="#0D9E6F" />
        <circle cx="195" cy="700" r="5" fill="white" />
        <rect x="120" y="710" width="150" height="18" rx="9" fill="white" opacity="0.9" />
        <text x="195" y="723" textAnchor="middle" fontSize="9" fill="#1A1D21" fontWeight="600">
          Bitexco Financial Tower
        </text>
      </svg>

      {/* Top ETA bar */}
      <div className="absolute top-14 left-4 right-4 bg-white/85 backdrop-blur-xl rounded-2xl shadow-md overflow-hidden">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-[#9CA3AF]">ETA</div>
            <div className="text-[16px] font-bold text-[#1A1D21]">
              {TRIP_DATA.rideTime} to {TRIP_DATA.to}
            </div>
          </div>
          <button aria-label="Trip details">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-[#F7F8FA]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-label="Trip progress">
          <motion.div
            className="h-full bg-[#0D9E6F] rounded-full"
            initial={{ width: '42%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

      {/* Bottom driver bar */}
      <div className="absolute bottom-8 left-4 right-4 bg-white/85 backdrop-blur-xl rounded-2xl shadow-md px-4 py-3">
        <div className="flex items-center justify-between">
          <DriverCard compact />
          <div className="flex items-center gap-3">
            <button className="text-[12px] font-medium text-[#1A73E8]">Share trip</button>
            <button
              className="px-2.5 py-1 border border-[#EF4444] rounded-full"
              aria-label="Emergency SOS"
            >
              <span className="text-[11px] font-semibold text-[#EF4444]" aria-hidden="true">SOS</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
