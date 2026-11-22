# FlashFits delivery partner app: what it is

_Last Updated: 2026-11-21_

The app riders work in. A rider goes online, is offered a trip, collects a sealed bag from a store, brings it
to a customer's door, **waits while the customer tries the clothes on**, records what they keep, collects
payment, and carries the rest back to the store.

It is a work tool, not a consumer app. The rider is standing outdoors, often in sunlight, on a cheap phone,
holding someone else's clothes and someone else's money.

See [../FF_api_web/PRODUCT.md](../FF_api_web/PRODUCT.md) for the platform as a whole.

## Who uses it

Delivery partners — gig workers, paid per trip plus incentives. They care about two things: **getting
offered trips**, and **being paid correctly**. Everything else in the app is in service of those.

## The trip

The app is essentially one long state machine. Each step is a screen.

| Step | What the rider does |
|---|---|
| **Go online** | Device-readiness checks (location, notifications, battery), then availability in a zone |
| **Offer** | A loud alarm and a **15-second** countdown. Pickup address, delivery distance, estimated payout |
| **To the store** | Navigate. Share the last 4 digits of the order so the merchant can identify it, and receive the **pickup OTP** |
| **Collect** | Verify item tags and the **zip-cover seal** before taking custody |
| **To the customer** | Navigate to the door |
| **Hand over** | Enter the customer's **delivery OTP**. The trial starts |
| **Wait** | A 15–30 minute timer runs. Overtime is charged to the customer |
| **Record** | Mark each item Keep or Return as the customer decides |
| **Collect payment** | A Razorpay QR for the kept items plus the delivery fee, or cash |
| **Returns** | Photograph the unkept items as proof |
| **Back to the store** | Return them, with a merchant handshake |
| **Done** | Trip summary and payout |

## The main ideas

| Idea | In plain words |
|---|---|
| **Online session** | A stretch of being available. Login hours count toward incentives. |
| **Zone** | The area you are matched within. |
| **Acceptance window** | 15 seconds to take an offer, or it goes to someone else. |
| **Zip cover seal** | Proof nothing was swapped between the store and the door. Check it. |
| **Handshake OTP** | Two of them — one at the store, one at the door. The chain of custody. |
| **Trial timer** | How long the customer has. Overtime becomes a charge. |
| **Cash in hand** | Cash collected from customers that you owe FlashFits. |
| **Incentive** | Extra pay for hitting a target — trips in a day, peak hours. |
| **Daily / weekly payout** | What you earned today; what actually reaches your bank, weekly. |

## What makes it awkward to build

- **A missed offer is lost income.** The alarm has to work on a locked phone, with battery saver on, after
  hours of the app sitting in the background. This is the single highest-stakes behaviour in the app.
- **The rider is handling someone else's money.** The collection amount must be exactly right, recomputed
  against kept items. An error is a cash discrepancy the rider personally wears.
- **The trip is a state machine, not a set of screens.** A rider stranded between two steps, at a customer's
  door, with no way forward, is the worst failure this app has.
- **Background GPS must keep running** or the customer watches a frozen map.
- **Conditions are hostile.** Sunlight, one hand, gloves, bad signal, a dying battery.

## What it does today

Onboarding with licence, vehicle and bank details; online sessions with device-readiness checks; zone-based
dispatch with an audible alarm and acceptance window; navigation to pickup and delivery; both OTP handshakes;
seal and item verification; the trial timer; keep/return recording; QR and cash collection; return photo
proof and the merchant return handshake; today / yesterday / this-week earnings with a daily breakdown and
weekly history; incentive progress; wallet; and push notifications.

## Status

Live, branch `main`, Expo SDK 54.

Honestly: this repo had **no documentation at all** before now, has **no tests**, and has **no lint script**.
The order-flow state machine is the least documented, highest-risk code in the ecosystem. Earnings have no
filters beyond fixed periods, and per-order history is truncated to the last 10.
See [DESIGN.md](DESIGN.md) §6.

## Later (named, not built)

Custom date-range earnings with per-order breakdowns, deduction reasons, earnings-per-hour and cash-in-hand
on the earnings screen. See
[../FF_api_web/docs/reports/earnings-and-payouts.md](../FF_api_web/docs/reports/earnings-and-payouts.md);
not approved.
