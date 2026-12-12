# downtime-app-1 — Scenario A: downtime while online

A tiny throwaway app (Node, no dependencies) for testing **deployin's downtime
detection**. The app keeps running, but you can make its home page answer with
an error on demand, which is what deployin's uptime check should notice.

| Address | What it does |
| --- | --- |
| `/` | `downtime-app-1 versi 1` — or **error 500** while broken |
| `/break` | breaks the home page (answers `broken`) |
| `/fix` | fixes it again (answers `fixed`) |
| `/healthz` | always `ok` |

The container stays healthy the whole time, so Docker doesn't restart it. Only
deployin's uptime check (inside + outside) sees the 500. That's the point.

## Before you start

- Use a **Bisnis** account: Bisnis apps are checked **every minute**. A free app
  is checked every 5 minutes, so every wait below becomes ~5× longer.
- On the app's page in the dashboard, make sure **downtime emails are ON**
  (the switch under "Gangguan terakhir" / "Online …% dalam 30 hari terakhir").
- Your account allows 1 app: delete other test apps first.

## Steps

1. Ask your AI agent: *"deploy the `downtime-app-1` folder to deployin"*.
   Open the address it gives you: it must show `downtime-app-1 versi 1`.
2. Note the time, then open **`<address>/break`**. Reload `<address>`: it shows `error`.
3. **Wait ~3 minutes** (3 failed checks in a row). Expect:
   - an email **"downtime-app-1 lagi mati"** (check spam too),
   - the dashboard shows the app as **down**, cause **error 500**.
4. Open **`<address>/fix`**. Reload `<address>`: `versi 1` again.
5. **Wait ~2 minutes** (2 good checks in a row). Expect:
   - an email **"downtime-app-1 udah nyala lagi"** with how long it was down,
   - the app page lists the incident with its duration, and the uptime line
     drops a little below 100%.
6. Optional: `./use.sh v3` and deploy again → the address shows `versi 3`.
   (v2 is unused in this scenario.) `./use.sh v1` resets the folder.

## Report if

- no "lagi mati" email after ~5 minutes, or no "udah nyala lagi" after `/fix`;
- the dashboard never shows it down, or shows a different cause than error 500;
- it says "gangguan di sisi deployin" (that means our side, not your app);
- the incident stays open after `/fix`.

Include the times you opened `/break` and `/fix`, and screenshots.
