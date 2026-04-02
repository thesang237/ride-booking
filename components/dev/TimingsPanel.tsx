'use client';

import { useState } from 'react';
import type { Timings } from '@/lib/types';

const TIMING_CONFIGS: {
  key: keyof Timings;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: 'idleDuration',         label: 'Home idle',          min: 500,  max: 8000,  step: 500  },
  { key: 'routeOptionsDuration', label: 'Route options',       min: 500,  max: 8000,  step: 500  },
  { key: 'searchingDuration',    label: 'Finding driver',      min: 500,  max: 8000,  step: 500  },
  { key: 'ipPreviewDuration',    label: 'IP preview',          min: 500,  max: 8000,  step: 500  },
  { key: 'walkStepInterval',     label: 'Walk step speed',     min: 200,  max: 2000,  step: 50   },
  { key: 'arrivedHoldDuration',  label: 'At intercept point',  min: 500,  max: 8000,  step: 500  },
  { key: 'inRideDuration',       label: 'In-ride screen',      min: 500,  max: 8000,  step: 500  },
  { key: 'dotAnimDuration',      label: 'Map animation',       min: 2000, max: 20000, step: 500  },
];

interface TimingsPanelProps {
  timings: Timings;
  onChange: (t: Timings) => void;
  onReset: () => void;
}

export default function TimingsPanel({ timings, onChange, onReset }: TimingsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-3 px-1">
        <p className="text-white/50 text-[10px] font-semibold uppercase tracking-wider">
          Timings
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-white/40 text-[10px] font-medium hover:text-white/70 transition-colors"
          >
            {isExpanded ? 'hide' : 'show'}
          </button>
          <button
            onClick={onReset}
            className="text-white/40 text-[10px] font-medium hover:text-white/70 transition-colors"
          >
            reset
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-3">
          {TIMING_CONFIGS.map(({ key, label, min, max, step }) => {
            const value = timings[key];
            const pct = ((value - min) / (max - min)) * 100;
            const display = value >= 1000 ? `${(value / 1000).toFixed(1)}s` : `${value}ms`;

            return (
              <div key={key} className="bg-white/10 rounded-xl px-3 py-2.5">
                <div className="flex justify-between items-baseline mb-1.5">
                  <label
                    htmlFor={`timing-${key}`}
                    className="text-white/70 text-[11px] font-medium leading-none"
                  >
                    {label}
                  </label>
                  <span className="text-white text-[11px] font-mono tabular-nums">{display}</span>
                </div>
                <input
                  id={`timing-${key}`}
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={value}
                  onChange={e => onChange({ ...timings, [key]: Number(e.target.value) })}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, rgba(255,255,255,0.85) ${pct}%, rgba(255,255,255,0.2) 0%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
