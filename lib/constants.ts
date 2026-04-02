// HCMC Coordinates
export const HCMC_CENTER = { lat: 10.7769, lng: 106.7009 };
export const INTERCEPT_POINT = { lat: 10.7748, lng: 106.7032 }; // Highland Coffee area
export const DRIVER_START = { lat: 10.7791, lng: 106.6985 };
export const USER_START = { lat: 10.7762, lng: 106.7018 };
export const DESTINATION = { lat: 10.7714, lng: 106.7037 }; // Bitexco area

export const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

// Design Tokens
export const colors = {
  primary: '#0D9E6F',
  primaryLight: '#E8F7F1',
  primaryDark: '#087A54',
  secondary: '#1A73E8',
  secondaryLight: '#E3F0FF',
  accent: '#F22A70',
  accentLight: '#FFEDF3',
  background: '#FFFFFF',
  surface: '#F7F8FA',
  surfaceElevated: '#FFFFFF',
  textPrimary: '#1A1D21',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  divider: '#E5E7EB',
  routeLine: '#0D9E6F',
  walkingDots: '#1A73E8',
  ipMarker: '#0D9E6F',
  driverDot: '#F22A70',
  userDot: '#1A73E8',
};

// Route waypoints for SVG path (normalized 0-1 within map view)
export const ROUTE_WAYPOINTS = [
  { x: 0.25, y: 0.15 }, // Driver start
  { x: 0.32, y: 0.28 },
  { x: 0.45, y: 0.38 }, // IP / Highland Coffee
  { x: 0.52, y: 0.55 },
  { x: 0.58, y: 0.72 }, // Bitexco
];

export const WALKING_WAYPOINTS = [
  { x: 0.55, y: 0.52 }, // User position
  { x: 0.50, y: 0.46 },
  { x: 0.45, y: 0.38 }, // IP
];

export const DRIVER_INFO = {
  name: 'Tuan Nguyen',
  initials: 'TN',
  rating: 4.9,
  trips: 1284,
  car: 'White VinFast VF5',
  plate: '51F-123.45',
  eta: '3 min',
};

// Walking simulation steps (meters remaining at each step)
export const WALKING_STEPS = [120, 95, 70, 50, 35, 20, 10, 5] as const;

// Countdown labels matching each walking step
export const COUNTDOWN_STEPS = ['2 min', '1.5 min', '1 min', '45s', '30s', '20s', '10s', 'arriving!'] as const;

// Default durations for each user-flow step (all in ms)
export const DEFAULT_TIMINGS = {
  idleDuration:          2000,
  routeOptionsDuration:  3000,
  searchingDuration:     3000,
  ipPreviewDuration:     3000,
  walkStepInterval:       900,
  arrivedHoldDuration:   3000,
  inRideDuration:        2500,
  dotAnimDuration:       8000,
} as const;

export const TRIP_DATA = {
  from: 'Your location',
  to: 'Bitexco Financial Tower',
  ip: 'Highland Coffee',
  walkDistance: '120m',
  walkTime: '2 min',
  rideTime: '12 min',
  totalTime: '14 min',
  distance: '5.2 km',
  price: '27,000đ',
  originalPrice: '45,000đ',
  savings: '40%',
  co2Saved: '0.8 kg',
};
