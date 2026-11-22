# services/

## `readinessService.ts`

Checks a rider's device is actually capable of working a shift **before** letting them go online: location
permission (including background), notification permission, and device state.

Paired with `components/HomeScreen/DeviceReadinessModal.tsx`, which explains what is missing and how to fix
it.

**This is the right place to add any new precondition.** Catching a missing permission here — on the home
screen, with time to fix it — is far better than discovering it when an order arrives, or worse, mid-trip at
a customer's door.

Worth adding if not present: a check for Android battery optimisation, which is the most common real-world
cause of missed alerts and frozen location.
