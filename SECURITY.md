# Security

This app is a static PWA. It does not send study data to a server.

- State is stored only in `localStorage` under `pmp-review:v1`.
- Incoming JSON is schema-checked. Prototype keys, unknown tabs, and invalid card ids are dropped.
- Production HTML sets a restrictive Content-Security-Policy. `connect-src` allows `ws:` / `wss:` for local Vite only.
- No analytics, no auth, no environment secrets.
