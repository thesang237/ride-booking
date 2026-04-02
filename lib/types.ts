/** 3-state value consumed by MapView to pick the right visual treatment. */
export type ProtoState = 'match' | 'walking' | 'arrived';

/** All steps in the auto-advancing prototype flow. */
export type FlowStep =
  | 'home'          // D – home screen idle
  | 'routeOptions'  // E – Aura Commute selected
  | 'searching'     // finding driver / matching
  | 'ipPreview'     // A – match found, IP details
  | 'walking'       // B – walking navigation
  | 'arrived'       // C – waiting for driver at IP
  | 'inRide'        // F – en route
  | 'complete';     // G – trip complete

/** Screen IDs accessible via the prototype nav. */
export type ScreenId =
  | 'prototype'
  | 'home'
  | 'route'
  | 'ipPreview'
  | 'walkingNav'
  | 'driverArrival'
  | 'inRide'
  | 'tripComplete';

/** Duration controls for each meaningful step in the user flow. */
export interface Timings {
  /** Home screen idle before auto-advancing */
  idleDuration: number;
  /** Route options screen hold (auto-selects Commute) */
  routeOptionsDuration: number;
  /** Finding driver / matching animation */
  searchingDuration: number;
  /** IP preview hold before auto-starting walk */
  ipPreviewDuration: number;
  /** ms between each walking countdown step */
  walkStepInterval: number;
  /** At intercept point — waiting for driver */
  arrivedHoldDuration: number;
  /** In-ride screen hold before trip complete */
  inRideDuration: number;
  /** ms for SVG dot motion animation on the map */
  dotAnimDuration: number;
}
