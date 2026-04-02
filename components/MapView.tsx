'use client';

import { useEffect, useRef } from 'react';
import { colors } from '@/lib/constants';
import type { ProtoState } from '@/lib/types';

interface MapViewProps {
  state: ProtoState;
  userProgress: number;
  driverProgress: number;
  animKey: number;
  dotAnimDuration: number; // ms
}

// Driver route: top of green path → Highland Coffee IP at (185,285)
const DRIVER_MOTION_PATH = 'M100,60 Q110,90 118,130 Q126,170 140,210 Q158,250 172,285 L185,285';

// Rider walking path: rider start → Highland Coffee IP at (185,285)
const RIDER_MOTION_PATH = 'M220,210 Q205,230 195,260 Q190,275 185,285';

export default function MapView({ state, userProgress, driverProgress, animKey, dotAnimDuration }: MapViewProps) {
  const animDur = `${dotAnimDuration / 1000}s`;
  const driverAnimRef = useRef<SVGAnimateMotionElement>(null);
  const riderAnimRef = useRef<SVGAnimateMotionElement>(null);

  // Reset both dots to path start and restart animation whenever animKey changes
  useEffect(() => {
    driverAnimRef.current?.beginElement();
    riderAnimRef.current?.beginElement();
  }, [animKey]);

  const isWalking = state === 'walking';
  const tilt = isWalking
    ? 'perspective(600px) rotateX(25deg)'
    : 'none';

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#f0ede8]">
      <div
        className="absolute inset-0"
        style={{
          transform: tilt,
          transformOrigin: 'center top',
          transition: 'transform 1.5s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <svg
          viewBox="0 0 400 500"
          className="w-full h-full"
          style={{ background: 'linear-gradient(160deg, #eae6df 0%, #f0ede8 100%)' }}
        >
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="2" floodOpacity="0.12" />
            </filter>
            {/* Motion paths referenced by animateMotion */}
            <path id="driverMotionPath" d={DRIVER_MOTION_PATH} />
            <path id="riderMotionPath" d={RIDER_MOTION_PATH} />
          </defs>

          {/* ── Streets ─────────────────────────────────────── */}
          <path d="M0,120 Q120,115 200,130 Q290,145 400,140" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M0,120 Q120,115 200,130 Q290,145 400,140" stroke="#e8e0d5" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M0,200 Q100,195 200,210 Q300,225 400,220" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M0,200 Q100,195 200,210 Q300,225 400,220" stroke="#e8e0d5" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M0,290 Q150,280 200,295 Q280,308 400,300" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M0,290 Q150,280 200,295 Q280,308 400,300" stroke="#e8e0d5" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M0,370 Q200,360 400,375" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M0,370 Q200,360 400,375" stroke="#e8e0d5" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M0,440 Q180,430 400,445" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M0,440 Q180,430 400,445" stroke="#e8e0d5" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M80,0 Q78,130 82,250 Q84,370 80,500" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M80,0 Q78,130 82,250 Q84,370 80,500" stroke="#e8e0d5" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M160,0 Q158,150 162,280 Q165,380 160,500" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M160,0 Q158,150 162,280 Q165,380 160,500" stroke="#e8e0d5" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M240,0 Q238,120 242,260 Q245,380 240,500" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M240,0 Q238,120 242,260 Q245,380 240,500" stroke="#e8e0d5" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M320,0 Q318,140 322,270 Q325,390 320,500" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M320,0 Q318,140 322,270 Q325,390 320,500" stroke="#e8e0d5" strokeWidth="6" fill="none" strokeLinecap="round" />

          {/* ── City blocks ──────────────────────────────────── */}
          <rect x="90" y="130" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.6" />
          <rect x="90" y="210" width="60" height="70" rx="2" fill="#e8e3da" opacity="0.5" />
          <rect x="90" y="300" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.6" />
          <rect x="170" y="130" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.5" />
          <rect x="170" y="220" width="60" height="65" rx="2" fill="#e5dfd4" opacity="0.7" />
          <rect x="170" y="305" width="60" height="55" rx="2" fill="#e8e3da" opacity="0.5" />
          <rect x="250" y="130" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.6" />
          <rect x="250" y="210" width="60" height="70" rx="2" fill="#e8e3da" opacity="0.5" />
          <rect x="250" y="300" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.6" />
          <rect x="330" y="150" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.4" />
          <rect x="10" y="130" width="60" height="60" rx="2" fill="#e8e3da" opacity="0.5" />
          <rect x="10" y="210" width="60" height="70" rx="2" fill="#e8e3da" opacity="0.5" />
          <ellipse cx="300" cy="170" rx="35" ry="25" fill="#d4e8c2" opacity="0.7" />
          <ellipse cx="50" cy="350" rx="25" ry="18" fill="#d4e8c2" opacity="0.6" />
          <path d="M0,460 Q100,450 200,465 Q300,478 400,468 L400,500 L0,500 Z" fill="#c8dff0" opacity="0.4" />

          {/* ── Green driver route line ───────────────────────── */}
          <path
            d="M100,60 Q110,90 118,130 Q126,170 140,210 Q158,250 172,285 Q190,320 192,360"
            stroke={colors.primary}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />

          {/* ── Blue walking path (dashed) ───────────────────── */}
          <path
            d={RIDER_MOTION_PATH}
            stroke={colors.secondary}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="8 6"
            opacity={isWalking ? 0.9 : 0.5}
          >
            {isWalking && (
              <animate
                attributeName="stroke-dashoffset"
                values="0;-56"
                dur="1.5s"
                repeatCount="indefinite"
              />
            )}
          </path>

          {/* ── Intercept Point — Highland Coffee ───────────── */}
          <circle cx="185" cy="285" r="22" fill={colors.primary} opacity="0.08">
            <animate attributeName="r" values="14;26;14" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.12;0;0.12" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="185" cy="285" r="16" fill={colors.primary} opacity="0.12">
            <animate attributeName="r" values="10;18;10" dur="2s" repeatCount="indefinite" begin="0.4s" />
            <animate attributeName="opacity" values="0.18;0;0.18" dur="2s" repeatCount="indefinite" begin="0.4s" />
          </circle>
          <circle cx="185" cy="285" r="9" fill={colors.primary} opacity="1" />
          <circle cx="185" cy="285" r="5" fill="white" opacity="1" />

          {/* ── Destination dot ───────────────────────────────── */}
          <circle cx="192" cy="360" r="8" fill={colors.primaryDark} />
          <circle cx="192" cy="360" r="4" fill="white" />

          {/* ── DRIVER DOT — animates along green route to IP ── */}
          <g>
            {/* Halo */}
            <circle r="12" fill={colors.driverDot} opacity="0.2" />
            {/* Body */}
            <circle r="8" fill={colors.driverDot} />
            {/* Direction triangle (points up = forward along path) */}
            <polygon points="0,-11 -4,0 4,0" fill={colors.driverDot} />
            {/* Centre dot */}
            <circle r="3.5" fill="white" />
            {/* Motion along driver path — same duration as rider */}
            <animateMotion
              ref={driverAnimRef}
              dur={animDur}
              fill="freeze"
              rotate="auto"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.4 0 0.2 1"
            >
              <mpath href="#driverMotionPath" />
            </animateMotion>
          </g>

          {/* ── RIDER (YOU) DOT — animates along blue walk path ── */}
          <g>
            {/* Accuracy ring */}
            <circle r="14" fill={colors.secondary} opacity="0.15" />
            {/* Body */}
            <circle r="8" fill={colors.secondary} />
            {/* Centre dot */}
            <circle r="4" fill="white" />
            {/* "You" label floats above */}
            <g transform="translate(0,-22)">
              <rect x="-18" y="-10" width="36" height="15" rx="7" fill={colors.secondary} opacity="0.9" />
              <text x="0" y="0" textAnchor="middle" fontSize="8" fill="white" fontWeight="600" fontFamily="system-ui">You</text>
            </g>
            {/* Motion along rider path — same duration as driver */}
            <animateMotion
              ref={riderAnimRef}
              dur={animDur}
              fill="freeze"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.4 0 0.2 1"
            >
              <mpath href="#riderMotionPath" />
            </animateMotion>
          </g>

          {/* ── Highland Coffee label ─────────────────────────── */}
          <rect x="148" y="258" width="88" height="18" rx="9" fill="white" opacity="0.92" filter="url(#shadow)" />
          <text x="192" y="271" textAnchor="middle" fontSize="9" fill={colors.textPrimary} fontWeight="600" fontFamily="system-ui">
            Highland Coffee ☕
          </text>
        </svg>
      </div>

      {isWalking && (
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-black/10 to-transparent pointer-events-none" />
      )}
      {isWalking && (
        <div className="absolute top-0 left-0 right-0 h-16 bg-linear-to-b from-[#f0ede8]/60 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
