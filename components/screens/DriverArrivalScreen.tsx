'use client';

import MapView from '@/components/MapView';
import BottomSheet from '@/components/BottomSheet';
import ArrivedSheet from '@/components/prototype/ArrivedSheet';

/** Screen C — Driver Arrival / Waiting at intercept point. Static preview. */
export default function DriverArrivalScreen() {
  return (
    <div className="absolute inset-0">
      <MapView
        state="arrived"
        userProgress={1}
        driverProgress={1}
        animKey={0}
        dotAnimDuration={8000}
      />
      <BottomSheet height="55%">
        <ArrivedSheet onReset={() => {}} />
      </BottomSheet>
    </div>
  );
}
