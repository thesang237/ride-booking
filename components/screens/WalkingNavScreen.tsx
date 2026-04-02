'use client';

import { useState, useEffect } from 'react';
import MapView from '@/components/MapView';
import WalkingState from '@/components/prototype/WalkingState';
import { WALKING_STEPS } from '@/lib/constants';

const STEP_INTERVAL_MS = 1100;

/** Screen B — Walking Navigation. Self-animating demo using a local step counter. */
export default function WalkingNavScreen() {
  const [walkStep, setWalkStep] = useState(2);
  const [userProgress, setUserProgress] = useState(2 / WALKING_STEPS.length);
  const [driverProgress, setDriverProgress] = useState(0.15 + (2 / WALKING_STEPS.length) * 0.75);

  // Cycle through walking steps so the screen feels alive
  useEffect(() => {
    const interval = setInterval(() => {
      setWalkStep(prev => {
        const next = (prev + 1) % WALKING_STEPS.length;
        setUserProgress(next / WALKING_STEPS.length);
        setDriverProgress(0.15 + (next / WALKING_STEPS.length) * 0.75);
        return next;
      });
    }, STEP_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0">
      <MapView
        state="walking"
        userProgress={userProgress}
        driverProgress={driverProgress}
        animKey={0}
        dotAnimDuration={8800}
      />
      <WalkingState
        walkStep={walkStep}
        userProgress={userProgress}
        driverProgress={driverProgress}
      />
    </div>
  );
}
