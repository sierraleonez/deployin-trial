# downtime-app-5 — Scenario E: the build passes, but the app dies on boot

This is a tiny throwaway app for testing **deployin**. It just uses Node's
built-in `http` module.

## What this scenario tests

Unlike `downtime-app-2` (syntax error: the **build** fails), this scenario's new
version **passes the build** (`node --check server.js` is happy) but **throws at
startup** and exits with code 1, so it never binds the port. The point is to
check that deployin:

- keeps your **old version running** the whole time (your site never goes down),
- notices the new version **crashes on boot** (it never answers), marks the
  deploy **failed**,
- automatically **rolls back** to versi 1, and
- tells you about it **on the dashboard**. A failed update sends no email: the
  site never went down.

A third version (**versi 3**, a normal good update) proves you can deploy
again afterwards.

The folder contains:

| File | What it is |
| --- | --- |
| `server.js` | the live code (starts as versi 1) |
| `variants/v1/server.js` | good first version — says "versi 1" |
| `variants/v2/server.js` | **deliberately broken** update — throws on boot, passes the build |
| `variants/v3/server.js` | good follow-up update — says "versi 3" |
| `use.sh` | switches `server.js` to a variant: `./use.sh v1`, `v2` or `v3` |

Versi 1 and 3 answer `GET /` with `downtime-app-5 versi <N>` and
`GET /healthz` with `ok`. Versi 2 prints
`deliberate throw on boot for the boot-failure test` and throws a
`TypeError`, exiting immediately.

## Steps

1. **Deploy versi 1.** Ask the AI agent to *"deploy the `downtime-app-5` folder
   to deployin"*. When it's online, open the address: it must show
   `downtime-app-5 versi 1`.

2. **Prepare the broken update.** In a terminal, inside this folder, run:

   ```bash
   ./use.sh v2
   ```

3. **Deploy again.** Ask the AI agent to *"deploy `downtime-app-5` to deployin
   again"*. The build succeeds, then the app dies on boot.

4. **Watch the dashboard.** Within a few minutes the new deploy should be marked
   **failed**, the old version keeps serving `downtime-app-5 versi 1`, and the
   Versions page shows an automatic rollback.

5. **Deploy a good update afterwards.** Run `./use.sh v3` and ask the AI agent
   to deploy again. The address should show `downtime-app-5 versi 3`.

6. (Optional) Reset the folder to versi 1: `./use.sh v1`.

## Note on the throwaway dependency

`package.json` lists `typescript` as an unused devDependency. It only exists so
`npm ci` creates a `node_modules` folder; deployin's Railpack builder expects one
after the install step and fails otherwise. Remove it once the app has a real
dependency or a Dockerfile.
