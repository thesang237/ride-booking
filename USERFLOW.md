The flow has 7 main screens with these states:

1. HOME: destination search → autocomplete results
2. ROUTE OPTIONS: shows Pro vs Commute comparison
   - Decision point: user picks Commute
3. INTERCEPT POINT PREVIEW: map + IP details + confirm
   - Shows: walk time, savings %, landmark name, street view thumb
   - Secondary action: "Change point"
4. WALKING NAVIGATION: 60° map tilt, dual progress
   - States: walking, approaching (< 100m), arrived
5. WAITING FOR DRIVER: identification card + flash button
   - States: driver approaching, driver arrived
6. IN-RIDE: route progress, minimal UI
7. TRIP COMPLETE: rating, savings summary, streak

Also show these edge-case branches:

- No P2P match → auto-fallback to Pro with 10% discount
- Walking timeout (> 8 min) → cancel option
- Driver cancel → re-match or refund
