# FlashFits-Delivery-App documentation index

Docs mirror the code tree. **Update the doc in the same commit as the code.**

## Start here

| | |
|---|---|
| [../PRODUCT.md](../PRODUCT.md) | what a rider does, shift to settlement |
| [../DESIGN.md](../DESIGN.md) | the state machine, location, alerts, §6 known debt |
| [app/README.md](app/README.md) | **the order flow — read this before touching any trip screen** |
| [../AGENTS.md](../AGENTS.md) | rules for AI coding agents |
| [../VERIFY.md](../VERIFY.md) | post-build verification — on a real device, outdoors, screen locked |

## Code map

| Path | What | Doc |
|---|---|---|
| `app/` | routes = screens; `(orderFlow)/` is a state machine | [app/README.md](app/README.md) |
| `app/api/` | REST clients | [app/api/README.md](app/api/README.md) |
| `config/` | axios, socket | [config/README.md](config/README.md) |
| `hooks/` | location permission, push | [hooks/README.md](hooks/README.md) |
| `services/` | device readiness | [services/README.md](services/README.md) |
| `utils/` | the alarm, location updates | [utils/README.md](utils/README.md) |
| `components/` | shared UI | [components/README.md](components/README.md) |

## Cross-repo

| | |
|---|---|
| [../../FF_api_web/docs/ecosystem/README.md](../../FF_api_web/docs/ecosystem/README.md) | IST, money, identity, the order lifecycle |
| [../../FF_api_web/docs/ecosystem/PRINCIPLES.md](../../FF_api_web/docs/ecosystem/PRINCIPLES.md) | the ten non-negotiables, git hooks, the 3-strike rule |
| [../../FF_api_web/docs/ecosystem/TESTING.md](../../FF_api_web/docs/ecosystem/TESTING.md) | test stack and expectations |
| [../../FF_api_web/docs/reports/earnings-and-payouts.md](../../FF_api_web/docs/reports/earnings-and-payouts.md) | the earnings work |
| [../../FF_api_web/docs/security-findings.md](../../FF_api_web/docs/security-findings.md) | **read first** |
| [KNOWN-ISSUES.md](KNOWN-ISSUES.md) | problems that resisted three fix attempts |
