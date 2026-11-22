# utils/

Two files, both critical-path.

## `alertManager.js` — the order alarm

Looping `expo-av` audio at full volume plus a repeating vibration pattern, started when an offer arrives and
stopped on accept, decline or timeout.

**What to know before changing it:**

- **`staysActiveInBackground: true` does not deliver what it reads like.** On iOS the OS suspends a
  backgrounded app and the audio stops; Apple also rejects the `audio` background mode when used for
  alerting rather than media. On Android it survives only as long as the process — no foreground service is
  declared.
- So the reliable backgrounded path is the **high-priority push with a custom sound**, not this looping
  audio. Treat `alertManager` as the foreground alarm and push as the backgrounded one.
- `expo-av` is **deprecated** in SDK 54 in favour of `expo-audio`.
- It falls back to a **remote CDN sound** if the bundled asset fails to load — meaning a network failure can
  turn into a silent alert. Prefer failing loudly to failing quietly here.
- `isAlerting` is module-level state. A path that starts the alarm without stopping it leaves the rider with
  audio they cannot silence.

**Verify on a real device, locked, with battery saver on.** A simulator proves nothing about this file.

## `updateLocation.js` — background GPS

Posts the rider's position while a trip is active, registered as an `expo-task-manager` task.

- **Never silently drop an update.** A dropped update means a customer watching a frozen map. Log and retry.
- Battery and permission state are checked by `services/readinessService.ts` before a rider goes online —
  add any new precondition there, not here.
- Android battery optimisation is the most common real-world cause of both a frozen map and a missed alert.
