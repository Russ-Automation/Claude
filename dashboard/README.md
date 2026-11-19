# Task Command Center

Interactive dashboard for every open Reclaim task, grouped by hour type
(Acquisitions CRM, Working Hours / TvG, 4 Us Appliances, Personal).

- Live page: published as a private claude.ai artifact (link in the Claude session).
- `index.html`: the page. It reads from the artifact's own data store:
  - `tasks/<reclaimId>`: Reclaim fields + dashboard-only fields
    `focus` (starred for today), `pending` (`{status?, priority?, at}` change
    queued for Reclaim) and `myNote`.
  - `meta/sync`: `{syncedAt, source, openCount}`.
  - `agents/<key>`: `{order, name, status: planned|building|live|paused, job, schedule, lastRun, lastOutput}`.
- `tools/reclaim_to_docs.py`: turns the Make `all_closed` webhook dump into task docs.

## Sync rules (for the Task Sync agent)
1. Pull `{"mode":"all_closed"}` from the Get Tasks webhook.
2. Open tasks (NEW / SCHEDULED / IN_PROGRESS): `update` existing docs (never `set`,
   which would wipe `focus`, `pending`, `myNote`); `set` new ones.
3. Tasks no longer open: delete the doc.
4. Apply each `pending` change through the Update Task webhook, then clear `pending`.
5. Write `meta/sync.syncedAt`.
