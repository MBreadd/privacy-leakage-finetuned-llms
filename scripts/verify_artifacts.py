"""Verify archived experiment artifacts using only the Python standard library."""
from pathlib import Path
import csv
import hashlib
import json
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "results"
MANIFEST = json.loads((RESULTS / "data/manifest.json").read_text(encoding="utf-8"))
NOTEBOOK_SHA256 = "2cda64c02097b2493ef40320a653ec3de9faec5070d29db75165561c988c32d8"


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check(condition, label):
    if not condition:
        raise ValueError(f"Verification failed: {label}")
    print(f"OK: {label}")


check(sha256(ROOT / "Equipo12_Experimento_Drive.ipynb") == NOTEBOOK_SHA256,
      "original notebook SHA-256")
for dataset, meta in MANIFEST["datasets"].items():
    raw = ROOT / "data/raw" / meta["raw_file"]
    sample = RESULTS / "data/samples" / meta["sample_file"]
    check(sha256(raw) == meta["raw_sha256"], f"{dataset}: original data SHA-256")
    check(sha256(sample) == meta["sample_sha256"], f"{dataset}: sample SHA-256")
    with sample.open(encoding="utf-8", newline="") as file:
        records = list(csv.DictReader(file))
    check(Counter(row["member"] for row in records) == {"0": 250, "1": 250},
          f"{dataset}: balanced 500-record sample")
    check(len({row["source_row"] for row in records}) == 500,
          f"{dataset}: unique source rows")

with (RESULTS / "run_status.csv").open(encoding="utf-8", newline="") as file:
    runs = list(csv.DictReader(file))
check(len(runs) == 4 and len({(r["dataset"], r["model"]) for r in runs}) == 4,
      "four distinct model-dataset combinations")
count = 0
for run in runs:
    directory = RESULTS / run["path"]
    env = json.loads((directory / "environment.json").read_text(encoding="utf-8"))
    check(run["completed"].lower() == "true" and env["completed"] is True,
          f"{run['path']}: completed")
    check(env["sample_sha256"] == MANIFEST["datasets"][run["dataset"]]["sample_sha256"],
          f"{run['path']}: matching sample hash")
    with (directory / "record_metrics.csv").open(encoding="utf-8", newline="") as file:
        evaluations = Counter((row["epoch"], row["seed"]) for row in csv.DictReader(file))
    expected = {("0", "-1")} | {(str(epoch), str(seed)) for epoch in (1, 3, 8) for seed in (17, 29, 43)}
    check(set(evaluations) == expected and set(evaluations.values()) == {500},
          f"{run['path']}: ten evaluations of 500 records")
    count += sum(evaluations.values())
check(count == 20_000, "20,000 archived evaluation rows")
with (RESULTS / "summary_all_completed.csv").open(encoding="utf-8", newline="") as file:
    summary = list(csv.DictReader(file))
check(len(summary) == 96, "96 consolidated metric summaries")
print("All integrity checks passed. No model training was performed.")
