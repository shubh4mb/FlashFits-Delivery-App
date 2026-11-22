# app/

`expo-router` routes. **`(orderFlow)/` is a state machine, not a set of independent screens.**

| Group | Screens |
|---|---|
| root | `index.tsx` — the launch routing decision; `_layout.tsx` — providers, fonts, push |
| `(auth)/` | login + OTP (`components/AuthScreen/`) |
| `(register)/` | licence, vehicle, bank onboarding |
| `(home)/` | `index` (go online, daily progress), `Earnings`, `More` |
| `(orderFlow)/` | the trip — see below |
| `(notifications)/`, `(profile)/` | notifications, profile + terms |
| `Screen/Test.tsx` | appears to be scratch — confirm before relying on or removing |

## The trip, in order

```
AcceptOrder                   15s window, alarm, payout estimate
  → ReachPickup               navigate to the store
  → PickupDetails             last-4 match, pickup OTP, seal + item verification
  → ReachDeliveryLocation     navigate to the customer
  → DeliveryDetails           delivery OTP → trial timer → keep/return → QR or cash
  → ReturnVerification        which items go back
  → ReturnItemCamera          photo proof
  → ReachReturnLocation       navigate back to the store
  → MerchantReturnVerification  merchant handshake
  → EarningsSummary           trip payout
```

## Rules for changing the order flow

1. **Trace the whole sequence first.** Each step assumes what the previous one left behind — in navigation
   params *and* in server state. A change that looks local usually is not.
2. **A rider must never be stranded.** Kill the app between any two steps, reopen, and the rider must land
   back where they were with a way forward. This is the worst failure this app has: it happens at a
   customer's front door, with the customer watching.
3. **Walk the whole chain when verifying** (R3→R7 in [../../VERIFY.md](../../VERIFY.md)), never one step in
   isolation.
4. **The collection amount comes from the server**, recomputed against kept items. Never compute it on the
   device — the rider personally wears any discrepancy.
5. **OTPs are single-use and not cached locally.** The backend clears them after verification.

## The screens that carry the most risk

| Screen | Why |
|---|---|
| `AcceptOrder.tsx` | a missed offer is lost income. The alarm must fire with the phone locked and battery saver on. |
| `DeliveryDetails.tsx` | the trial, the keep/return record, and money collection — all at a front door, under time pressure, outdoors. |
| `PickupDetails.tsx` | the seal check is the chain of custody. If it is skippable, items can be swapped. |
| `(home)/Earnings.tsx` | no filters today; per-order history truncated to `slice(-10)`. [reports/earnings-and-payouts.md](../../../FF_api_web/docs/reports/earnings-and-payouts.md) |
