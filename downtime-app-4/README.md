# downtime-app-4 — Scenario D: an update that never answers

This is a tiny throwaway app for testing **deployin**. It has no dependencies
and only uses Node's built-in `http` module.

## What this scenario tests

This scenario is the *slower and sneakier* cousin of scenario C. You deploy a
good version (**versi 1**), then deploy a new version (**versi 2**) that is
deliberately broken in a different way: **it does not crash**. It stays alive,
but it ignores the port deployin gives it and listens somewhere else instead.
So the new version simply **never answers** on the address deployin checks.

The point is to check that deployin:

- keeps your **old version running** the whole time (your site never goes down),
- waits long enough for the new version to start (about **3 minutes**), then
  notices it **still isn't answering** (about **1 more minute**),
- marks the deploy **failed** and **rolls back** to versi 1, and
- tells you about it **on the dashboard** (a failed update sends **no email**: emails are only for downtime, and your site never went down).

A third version (**versi 3**, a normal good update) is included to prove that
after a failed update you can still deploy again and move forward.

The folder contains:

| File | What it is |
| --- | --- |
| `server.js` | the live code (starts as versi 1) |
| `variants/v1/server.js` | good first version — says "versi 1" |
| `variants/v2/server.js` | **deliberately broken** update — ignores `PORT`, listens on 9999, never crashes |
| `variants/v3/server.js` | good follow-up update — says "versi 3" |
| `use.sh` | switches `server.js` to a variant: `./use.sh v1`, `v2` or `v3` |

Versi 1 and 3 answer `GET /` with `downtime-app-4 versi <N>` and
`GET /healthz` with `ok`, on the port deployin provides. Versi 2 keeps running
but only answers on port **9999**, so nothing answers on the real address.

## Steps

1. **Deploy versi 1.** Ask the AI agent to *"deploy the `downtime-app-4` folder
   to deployin"*. Wait for the deploy to finish and open the app's address in
   a browser. It must show:

   ```
   downtime-app-4 versi 1
   ```

2. **Keep the address open on a phone.** Keep it open and **refresh it every
   few seconds** while you do the next steps. You are the "real user" here.

3. **Prepare the broken update.** In a terminal, inside this folder, run:

   ```bash
   ./use.sh v2
   ```

   This replaces `server.js` with the broken versi 2 (it never answers).

4. **Deploy again.** Ask the AI agent to *"deploy `downtime-app-4` to deployin
   again"* (same app as before, a new update).

5. **Watch the phone — patiently.** Keep refreshing. The address must **never
   go down** and must **keep showing `downtime-app-4 versi 1`** the entire
   time. This scenario takes a while: nothing "fails" at first, because the new
   version is still being given time to start.

6. **Watch the dashboard.** After a few minutes the new deploy
   should be marked **failed** with the message:

   > Versi barunya nggak mau jalan… versi lama masih jalan

   (The new version won't run… the old version is still running.)

   The app's **Versions** page should show an **automatic rollback** to
   versi 1.

7. **Deploy a good update afterwards.** Run:

   ```bash
   ./use.sh v3
   ```

   and ask the AI agent to deploy `downtime-app-4` again. This time the
   address should show `downtime-app-4 versi 3` — the app is not stuck.

8. (Optional) Reset the folder to versi 1: `./use.sh v1`.

## What to expect, and when

deployin's Bisnis plan checks each app **about once a minute**.

| Situation | Expected behaviour | Timing |
| --- | --- | --- |
| Failed update (v2) | Old version keeps serving the whole time; deploy marked failed with the message above; Versions shows automatic rollback to versi 1 | **~4–6 minutes**: ~3 minutes to let the new version start, then ~1 minute of it not answering, then the rest to settle |
| Normal update (v3) | Site shows the new version quickly after the deploy finishes | within a minute or two |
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
- How **long** it took for the v2 deploy to be marked failed. If it was much
  faster than ~4 minutes (before the new version had a chance to start) or much
  slower than ~6 minutes, tell us.
- What the **dashboard** showed for the v2 deploy: status (failed / still
  deploying / succeeded), the message text, and when it appeared.
- What the **Versions** page showed: was there an automatic rollback? To which
  version? When?
- Whether any **email** arrived (none is expected; if one did, what it said).
- Anything from the deploy **logs** (especially whether they mention that the
  new version was still running but not answering on the expected port).
- Whether step 7 (deploying v3) worked and if the app showed versi 3.

Include the exact expected-vs-actual difference, so it is clear which part
(detection, timeout, rollback, messaging, email) needs fixing.
