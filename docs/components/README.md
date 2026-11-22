# components/

| Folder | Components |
|---|---|
| `AuthScreen/` | `Login`, `OTPVerificationScreen` |
| `HomeScreen/` | `NavBarHomeScreen`, `DailyProgressCard`, `DeliveryStatusCard`, `OrderInProgressCard`, `DeviceReadinessModal` |
| `OrderFlowComponents/` | `OrderItemCard`, `ImagePreviewModal`, `AnimatedDots` |
| root | `AnimatedTabIcon` |

## Conventions

- `PascalCase.tsx`, one component per file. NativeWind for styling.
- A component that displays money takes a preformatted string or an integer-rupee number — it never computes.

## Gotchas

- **Design for hostile conditions:** bright sunlight, one hand, possibly gloves, a cheap phone, bad signal.
  High contrast and large touch targets are requirements here, not polish.
- **Every amount comes from the server.** `OrderItemCard` and the settlement UI display the server's
  `calculateFinalBilling` result recomputed against kept items — never a local sum of item prices.
- `react-native-reanimated` 4 with `react-native-worklets`: follow the current API, not the Reanimated 2
  patterns most examples show.
- `DeviceReadinessModal` is the place to surface a new precondition — see
  [../services/README.md](../services/README.md).
