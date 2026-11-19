"""Convert a Reclaim `all_closed` webhook dump into dashboard task documents.

Usage: python3 -I reclaim_to_docs.py tasks.json out_dir
Writes out_dir/tasks/<id>.json (open tasks only) and out_dir/ids.txt.
Dashboard-only fields (focus, pending, myNote) are never written here, so a
sync must use `update` on existing docs to keep them.
"""
import json, os, sys

HOURS = {
    "0f52a533-38bc-4d46-aa26-badcce7796d4": "work",
    "e0269d9b-d93b-448e-9e25-994db3318ee9": "acq",
    "caa12933-64e6-484d-a40d-a0ff04dd0985": "4us",
    "6616fa6a-d760-4311-9db1-d4d810e9b2db": "personal",
}
OPEN = {"NEW", "SCHEDULED", "IN_PROGRESS"}

def to_doc(t):
    return {
        "title": (t.get("title") or "").strip(),
        "notes": (t.get("notes") or "").strip(),
        "priority": t.get("priority") or "P4",
        "status": t.get("status"),
        "hour": HOURS.get(t.get("timeSchemeId"), "other"),
        "due": t.get("due"),
        "snoozeUntil": t.get("snoozeUntil"),
        "chunksRequired": t.get("timeChunksRequired") or 0,
        "chunksSpent": t.get("timeChunksSpent") or 0,
        "chunksRemaining": t.get("timeChunksRemaining") or 0,
        "atRisk": bool(t.get("atRisk")),
        "onDeck": bool(t.get("onDeck")),
        "created": t.get("created"),
        "updated": t.get("updated"),
    }

def main(src, out):
    tasks = json.load(open(src))
    os.makedirs(os.path.join(out, "tasks"), exist_ok=True)
    ids = []
    for t in tasks:
        if t.get("deleted") or t.get("status") not in OPEN:
            continue
        tid = str(t["id"])
        with open(os.path.join(out, "tasks", tid + ".json"), "w") as f:
            json.dump(to_doc(t), f)
        ids.append(tid)
    open(os.path.join(out, "ids.txt"), "w").write("\n".join(ids))
    print(len(ids), "open tasks")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
