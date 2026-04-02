'use client';

import type { ScreenId } from '@/lib/types';

const SCREENS: { id: ScreenId;code:string; label: string }[] = [
  { id: 'prototype',     code: '', label: 'Play Prototype' },
  { id: 'home',          code: 'D', label: '1. Home' },
  { id: 'route',         code: 'E', label: '2. Route' },
  { id: 'ipPreview',     code: 'A', label: '3. IP Preview' },
  { id: 'walkingNav',    code: 'B', label: '4. Walking' },
  { id: 'driverArrival', code: 'C', label: '5. Arrival' },
  { id: 'inRide',        code: 'F', label: '6. In-Ride' },
  { id: 'tripComplete',  code: 'G', label: '7. Complete' },
];

interface ScreenNavProps {
  active: ScreenId;
  onChange: (screen: ScreenId) => void;
}

export default function ScreenNav({ active, onChange }: ScreenNavProps) {
  return (
    <nav aria-label="Prototype screen selector">
      <p className="text-white/50 text-[10px] font-semibold uppercase tracking-wider mb-2 px-1">
        Screens
      </p>
      <div className="flex flex-col gap-1">
        {SCREENS.map(s => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            aria-pressed={active === s.id}
            className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition-all text-left leading-tight ${
              active === s.id
                ? 'bg-white text-[#0D9E6F]'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
