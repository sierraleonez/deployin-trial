# downtime-app-3 — Scenario C: a failed update

This is a tiny throwaway app for testing **deployin**. It has no dependencies
and only uses Node's built-in `http` module.

## What this scenario tests

You deploy a good version (**versi 1**), then deploy a new version
(**versi 2**) that is deliberately broken: it crashes the moment it starts.
The point is to check that deployin:

- keeps your **old version running** the whole time (your site never goes down),
- notices the new version can't start, marks the deploy **failed**,
- automatically **rolls back** to versi 1, and
- tells you about it **on the dashboard** (a failed update sends **no email**: emails are only for downtime, and your site never went down).

A third version (**versi 3**, a normal good update) is included to prove that
after a failed update you can still deploy again and move forward.

The folder contains:

| File | What it is |
| --- | --- |
| `server.js` | the live code (starts as versi 1) |
| `variants/v1/server.js` | good first version — says "versi 1" |
| `variants/v2/server.js` | **deliberately broken** update — crashes on boot |
| `variants/v3/server.js` | good follow-up update — says "versi 3" |
| `use.sh` | switches `server.js` to a variant: `./use.sh v1`, `v2` or `v3` |

Versi 1 and 3 answer `GET /` with `downtime-app-3 versi <N>` and
`GET /healthz` with `ok`. Versi 2 prints
`deliberate crash on boot for the failed-update test` and exits immediately.

## Steps

1. **Deploy versi 1.** Ask the AI agent to *"deploy the `downtime-app-3` folder
   to deployin"*. Wait for the deploy to finish and open the app's address in
   a browser. It must show:

   ```
   downtime-app-3 versi 1
   ```

2. **Keep the address open on a phone.** Keep it open and **refresh it every
   few seconds** while you do the next steps. You are the "real user" here.

3. **Prepare the broken update.** In a terminal, inside this folder, run:

   ```bash
   ./use.sh v2
   ```

   This replaces `server.js` with the crashing versi 2.

4. **Deploy again.** Ask the AI agent to *"deploy `downtime-app-3` to deployin
   again"* (same app as before, a new update).

5. **Watch the phone.** Keep refreshing. The address must **never go down**
   and must **keep showing `downtime-app-3 versi 1`** the entire time.

6. **Watch the dashboard.** Within a few minutes the new deploy
   should be marked **failed** with the message:

   > Versi barunya nggak mau jalan… versi lama masih jalan

   (The new version won't start… the old version is still running.)

   The app's **Versions** page should show an **automatic rollback** to
   versi 1.

7. **Deploy a good update afterwards.** Run:

   ```bash
   ./use.sh v3
   ```

   and ask the AI agent to deploy `downtime-app-3` again. This time the
   address should show `downtime-app-3 versi 3` — the app is not stuck.

8. (Optional) Reset the folder to versi 1: `./use.sh v1`.

## What to expect, and when

deployin's Bisnis plan checks each app **about once a minute**.

| Situation | Expected behaviour | Timing |
| --- | --- | --- |
| Normal update (v3) | Site shows the new version quickly after the deploy finishes | within a minute or two |
| Failed update (v2) | Old version keeps serving the whole time; deploy marked failed with the message above; Versions shows automatic rollback to versi 1 | **settled within about 6 minutes** |
| App is truly down (for reference) | Marked **down** only after **3 failed checks** in a row | about **3 minutes** |
| App comes back up (for reference) | Marked **back up** after **2 good checks** in a row | about **2 minutes** |
| Email | **None.** A failed update is not downtime, so no '…lagi mati' email should arrive. If one does, report it. | — |

Important: during the failed update the phone must **never** show an error and
must **never** show versi 2 — it keeps showing versi 1.

## What to report if something differs

Please tell the maintainers (with screenshots where possible):

- The **app address** you used, and the **time** you started the v2 deploy.
- What the **phone/browser** showed while the v2 deploy was in progress (any
  error page, any moment of versi 2, or any downtime — note the time).
- What the **dashboard** showed for the v2 deploy: status (failed / still
  deploying / succeeded), the message text, and when it appeared.
- What the **Versions** page showed: was there an automatic rollback? To which
  version? When?
- Whether any **email** arrived (none is expected; if one did, what it said).
- Anything from the deploy **logs** (especially anything that does *not*
  mention `deliberate crash on boot for the failed-update test`).
- Whether step 7 (deploying v3) worked and if the app showed versi 3.

Include the exact expected-vs-actual difference, so it is clear which part
(detection, rollback, messaging, email) needs fixing.
