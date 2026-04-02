'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import StatusBar from '@/components/ui/StatusBar';
import ScreenNav from '@/components/dev/ScreenNav';
import TimingsPanel from '@/components/dev/TimingsPanel';
import PrototypeFlow from '@/components/prototype/PrototypeFlow';
import HomeScreen from '@/components/screens/HomeScreen';
import RouteScreen from '@/components/screens/RouteScreen';
import IPPreviewScreen from '@/components/screens/IPPreviewScreen';
import WalkingNavScreen from '@/components/screens/WalkingNavScreen';
import DriverArrivalScreen from '@/components/screens/DriverArrivalScreen';
import InRideScreen from '@/components/screens/InRideScreen';
import TripCompleteScreen from '@/components/screens/TripCompleteScreen';

import type { ScreenId, Timings } from '@/lib/types';
import { DEFAULT_TIMINGS } from '@/lib/constants';

export default function PrototypePage() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('prototype');
  const [timings, setTimings] = useState<Timings>({ ...DEFAULT_TIMINGS });
  // Incrementing this key remounts PrototypeFlow, fully resetting its state
  const [protoKey, setProtoKey] = useState(0);

  const resetPrototype = () => setProtoKey(k => k + 1);

  return (
    <div
      className="min-h-screen flex items-start justify-center gap-5 p-6 pt-10"
      style={{ background: 'linear-gradient(160deg, #0D9E6F 0%, #087A54 60%, #065c3f 100%)' }}
    >
      {/* ── Left: screen navigator ──────────────────────────────────────────── */}
      <aside className="w-36 shrink-0 sticky top-8 h-fit">
        <ScreenNav active={activeScreen} onChange={setActiveScreen} />
      </aside>

      {/* ── Center: phone frame ──────────────────────────────────────────────── */}
      <div className="flex flex-col items-center shrink-0">
        <div
          className="relative bg-white overflow-hidden"
          style={{
            width: '390px',
            height: '844px',
            maxHeight: '90vh',
            aspectRatio: '390 / 844',
            borderRadius: '44px',
            boxShadow:
              '0 32px 80px rgba(0,0,0,0.4), 0 0 0 2px rgba(255,255,255,0.15), inset 0 0 0 1px rgba(0,0,0,0.1)',
          }}
          role="main"
          aria-label="Aura Mobility app prototype"
        >
          {/* Notch */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-b-2xl z-50"
            aria-hidden="true"
          />
          <StatusBar />

          <AnimatePresence mode="wait">
            {activeScreen === 'prototype' && (
              <motion.div key="prototype" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <PrototypeFlow
                  key={protoKey}
                  timings={timings}
                  onReset={resetPrototype}
                />
              </motion.div>
            )}
            {activeScreen === 'home' && (
              <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <HomeScreen />
              </motion.div>
            )}
            {activeScreen === 'route' && (
              <motion.div key="route" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <RouteScreen onBack={() => setActiveScreen('home')} />
              </motion.div>
            )}
            {activeScreen === 'ipPreview' && (
              <motion.div key="ipPreview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <IPPreviewScreen
                  onBack={() => setActiveScreen('route')}
                  onConfirm={() => setActiveScreen('prototype')}
                />
              </motion.div>
            )}
            {activeScreen === 'walkingNav' && (
              <motion.div key="walkingNav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <WalkingNavScreen />
              </motion.div>
            )}
            {activeScreen === 'driverArrival' && (
              <motion.div key="driverArrival" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <DriverArrivalScreen />
              </motion.div>
            )}
            {activeScreen === 'inRide' && (
              <motion.div key="inRide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <InRideScreen />
              </motion.div>
            )}
            {activeScreen === 'tripComplete' && (
              <motion.div key="tripComplete" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <TripCompleteScreen onDone={() => setActiveScreen('home')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-5 text-white/35 text-[11px] font-medium tracking-wide">
          Built with Claude · Aura Mobility Case Study
        </p>
      </div>

      {/* ── Right: timings panel ─────────────────────────────────────────────── */}
      <aside className="w-48 shrink-0 sticky top-8 h-fit">
        <TimingsPanel
          timings={timings}
          onChange={setTimings}
          onReset={() => setTimings({ ...DEFAULT_TIMINGS })}
        />
      </aside>
    </div>
  );
}
