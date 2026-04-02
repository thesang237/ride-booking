SCREEN A — INTERCEPT POINT PREVIEW (the hero):

- Realistic map area: use a gradient or styled div simulating a
  Mapbox-style map with green route line drawn as SVG path
- Pulsing green dot at the intercept point with ripple animation
- Street View thumbnail area (use a styled placeholder with
  "Highland Coffee storefront" text and a coffee cup icon)
- Bottom sheet with frosted glass effect (backdrop-blur):
  - Landmark name in h3 bold
  - Walk time with blue walking icon
  - Savings badge: orange pill "Save 40%" with accent background
  - Savings breakdown as mini progress bar
  - "Change pickup point" as text link (text-secondary)
  - Full-width CTA button: "Confirm & start walking"
- Subtle: small map pins for nearby landmarks

SCREEN B — WALKING NAVIGATION (the engineering showpiece):

- Map at 60° perspective (use CSS transform: perspective + rotateX
  on a styled gradient to simulate tilted map)
- Animated dashed blue line (CSS animation) for walking path
- Green pulsing destination marker
- Orange driver dot with directional arrow
- Floating top card (frosted glass):
  - "Walk to Highland Coffee" bold
  - Dual progress bars side by side:
    Left: blue "You: 85m" with walking icon
    Right: orange "Driver: 1.2km" with car icon
  - "1 min" countdown prominent
- Bottom floating pill: "85m remaining" with subtle vibration icon
- Full-screen immersive feel (no nav bar)

SCREEN C — DRIVER ARRIVAL + FLASH (the trust moment):

- Map showing driver dot very close to IP
- Bottom sheet (2/3 height):
  - "Your driver is arriving" with animated pulse dot
  - Driver card with:
    - Circular avatar placeholder (initials "TN")
    - Name, rating (star icon + 4.9), trip count
    - Verification badge (green checkmark)
  - Car details card: icon + "White VinFast VF5" + plate number
  - FLASH BUTTON: large circular button (64px), glowing animation,
    flashlight icon, "Tap to signal" caption
    - On the button: subtle radial gradient glow effect
  - Context tip: "Stand near the curb for better visibility"
  - SOS in top-right corner (subtle red outline)

Animation requirements:

- IP pulse: scale 1→1.5 with opacity fade, 2s loop
- Walking dots: stroke-dashoffset animation, 1.5s loop
- Driver dot: subtle bounce
- Flash button: gentle glow pulse, 3s loop
- Progress bars: smooth width transition

SCREEN D — HOME:

- iOS status bar (9:41, signal, wifi, battery)
- "Good morning, Minh" h2, with small sun icon
- Search bar: rounded-xl, surface background, search icon left,
  "Where are you going?" placeholder, mic icon right
- "Recent destinations" section label (caption, text-secondary)
- 3 destination rows:
  1. Clock icon + "Bitexco Financial Tower" + "District 1" caption
  2. Clock icon + "VNUHCM — Thu Duc Campus" + "Thu Duc" caption
  3. Clock icon + "Aeon Mall Binh Tan" + "Binh Tan" caption
- Map area below (styled gradient placeholder showing HCMC area)
- Bottom tab bar: Home(green,active), Activity, Messages, Account
  Each with simple icon + label, 11px

SCREEN E — ROUTE OPTIONS:

- Nav bar: back arrow + "Choose your ride"
- Map area (top 45%): show a curved route line (SVG path) from A to B
  with A marker (blue, "You") and B marker (green, destination name)
- Bottom sheet rising from bottom:
  - "Aura Pro" card: row layout
    Left: car silhouette icon (gray)
    Center: "Aura Pro" bold + "6 min pickup" caption
    Right: "45,000đ" bold
    Border: divider color, radius-md
  - "Aura Commute" card (SELECTED state):
    Left: walking + car combo icon (primary green)
    Center: "Aura Commute" bold + "2 min walk" caption
    Right: "27,000đ" bold + orange "Save 40%" badge above price
    Border: 2px primary green, radius-md, primary-light background
    Below price: "→ Highland Coffee pickup"
  - Divider
  - Payment row: Visa icon + "•••• 4242" + "Change" link
  - CTA: full width accent button "Choose Commute — 27,000đ"

SCREEN F — IN-RIDE:

- Full-screen map with route progress (green line, grayed remaining)
- Top floating bar (frosted glass):
  - "12 min to Bitexco Tower" + down chevron
  - Thin green progress bar below
- Bottom floating bar (frosted glass, compact):
  - Driver mini avatar (32px) + "Tuan N." + car icon + "51F-123.45"
  - Right side: "Share trip" link + SOS icon (small, red outline)
- Very minimal — let the map breathe

SCREEN G — TRIP COMPLETE:

- White background, no map
- Top area: large green checkmark in circle (animated scale-in)
  Below: "You've arrived safely!" h1
- Trip card (surface bg, radius-lg, shadow-sm):
  Row 1: "Highland Coffee" → arrow → "Bitexco Tower"
  Row 2: "14 min" pill | "5.2 km" pill | "Aura Commute" pill
  Row 3 (highlighted): "27,000đ" h2 green + strikethrough "45,000đ"
  Row 4: leaf icon + "0.8 kg CO₂ saved" in green caption
- Rating section:
  "How was your ride with Tuan?" body text
  5 star icons in a row (tappable, large 32px)
- Streak card (primary-light bg):
  Fire icon + "3-day commute streak!" bold
  Progress bar: 3/5 filled, "2 more for a free ride"
- Bottom: "Done" outline button + "Tip Tuan" accent button
