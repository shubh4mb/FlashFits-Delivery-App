# config/

| File | What |
|---|---|
| `axiosConfig.js` | the axios instance: `BACKEND_URL`, JWT interceptor (token from `expo-secure-store`) |
| `socketConfig.js` | the socket.io client |

## Gotchas

- `BACKEND_URL` comes from `.env` via `app.config.ts` (`dotenv/config` + `babel-plugin-inline-dotenv`),
  defaulting to `https://api.theflashfits.com`. **`.env` is committed to this repo** — check it for secrets;
  the pre-commit hook blocks future ones.
- **`socketConfig.js` connects with `role=deliveryRider` and the rider id in the handshake query.**
  Server-side this is **unauthenticated** —
  [security-findings.md](../../../FF_api_web/docs/security-findings.md) S1. When the backend adds handshake
  auth, pass the JWT in `auth` instead. That change lands across all five clients together.
- Both files are JavaScript in an otherwise TypeScript codebase.
