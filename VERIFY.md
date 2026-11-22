# VERIFY — FlashFits-Delivery-App (rider app)

**The protocol is defined once, for every repo and every agent, in
[../FF_api_web/docs/ecosystem/VERIFY.md](../FF_api_web/docs/ecosystem/VERIFY.md). Read it.**
This file lists the flows *this* repo participates in, and the checks specific to it.

> A green test suite proves the code does what the test says. It does not prove the feature works.
> Run this after a feature build, **even when all tests pass**.

## The short version

0. **Preconditions** — lint clean, typecheck clean, all tests green, the feature's own tests genuinely fail
   when the feature is reverted, docs updated in the same commit.
1. **Name the flows** the change touches — including the ones you did *not* change but which share code
   (`grep` the callers; that is where regressions live).
2. **Walk each one as the user** — fresh account, real UI, real device, small screen, whole journey.
3. **Run the standing checklist** from the hub file: empty states, first-time user, boundaries, offline,
   backgrounding, double-tap, back button, API 500, money formatting, IST dates, cross-role consistency,
   access control.
4. **Capture evidence** — a screenshot or a response body per flow. "It should work" is not evidence.
5. **Verdict** — PASS (record it in `verify/<date>-<feature>.md`), FAIL (fix, re-run from step 0), or
   BLOCKED (see below).

## Flows owned by this repo

| # | Flow |
|---|---|
| R1 | Register → licence + vehicle + bank → approved |
| R2 | Go online → device-readiness checks → receive an offer with the alarm |
| R3 | Accept inside the 15s window, **and** let one expire |
| R4 | Navigate to pickup → item + seal verification → pickup OTP |
| R5 | Navigate to customer → delivery OTP → start the trial |
| R6 | Trial timer → record keep/return → collect via QR, **and** via cash |
| R7 | Photograph returns → return to store → merchant handshake |
| R8 | Earnings: today → this week → custom range → incentive progress → cash-in-hand |
| R9 | Background location keeps updating while the app is backgrounded |

`app/(orderFlow)/` is a **state machine**. A change to one step can strand a rider mid-trip. Walk R3→R7 as
one continuous journey, never step by step in isolation.

The full catalogue, including the cross-role flows, is in the hub file. **X1 — the whole Try & Buy journey
across all four roles — is run before any release.**

## Checks specific to this repo

- [ ] **Real device, outdoors, screen locked.** A simulator cannot verify the four things riders actually
      depend on:
      - the order alert fires with the app backgrounded and the phone locked;
      - location keeps updating while backgrounded;
      - the OTP screens are readable in bright sunlight;
      - settlement shows the right collection amount after a **partial** keep/return.
- [ ] **The collection amount matches the server**, recomputed against kept items. The rider is handling
      someone else's money; an incorrect figure here is a cash discrepancy.
- [ ] **Interrupt mid-trip** — kill the app between any two steps and reopen. The rider must land back where
      they were with a way forward, never stranded.
- [ ] **OTPs are single-use.** Re-entering a used OTP is refused; the OTP is not cached locally.
- [ ] **Low battery / battery saver** — Android battery optimisation is the most common cause of a missed
      alert in the field. Check with it on.
- [ ] **Airplane mode mid-trip** → queued updates resend, nothing silently dropped.

## When something will not fix

Three genuine fix attempts on one specific failure and no further. Then: **stop**, revert the attempts,
record it in `docs/KNOWN-ISSUES.md` in the documented format, and tell the human the one decision or
credential that would unblock it.

A fourth attempt built on a wrong model of the problem is the one that breaks something adjacent.

## For non-Claude agents

Nothing here is Claude-specific. Claude Code has `/verify`; every other agent reads this file and the hub
file and executes the steps. If you have no device or browser, run what you can and report
**PARTIAL — manual device verification outstanding**, naming the flows a human must walk. Never report PASS
for a flow you could not execute.
