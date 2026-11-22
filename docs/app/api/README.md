# app/api/

REST clients. JavaScript, not TypeScript — **this is the untyped boundary**, so payload mistakes surface at
runtime rather than at build. Treat changes here with extra care, and consider converting the file you are
touching.

| File | Covers |
|---|---|
| `auth.js` | login, OTP |
| `registration.js` | licence, vehicle, bank onboarding |
| `session.js` | going online/offline, heartbeats |
| `orderFlow.js` | every step of the trip |
| `earnings.js` | earnings and incentives |
| `notifications.js` | the notification list |

`config/axiosConfig.js` holds the instance and the JWT interceptor.

## `earnings.js` — current surface

```js
getCurrentWeekEarnings()        // GET /deliveryRider/earnings/current-week
getTodayEarnings()              // GET /deliveryRider/earnings/today
getYesterdayEarnings()          // GET /deliveryRider/earnings/yesterday
getEarningsHistory(page, limit) // GET /deliveryRider/earnings/history
getRiderIncentives()            // GET /deliveryRider/incentives
getRiderWallet()                // GET /deliveryRider/wallet
```

**Fixed periods only — no date range.** The proposal is one
`GET /deliveryRider/earnings?from&to&groupBy&preset` endpoint replacing the first four, with presets
resolved **server-side** so the app never computes "last week" itself.
[reports/earnings-and-payouts.md §3](../../../../FF_api_web/docs/reports/earnings-and-payouts.md).

## Gotchas

- Every function logs and re-throws. Callers must handle rejection — several screens rely on
  `Promise.allSettled`.
- **Dates:** send ISO UTC instants or bare `YYYY-MM-DD` IST calendar dates. Never a device-local string.
- `BACKEND_URL` comes from `.env` through `app.config.ts`, defaulting to `https://api.theflashfits.com`.
