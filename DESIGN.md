# FlashFits-Delivery-App: design

_Last Updated: 2026-11-21 (first design document; describes `main` as it is)_

Read [PRODUCT.md](PRODUCT.md) first, and
[../FF_api_web/docs/ecosystem/README.md](../FF_api_web/docs/ecosystem/README.md) for cross-repo facts.

## 1. Architecture

```
 ┌────────────── FlashFits-Delivery-App (Expo SDK 54) ──────────────┐
 │  app/_layout.tsx — providers, fonts, push registration           │
 │  app/index.tsx   — route decision: auth / register / home        │
 │                                                                  │
 │  app/(orderFlow)/  THE STATE MACHINE (see §3)                    │
 │  app/(home)/       go online, Earnings, More                     │
 │                                                                  │
 │  app/api/<domain>.js ──► axios (config/axiosConfig.js) ──► REST  │
 │  config/socketConfig.js ──► socket.io-client ──► rider:{id}      │
 │                                                                  │
 │  expo-task-manager + expo-location  ──► background GPS           │
 │  expo-av + Vibration (utils/alertManager.js) ──► the alarm       │
 │  expo-notifications ──► push, order_alerts channel               │
 │  expo-secure-store ──► JWT                                       │
 └──────────────────────────────────────────────────────────────────┘
```

**Stack:** Expo SDK 54, expo-router 6, React 19, React Native 0.81, TypeScript (mixed with `.js` in
`app/api/` and `config/`), NativeWind, `@gorhom/bottom-sheet`, `react-native-modalize`,
`react-native-reanimated` 4, `expo-camera`, `expo-linear-gradient`, `mitt` (an event emitter),
`react-native-dotenv` + `babel-plugin-inline-dotenv`.

**`BACKEND_URL`** comes from `.env` through `app.config.ts`, defaulting to `https://api.theflashfits.com`.

**No maps library.** Unlike the customer app there is no `react-native-maps` dependency — navigation hands
off to an external app (`expo-linking` / `expo-intent-launcher`).

## 2. This app must stay native

`expo-task-manager` + background `expo-location` provide continuous GPS during a trip. No browser can do
that. Unlike the merchant app, **this is not a PWA or Capacitor candidate** — do not propose one.

## 3. The order flow is a state machine

`app/(orderFlow)/` is the heart of the app. The screens are **steps**, not independent pages:

```
AcceptOrder            15s window, alarm, payout estimate
   ↓
ReachPickup            navigate to the store
   ↓
PickupDetails          last-4 match, pickup OTP, seal + item verification
   ↓
ReachDeliveryLocation  navigate to the customer
   ↓
DeliveryDetails        delivery OTP → trial timer → keep/return → QR or cash
   ↓
ReturnVerification     which items are going back
   ↓
ReturnItemCamera       photo proof
   ↓
ReachReturnLocation    navigate back to the store
   ↓
MerchantReturnVerification   merchant handshake
   ↓
EarningsSummary        trip payout
```

**Rules for changing it:**

- **Trace the whole sequence first.** Each step assumes what the previous one left behind — on the server as
  well as in navigation params.
- **A rider must never be stranded.** Killing the app between any two steps and reopening must land them back
  where they were with a way forward. Test this explicitly; it is the worst failure mode this app has.
- **Walk the whole chain when verifying**, never one step in isolation. See [VERIFY.md](VERIFY.md).
- `app/Screen/Test.tsx` appears to be a scratch screen — confirm before relying on or removing it.

## 4. Server access and real-time

`app/api/`: `auth.js`, `earnings.js`, `notifications.js`, `orderFlow.js`, `registration.js`, `session.js`.
`config/axiosConfig.js` holds the instance and the JWT interceptor.

`config/socketConfig.js` connects with `role=deliveryRider` and the rider id **in the handshake query** —
which is unauthenticated server-side today
([../FF_api_web/docs/security-findings.md](../FF_api_web/docs/security-findings.md) S1). When the backend
adds handshake auth this client must pass the JWT in `auth`.

**The server owns every amount.** The collection figure shown at settlement must be the server's
`calculateFinalBilling` result, recomputed against kept items. Never compute it on the device — the rider
wears any discrepancy personally.

## 5. The two critical subsystems

### The alarm — `utils/alertManager.js`

Looping `expo-av` audio plus a repeating vibration pattern, with an `order_alerts` notification channel for
the backgrounded case.

**What to know:** indefinite background audio does not survive on iOS (the OS suspends the app), and on
Android it lasts only while the process does — no foreground service is declared. So the reliable
backgrounded path is the **high-priority push with a custom sound**, not the looping audio. Verify on a real
device, locked, with battery saver on.

`expo-av` is deprecated in SDK 54 in favour of `expo-audio`.

### Location — `utils/updateLocation.js`, `hooks/useLocationPermission.js`

Background task registered via `expo-task-manager`. A dropped update means a customer watching a frozen map,
so failures here are logged and retried, never silently swallowed.

`services/readinessService.ts` + `components/HomeScreen/DeviceReadinessModal.tsx` check permissions and
device state **before** letting a rider go online — the right place to add any new precondition.

## 6. Known debt

1. **No documentation existed before now**, and the order-flow state machine (§3) is the least documented,
   highest-risk code in the ecosystem.
2. **No tests and no test runner.** [ecosystem/TESTING.md](../FF_api_web/docs/ecosystem/TESTING.md).
3. **No lint script** in `package.json` — add `"lint": "expo lint"`; the pre-commit hook warns about it.
4. **Earnings has no filters.** `app/(home)/Earnings.tsx` shows current week + history only; the API offers
   just `today`, `yesterday`, `current-week`, `history`. Per-order history is truncated with
   `week.orders.slice(-10)`, and `loginHours`/`loginWindows` are stored but never shown — so a rider cannot
   see their ₹/hour, which is the number gig workers actually optimise.
   [reports/earnings-and-payouts.md](../FF_api_web/docs/reports/earnings-and-payouts.md).
5. **`expo-av` is deprecated** but `utils/alertManager.js` depends on it.
6. **Mixed `.js` and `.ts`** — `app/api/` and `config/` are JavaScript, the screens are TypeScript. The API
   clients are the untyped boundary, which is where the payload mistakes will be.
7. **`.env` is committed to the repo.** Check it for secrets; the pre-commit hook blocks future ones.
8. **Socket identity in the handshake query** (§4).

## 7. Open points

- Whether to add an Android foreground service for a true alarm that survives process death.
- Whether to migrate `expo-av` → `expo-audio` now or at the next SDK bump.
- Whether `app/api/` should be converted to TypeScript (it is the boundary most likely to break silently).
- What the app should do if a rider loses connectivity mid-trial — queue locally and reconcile, or block.
