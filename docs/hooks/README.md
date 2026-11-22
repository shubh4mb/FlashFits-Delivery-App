# hooks/

| File | What |
|---|---|
| `useLocationPermission.js` | requests and tracks foreground + background location permission |
| `usePushNotifications.ts` | registers the Expo push token, sets up the `order_alerts` channel, handles taps |

## Gotchas

- **Background location permission is a separate grant** from foreground, and on Android it is a separate
  OS dialog the user can refuse independently. Handle the partial-grant case explicitly — a rider with
  foreground-only permission will appear to work until they background the app mid-trip.
- `usePushNotifications` registers the token against the backend. If the merchant app later moves to
  Capacitor the backend gains a provider branch; this app stays on **Expo push tokens**
  ([reports/merchant-consolidation.md §5](../../../FF_api_web/docs/reports/merchant-consolidation.md)).
- The `order_alerts` channel is what makes a backgrounded alert loud. Its importance and sound settings are
  the difference between a rider hearing an offer and missing it.
- A tap on a notification must deep-link into the right trip step — verify it, since a wrong landing strands
  the rider.
