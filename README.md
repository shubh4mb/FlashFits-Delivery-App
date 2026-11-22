# FlashFits-Delivery-App

The FlashFits **delivery partner (rider) app** — accept a trip, collect from the store, run the doorstep
trial, settle payment, return unkept items. Expo SDK 54, expo-router, background GPS.

## Setup

```bash
git config core.hooksPath .githooks     # once per clone
npm install
cp .env.example .env                    # set BACKEND_URL (defaults to https://api.theflashfits.com)
npm run android                         # a dev build — Expo Go is not enough (background location)
```

## Commands

| | |
|---|---|
| `npx expo start` | dev server |
| `npm run android` / `ios` | `expo run:*` — native dev builds |
| `bash .githooks/test-hooks.sh` | self-check the git hooks |

**No lint script and no test runner are configured.** Both need adding; see
[../FF_api_web/docs/ecosystem/TESTING.md](../FF_api_web/docs/ecosystem/TESTING.md).

## This app must stay native

It depends on `expo-task-manager` plus background `expo-location` for continuous GPS tracking during a trip.
No browser can do that, so unlike the merchant app this one is not a PWA candidate.

## Where things are

```
app/(auth)/          login + OTP
app/(register)/      licence, vehicle, bank onboarding
app/(home)/          go online, daily progress, Earnings, More
app/(orderFlow)/     the trip state machine, in order:
                       AcceptOrder → ReachPickup → PickupDetails
                       → ReachDeliveryLocation → DeliveryDetails (trial + settlement)
                       → ReturnVerification → ReturnItemCamera
                       → ReachReturnLocation → MerchantReturnVerification → EarningsSummary
app/api/             auth, earnings, notifications, orderFlow, registration, session
config/              axiosConfig, socketConfig
hooks/               useLocationPermission, usePushNotifications
services/            readinessService — device checks before going online
utils/               alertManager, updateLocation
```

**`app/(orderFlow)/` is a state machine, not independent screens.** A change to one step can strand a rider
mid-trip. Trace the whole sequence before editing.

## Documentation

| | |
|---|---|
| [PRODUCT.md](PRODUCT.md) | what a rider does, shift to settlement |
| [DESIGN.md](DESIGN.md) | the order-flow state machine, location tracking, alerts, known debt |
| [AGENTS.md](AGENTS.md) | rules for AI coding agents |
| [VERIFY.md](VERIFY.md) | post-build verification — **on a real device, outdoors, screen locked** |
| [../FF_api_web/docs/ecosystem/README.md](../FF_api_web/docs/ecosystem/README.md) | cross-repo facts |

Branch `main` is latest.
