'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import MapView from '@/components/MapView';
import BottomSheet from '@/components/BottomSheet';
import MatchFoundSheet from '@/components/prototype/MatchFoundSheet';
import WalkingState from '@/components/prototype/WalkingState';
import ArrivedSheet from '@/components/prototype/ArrivedSheet';
import Confetti from '@/components/prototype/Confetti';
import HomeScreen from '@/components/screens/HomeScreen';
import RouteScreen from '@/components/screens/RouteScreen';
import SearchingScreen from '@/components/screens/SearchingScreen';
import InRideScreen from '@/components/screens/InRideScreen';
import TripCompleteScreen from '@/components/screens/TripCompleteScreen';

import type { FlowStep, ProtoState, Timings } from '@/lib/types';
import { WALKING_STEPS } from '@/lib/constants';

// ─── Flow sequence ────────────────────────────────────────────────────────────

const FLOW_SEQUENCE: FlowStep[] = [
  'home', 'routeOptions', 'searching', 'ipPreview',
  'walking', 'arrived', 'inRide', 'complete',
];

function nextFlowStep(current: FlowStep): FlowStep {
  const idx = FLOW_SEQUENCE.indexOf(current);
  return FLOW_SEQUENCE[idx + 1] ?? 'complete';
}

/** Maps flow steps that need the MapView to the appropriate MapView ProtoState. */
const MAP_PROTO_STATE: Partial<Record<FlowStep, ProtoState>> = {
  ipPreview: 'match',
  walking:   'walking',
  arrived:   'arrived',
};

const MAP_STEPS: FlowStep[] = ['ipPreview', 'walking', 'arrived'];

// ─── Fade wrapper ─────────────────────────────────────────────────────────────

function FadeScreen({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

interface PrototypeFlowProps {
  timings: Timings;
  onReset: () => void;
}

/**
 * Self-contained prototype player. Manages the full 8-step flow state machine
 * internally. Reset by incrementing the `key` prop on the parent side.
 */
export default function PrototypeFlow({ timings, onReset }: PrototypeFlowProps) {
  const [step, setStep] = useState<FlowStep>('home');
  const [walkStep, setWalkStep] = useState(0);
  const [userProgress, setUserProgress] = useState(0);
  const [driverProgress, setDriverProgress] = useState(0.1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [mapKey, setMapKey] = useState(0);

  // ── Advance to next (or specified) step ──────────────────────────────────────
  const advance = useCallback((toStep?: FlowStep) => {
    setStep(prev => {
      const next = toStep ?? nextFlowStep(prev);
      if (next === 'walking') {
        setWalkStep(0);
        setUserProgress(0);
        setDriverProgress(0.15);
        setMapKey(k => k + 1); // restart map dot animations
      }
      if (next === 'arrived') {
        setShowConfetti(true);
      }
      return next;
    });
  }, []);

  // ── Auto-advance for timed (non-walking) steps ───────────────────────────────
  useEffect(() => {
    const delays: Partial<Record<FlowStep, number>> = {
      home:         timings.idleDuration,
      routeOptions: timings.routeOptionsDuration,
      searching:    timings.searchingDuration,
      ipPreview:    timings.ipPreviewDuration,
      arrived:      timings.arrivedHoldDuration,
      inRide:       timings.inRideDuration,
    };
    const delay = delays[step];
    if (!delay) return;
    const t = setTimeout(() => advance(), delay);
    return () => clearTimeout(t);
  }, [step, timings, advance]);

  // ── Walking simulation ───────────────────────────────────────────────────────
  useEffect(() => {
    if (step !== 'walking') return;
    const interval = setInterval(() => {
      setWalkStep(prev => {
        const next = prev + 1;
        if (next >= WALKING_STEPS.length) {
          clearInterval(interval);
          setTimeout(() => advance('arrived'), 500);
          return prev;
        }
        setUserProgress(next / WALKING_STEPS.length);
        setDriverProgress(0.15 + (next / WALKING_STEPS.length) * 0.75);
        return next;
      });
    }, timings.walkStepInterval);
    return () => clearInterval(interval);
  }, [step, timings.walkStepInterval, advance]);

  // ── Confetti auto-clear ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!showConfetti) return;
    const t = setTimeout(() => setShowConfetti(false), 2200);
    return () => clearTimeout(t);
  }, [showConfetti]);

  // ── Derived values ───────────────────────────────────────────────────────────
  const isMapPhase = MAP_STEPS.includes(step);
  const protoState: ProtoState = MAP_PROTO_STATE[step] ?? 'match';

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="absolute inset-0">
      <AnimatePresence mode="wait">
        {step === 'home' && (
          <FadeScreen id="home"><HomeScreen /></FadeScreen>
        )}
        {step === 'routeOptions' && (
          <FadeScreen id="routeOptions"><RouteScreen onBack={() => {}} /></FadeScreen>
        )}
        {step === 'searching' && (
          <FadeScreen id="searching"><SearchingScreen /></FadeScreen>
        )}

        {/* Map phase — ipPreview / walking / arrived share one persistent map background */}
        {isMapPhase && (
          <FadeScreen id="mapPhase">
            {/* Map background */}
            <div className="absolute inset-0">
              <MapView
                state={protoState}
                userProgress={userProgress}
                driverProgress={driverProgress}
                animKey={mapKey}
                dotAnimDuration={timings.dotAnimDuration}
              />
            </div>

            {/* Arrival confetti */}
            <Confetti visible={showConfetti} />

            {/* Match Found sheet — shown during ipPreview */}
            <AnimatePresence>
              {step === 'ipPreview' && (
                <BottomSheet key="match">
                  <MatchFoundSheet onContinue={() => advance('walking')} />
                </BottomSheet>
              )}
            </AnimatePresence>

            {/* Walking overlays */}
            {step === 'walking' && (
              <WalkingState
                walkStep={walkStep}
                userProgress={userProgress}
                driverProgress={driverProgress}
              />
            )}

            {/* Arrived / waiting sheet */}
            <AnimatePresence>
              {step === 'arrived' && (
                <BottomSheet key="arrived" height="55%">
                  <ArrivedSheet onReset={onReset} />
                </BottomSheet>
              )}
            </AnimatePresence>
          </FadeScreen>
        )}

        {step === 'inRide' && (
          <FadeScreen id="inRide"><InRideScreen /></FadeScreen>
        )}
        {step === 'complete' && (
          <FadeScreen id="complete">
            <TripCompleteScreen onDone={onReset} />
          </FadeScreen>
        )}
      </AnimatePresence>
    </div>
  );
}
