"""Run a reproducible milling example or inspect a dashboard run from the terminal."""

import argparse
import json
import tempfile
from pathlib import Path
from uuid import UUID, uuid4

from .schema import DEFAULT_CONTROLS
from .store import Store


def replay(store, run):
    store.create(run, warmup=False, seed=66)
    steps = [("normal", {})] * 3 + [("cooling", {"air_delta": 4, "rpm_delta": -270})] * 3
    steps += [("dropout", {"dropout": 100})]
    for index, (name, changes) in enumerate(steps, 1):
        store.append(run, str(index), name, DEFAULT_CONTROLS | changes)
    return store.release(run)


def print_run(store, snapshot, as_json):
    if as_json:
        print(json.dumps(snapshot, ensure_ascii=True, allow_nan=False))
        return
    run = snapshot["run"]["id"]
    print(f"Run {run} | baseline {snapshot['run']['model']}")
    print(
        "Batch  Scenario   Label source  Unedited risk  Mean risk  Output KS  Input flags  Quality flags"
    )
    for point in snapshot["history"]:
        batch = store.batch(run, point["seq"])
        unedited = batch.get("unedited_risk")
        paired = f"{unedited:.2%}" if unedited is not None else "unavailable"
        print(
            f"{batch['seq']:>5}  {batch['scenario']:<9}  {batch['origin']:<12}  {paired:>13}  "
            f"{batch['risk']:>8.2%}  {batch['output_drift']:>9.3f}  {batch['input_flags']:>11}  "
            f"{batch['quality_flags']:>13}"
        )
    for source, group in snapshot["cohorts"].items():
        print(
            f"{source.capitalize()} labels: {group['labelled']} rows, {group['positives']} failures, F1 {group['f1']}"
        )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group()
    action.add_argument(
        "--save", action="store_true", help="Save the example in dashboard Run history."
    )
    action.add_argument(
        "--show", type=UUID, metavar="RUN_ID", help="Read an existing dashboard run."
    )
    parser.add_argument(
        "--json", action="store_true", help="Print the same snapshot returned by the HTTP API."
    )
    args = parser.parse_args()
    if args.show or args.save:
        store = Store.open()
        run = str(args.show or uuid4())
        try:
            state = store.snapshot(run) if args.show else replay(store, run)
        except KeyError:
            parser.exit(1, f"Run {run} was not found in the configured database.\n")
        print_run(store, state, args.json)
        if not args.json:
            print(f"Open in dashboard: http://127.0.0.1:8765/?run={run}#monitor")
        return
    with tempfile.TemporaryDirectory() as folder:
        store = Store.open(Path(folder) / "demo.sqlite3")
        print_run(store, replay(store, str(UUID(int=66))), args.json)


if __name__ == "__main__":
    main()
