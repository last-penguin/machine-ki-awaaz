"""
Honest test on REAL machine recordings (DCASE 2020 Task 2 development data, pumps).

These are real pumps recorded in real factories, with real factory noise mixed in.
The AI learns from the 'train' folder (normal sounds only). It is then judged on the
official 'test' folder, which it has never heard: normal pumps and pumps with real faults
(leaks, contamination, clogging and so on).

Run:  .venv/bin/python tools/real_test.py real_data/pump
Writes real_data/results_<machine>.json
"""
import glob, json, os, re, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sklearn.metrics import roc_auc_score
from core.audio import load_audio, clean_clip
from core.model import MachineModel

N_TRAIN = int(os.environ.get("N_TRAIN", 300))     # normal clips per pump used for learning
rng = np.random.default_rng(0)


def files(folder, label, mid):
    return sorted(glob.glob(os.path.join(folder, f"{label}_id_{mid}_*.wav")))


def pink(n, rng):
    """Pink noise (more energy at low pitch), a rough stand-in for extra hall noise."""
    f = np.fft.rfftfreq(n)
    s = (rng.standard_normal(len(f)) + 1j * rng.standard_normal(len(f))) / np.sqrt(np.maximum(f, 1 / n))
    y = np.fft.irfft(s, n)
    return (y / y.std()).astype(np.float32)


def louder(x, k, rng):
    """Add extra noise. k = extra noise loudness as a share of the clip's own loudness."""
    return x if k == 0 else (x + k * x.std() * pink(len(x), rng)).astype(np.float32)


def main(root):
    t0 = time.time()
    train_dir, test_dir = os.path.join(root, "train"), os.path.join(root, "test")
    ids = sorted({re.search(r"id_(\d+)", f).group(1) for f in glob.glob(os.path.join(train_dir, "*.wav"))})
    normal = {}
    for i in ids:
        fl = files(train_dir, "normal", i)
        normal[f"id_{i}"] = [load_audio(f) for f in rng.choice(fl, min(N_TRAIN, len(fl)), replace=False)]
    print(f"Loaded {sum(map(len, normal.values()))} normal training clips from {len(ids)} pumps "
          f"({time.time() - t0:.0f}s)", flush=True)
    model = MachineModel("real_pump_test", synthetic=False, kind="Pump")
    model.fit(normal, progress=lambda p, t: None)
    print(f"Trained ({time.time() - t0:.0f}s). Inner check: {model.metrics['false_alarms']} false alarms "
          f"of {model.metrics['test_normal']} held-out normal clips", flush=True)

    out = {"data": "DCASE 2020 Task 2 development set, pump (real recordings, real factory noise)",
           "train_clips_per_pump": N_TRAIN, "pumps": {}}
    for noise in (0.0, 0.5, 1.0):
        rows = {}
        for i in ids:
            code = f"id_{i}"
            idx = {}
            for label in ("normal", "anomaly"):
                v = []
                for f in files(test_dir, label, i):
                    c = clean_clip(louder(load_audio(f), noise, rng))
                    v.append(model.judge(c, code)["index"] if c["ok"] else np.nan)
                idx[label] = np.array(v)
            n, a = idx["normal"], idx["anomaly"]
            ok = ~np.isnan(n), ~np.isnan(a)
            y = np.r_[np.zeros(ok[0].sum()), np.ones(ok[1].sum())]
            s = np.r_[n[ok[0]], a[ok[1]]]

            def vote(v, k=3):
                """3 recordings of the same machine, decided by the middle one (median)."""
                v = v[~np.isnan(v)]
                g = rng.permutation(len(v))[: len(v) // k * k].reshape(-1, k)
                return np.median(v[g], axis=1)
            vn, va = vote(n), vote(a)
            rows[code] = {
                "normal_clips": int(len(n)), "faulty_clips": int(len(a)),
                "not_judged": int((~ok[0]).sum() + (~ok[1]).sum()),
                "auc": round(float(roc_auc_score(y, s)), 3),
                "faults_caught": int((a >= 1).sum()), "false_alarms": int((n >= 1).sum()),
                "vote3_faults_caught": [int((va >= 1).sum()), int(len(va))],
                "vote3_false_alarms": [int((vn >= 1).sum()), int(len(vn))],
                "vote3_auc": round(float(roc_auc_score(np.r_[np.zeros(len(vn)), np.ones(len(va))], np.r_[vn, va])), 3),
            }
            # Operating points: set the alarm line on HALF of the test clips (the "tune" half), then count
            # on the other half only, so the line is never judged on the clips that set it.
            for fa in (0.05, 0.10):
                for k, name in ((1, "one_clip"), (3, "three_clips_median")):
                    caught, alarms, total_a, total_n = 0, 0, 0, 0
                    for rep in range(20):                          # 20 random halvings, averaged
                        r2 = np.random.default_rng(rep)
                        nn, aa = r2.permutation(n[ok[0]]), r2.permutation(a[ok[1]])
                        tune_n, rep_n, rep_a = nn[: len(nn) // 2], nn[len(nn) // 2:], aa[len(aa) // 2:]
                        group = lambda v: np.median(v[: len(v) // k * k].reshape(-1, k), axis=1) if k > 1 else v
                        line = np.quantile(group(r2.permutation(tune_n)), 1 - fa)
                        g_n, g_a = group(rep_n), group(rep_a)
                        caught, alarms = caught + (g_a > line).sum(), alarms + (g_n > line).sum()
                        total_a, total_n = total_a + len(g_a), total_n + len(g_n)
                    rows[code][f"{name}_at_{int(fa * 100)}pct"] = {
                        "faults_caught": round(caught / total_a, 3), "false_alarms": round(alarms / total_n, 3)}
            print(noise, code, rows[code], flush=True)
        out["pumps" if noise == 0 else f"extra_noise_{noise}"] = rows
    json.dump(out, open(os.path.join(os.path.dirname(root), "results_pump.json"), "w"), indent=1)
    print(f"Done in {time.time() - t0:.0f}s")


if __name__ == "__main__":
    main(sys.argv[1])
