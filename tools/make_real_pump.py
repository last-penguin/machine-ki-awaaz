"""
Adds machine P21, "Pump 03 (real)": an AI trained on REAL pump recordings (DCASE 2020 Task 2, pump id_00),
so the demo can show real sounds, not only simulated ones.

  1. The AI learns from 300 normal clips of pump id_00 (train folder).
  2. It is then run on that pump's official test clips, which it has never heard.
  3. Three of those test clips become P21's demo buttons, chosen honestly:
     a normal clip it calls Healthy, a real fault it catches, and a real fault it MISSES.
     The middle (median) example of each group is used, not the best one.

Pump id_00 is used because its result (AUC 0.75 from one clip) is the same as the average of all four pumps.

Run:  .venv/bin/python tools/make_real_pump.py        (about 2 minutes, offline)
"""
import glob, json, os, shutil, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from sklearn.metrics import roc_auc_score
from core import state as S
from core.audio import load_audio
from core.check import check_clip
from core.model import MODEL_DIR, MachineModel

CODE, PUMP, N_TRAIN = "P21", "00", 300
SRC = os.path.join(ROOT, "real_data", "pump")
NAME = "real_pump_p21"


def main():
    rng = np.random.default_rng(0)
    train = sorted(glob.glob(os.path.join(SRC, "train", f"normal_id_{PUMP}_*.wav")))
    if not train:
        sys.exit("real_data/pump is missing.")
    pick = rng.choice(train, min(N_TRAIN, len(train)), replace=False)
    print(f"Learning from {len(pick)} real normal clips of pump id_{PUMP}...", flush=True)
    model = MachineModel(NAME, synthetic=False, kind="Pump")
    model.fit({CODE: [load_audio(f) for f in pick]})
    model.metrics["source"] = f"DCASE 2020 Task 2, pump id_{PUMP} (real recordings)"

    # judge the official test clips exactly the way the app does
    machine = {"kind": "Pump", "hall": "Utility"}
    rows = []
    for f in sorted(glob.glob(os.path.join(SRC, "test", f"*_id_{PUMP}_*.wav"))):
        _, r = check_clip([model], load_audio(f), CODE, machine, None)
        if r is not None:
            rows.append({"file": f, "fault": os.path.basename(f).startswith("anomaly"),
                         "status": r["status"], "health": r["health"], "index": r["index"], "score": r["score"]})
    y = [r["fault"] for r in rows]
    auc = roc_auc_score(y, [r["index"] for r in rows])
    caught = [r for r in rows if r["fault"] and r["status"] == "Fault"]
    missed = [r for r in rows if r["fault"] and r["status"] == "Healthy"]
    calm = [r for r in rows if not r["fault"] and r["status"] == "Healthy"]
    false = [r for r in rows if not r["fault"] and r["status"] == "Fault"]
    n_fault, n_normal = sum(y), len(y) - sum(y)
    flagged = lambda fault: sum(1 for r in rows if r["fault"] == fault and r["status"] != "Healthy")
    print(f"Test clips judged: {len(rows)}. AUC {auc:.3f}. Faults marked Fault: {len(caught)} of {n_fault}. "
          f"Normal clips marked Fault: {len(false)} of {n_normal}. Warning or Fault: faults {flagged(True)}, "
          f"normal {flagged(False)}.", flush=True)
    median = lambda group: sorted(group, key=lambda r: r["index"])[len(group) // 2]
    chosen = {"1_real_normal": median(calm), "2_real_fault": median(caught), "3_real_fault": median(missed)}

    model.metrics.update(real_test={"auc": round(auc, 3), "clips": len(rows), "faults": n_fault, "normal": n_normal,
                                    "faults_marked_fault": len(caught), "normal_marked_fault": len(false),
                                    "faults_flagged": flagged(True), "normal_flagged": flagged(False)})
    model.save()

    demo = os.path.join(S.DATA, "demo_clips", CODE)
    sample = os.path.join(ROOT, "Sample_Recordings", "Pump_03_REAL")
    for d in (demo, sample):
        shutil.rmtree(d, ignore_errors=True)
        os.makedirs(d)
    for key, r in chosen.items():
        shutil.copy(r["file"], os.path.join(demo, key + ".wav"))
        what = "normal" if not r["fault"] else ("fault_app_catches" if r["status"] == "Fault" else "fault_app_misses")
        shutil.copy(r["file"], os.path.join(sample, f"REAL_{key[0]}_{what}__{os.path.basename(r['file'])}"))
        print(f"  {key}: {os.path.basename(r['file'])} -> {r['status']} {r['health']}", flush=True)

    meta = {"code": CODE, "auc": round(auc, 3), "test_clips": len(rows), "faults": n_fault, "normal": n_normal,
            "faults_marked_fault": len(caught), "normal_marked_fault": len(false),
            "faults_flagged": flagged(True), "normal_flagged": flagged(False),
            "start": {k: chosen["1_real_normal"][k] for k in ("health", "status", "index", "score")},
            "clips": {k: {"file": os.path.basename(r["file"]), "status": r["status"], "health": r["health"]}
                      for k, r in chosen.items()}}
    with open(os.path.join(MODEL_DIR, f"{NAME}_meta.json"), "w") as fh:
        json.dump(meta, fh, indent=2)

    s = S.load()                                     # add P21 to the current factory too
    S.add_real_pump(s["machines"])
    S.save(s)
    print("Done. Machine P21 is ready.", flush=True)


if __name__ == "__main__":
    main()
