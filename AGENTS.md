# FlashFits-Delivery-App — agent instructions

The FlashFits **delivery partner (rider) app**. Expo SDK 54, expo-router, background location tracking.

**Read before changing anything:**

| | |
|---|---|
| `PRODUCT.md` | what a rider does, shift to settlement |
| `DESIGN.md` | the order-flow state machine, location tracking, alerts |
| `../FF_api_web/docs/ecosystem/README.md` | cross-repo facts: IST, money, the order lifecycle, vocabulary |
| `../FF_api_web/docs/ecosystem/PRINCIPLES.md` | the ten non-negotiables |
| `../FF_api_web/docs/ecosystem/TESTING.md` | the test stack and what new work must ship with |
| `VERIFY.md` | what to do when you think you are finished |

## This app must stay native

Unlike the merchant app, **this one can never be a PWA.** It depends on `expo-task-manager` plus background
`expo-location` for continuous GPS tracking while the rider is on a trip, which no browser can do. Do not
propose a web or Capacitor migration for this repo.

## Expo has changed

**Read the versioned docs for the installed SDK before writing code:**
https://docs.expo.dev/versions/v54.0.0/

Patterns from older SDKs or from memory are frequently wrong. `expo-av` in particular is deprecated in
favour of `expo-audio`; the notification and location APIs have both changed.

## Principles

Full statements in `../FF_api_web/docs/ecosystem/PRINCIPLES.md`. The ones that matter here:

1. **The server owns every amount.** Earnings, incentives, payouts, the amount to collect from a customer —
   display what the API returned. A rider who sees one number in the app and another in their bank account
   stops trusting the platform, and they are right to.
2. **The rider is handling someone else's money.** The collection amount shown at settlement must come from
   `calculateFinalBilling` on the backend, recomputed against **kept items**. Never recompute on the device.
3. **A missed order alert costs a delivery.** Treat the alert path (`utils/alertManager.js`,
   `usePushNotifications.ts`, the socket listeners) as critical. Test it with the screen locked.
4. **Never silently drop a location update.** A dropped update means a customer watching a frozen map.
   Failures here are logged and retried, not swallowed.
5. **OTP handshakes are the chain of custody.** Pickup OTP and delivery OTP must not be bypassable,
   cacheable or re-usable. The backend clears the OTP after verification — do not cache it locally.
6. **Dates are IST.** Earnings periods come resolved from the server; never compute "this week" on the device.
7. **Tests ship with the feature**, and **`/verify` before done.**

## Commands

```bash
npm install
npx expo start
npm run android          # expo run:android — a dev build, not Expo Go
npm run ios

git config core.hooksPath .githooks   # once per clone
```

**`BACKEND_URL`** comes from `.env` via `app.config.ts` (`dotenv/config` + `babel-plugin-inline-dotenv`),
defaulting to `https://api.theflashfits.com`.

**No lint script and no test runner are configured.** Both need adding — the chosen test stack is
`jest-expo` + `@testing-library/react-native` with Maestro for E2E
(`../FF_api_web/docs/ecosystem/TESTING.md`). Add `"lint": "expo lint"` while you are there; the pre-commit
hook warns about its absence.

## Layout

```
app/
  index.tsx                  entry / routing decision
  (auth)/                    login + OTP
  (register)/                licence, vehicle, bank onboarding
  (home)/                    index (go online, daily progress), Earnings, More
  (orderFlow)/               the trip state machine, in order:
                               AcceptOrder → ReachPickup → PickupDetails
                               → ReachDeliveryLocation → DeliveryDetails (trial + settlement)
                               → ReturnVerification → ReturnItemCamera
                               → ReachReturnLocation → MerchantReturnVerification
                               → EarningsSummary
  (notifications)/ (profile)/
  api/                       auth, earnings, notifications, orderFlow, registration, session
components/                  AuthScreen, HomeScreen, OrderFlowComponents
config/                      axiosConfig, socketConfig
hooks/                       useLocationPermission, usePushNotifications
services/                    readinessService (device checks before going online)
utils/                       alertManager, updateLocation
```

**`app/(orderFlow)/` is a state machine, not a set of independent screens.** A change to one step can strand
a rider mid-trip with no way forward. Before editing, trace the whole sequence and check what each step
assumes the previous one left behind. `app/Screen/Test.tsx` looks like a scratch screen — confirm before
relying on or removing it.

## Known debt

1. **Socket identity travels in the handshake query** (`config/socketConfig.js`). When the backend adds
   socket authentication (`../FF_api_web/docs/security-findings.md` S1) this client must pass the JWT in
   `auth` instead.
2. **No repo documentation at all** until now — no README, no design doc. The order-flow state machine is
   the least documented, highest-risk code in the ecosystem.
3. **Earnings has no filters.** `app/(home)/Earnings.tsx` shows current week + history only; the API offers
   just `today`, `yesterday`, `current-week`, `history`. Per-order history is truncated with
   `week.orders.slice(-10)`. See `../FF_api_web/docs/reports/earnings-and-payouts.md`.
4. **`expo-av` is deprecated** but still used by `utils/alertManager.js`.
5. **No lint or test configuration.**

## Documentation

Docs mirror the code tree: `docs/app/(orderFlow)/README.md` documents `app/(orderFlow)/`. Update the doc in
the same commit as the code. The order-flow doc is the one worth writing first.

## When you are finished

Run `VERIFY.md`. For this app specifically, walk the flows **on a real device, outdoors, with the screen
locked**:

- the order alert fires with the app backgrounded and the phone locked;
- location keeps updating while the app is backgrounded;
- the OTP screens work in bright sunlight at a small screen size;
- settlement shows the correct collection amount after a **partial** keep/return.

A simulator cannot verify any of those, and they are the four things riders actually depend on.

Three failed fix attempts on one problem → stop, revert, record it in `docs/KNOWN-ISSUES.md`, tell the human.

## Agent skills

Before starting a task below, open that skill’s `SKILL.md` in `.agents/skills/<name>/` (Claude Code also lists it
automatically). Repo rules win over a skill.

| When you are doing this | Read this skill first |
|---|---|
| Writing or reviewing React Native screens, lists, animation | `react-native-skills` |
| Slow screens, dropped frames, memory, bundle size | `react-native-best-practices` |

What is installed, what was rejected and why: `../FF_api_web/docs/ecosystem/AGENT-SKILLS.md`.

## Git

Commit explicit paths, never `git add -A` — note `.env` is present in this repo and must never be staged
(the pre-commit hook blocks it). `type(scope): description`. Branch `main` is latest.
