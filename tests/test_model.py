"""Is the AI measured honestly, and does it work on clips it has never heard?"""
import numpy as np
import pytest
from sklearn.metrics import roc_auc_score
from core import audio as A, demo_data as D
from core.check import check_clip, repair_worked
from core.model import Baseline, MachineModel, pick_model


def fresh(machines, models, cause, severity=0.8, seed=2024, loud=1.0, n=1):
    """Check brand-new clips (a random seed never used for training or tuning)."""
    rng = np.random.default_rng(seed)
    out = []
    for code, m in machines.items():
        for _ in range(n):
            bg = D.hall_noise(m["hall"], 8, rng, loud).astype(np.float32)
            x = D.make_clip(code, m["kind"], m["hall"], 10, rng, cause, severity, loud)
            out.append(check_clip(models, x, code, m, bg)[1])
    return [r for r in out if r]


def test_auc_by_hand():
    # 1 of the 4 normal/abnormal pairs is the wrong way round -> AUC must be 0.75
    m = MachineModel._metrics(np.array([0.1, 0.8]), np.array([0.5, 3.0]))
    assert m["auc"] == pytest.approx(0.75)
    assert (m["detected"], m["false_alarms"]) == (1, 0)
    assert MachineModel._metrics(np.array([0.1, 0.2]), np.array([1.5, 3.0]))["auc"] == 1.0


def test_no_auc_without_abnormal_clips():
    assert "auc" not in MachineModel._metrics(np.array([0.1, 0.2]), np.array([]))


def test_three_sets_never_overlap(monkeypatch):
    """Follow every clip through training: each one may be used for one purpose only."""
    rng = np.random.default_rng(0)
    m = {"kind": "Fan", "hall": "Hall B"}
    normal = [D.make_clip("F20", "Fan", "Hall B", 4, rng) for _ in range(15)]
    model = MachineModel("t")
    seen = {"train": set(), "limits": set(), "test": set()}
    key = lambda c: float(np.abs(c["x"]).sum())
    stage = {"now": "train"}
    vec, fit, dist = model._vectors, model.fit, model.score_audio
    monkeypatch.setattr(model, "_vectors", lambda c, t: (seen[stage["now"]].add(key(c)), vec(c, t))[1])
    def progress(p, text):
        if text.startswith("Setting"): stage["now"] = "limits"
        if text.startswith("Testing"): stage["now"] = "test"
    metrics = fit({"F20": normal}, progress=progress)
    assert len(seen["train"]) == metrics["train_clips"] == 8
    assert len(seen["limits"]) == metrics["limit_clips"] == 4
    assert len(seen["test"]) == metrics["test_normal"] == 3
    assert not (seen["train"] & seen["limits"] or seen["train"] & seen["test"] or seen["limits"] & seen["test"])


def test_too_few_clips_is_refused():
    rng = np.random.default_rng(0)
    with pytest.raises(ValueError, match="at least 10"):
        MachineModel("t").fit({"F20": [D.make_clip("F20", "Fan", "Hall B", 4, rng) for _ in range(6)]})


def test_health_number_always_agrees_with_status():
    b = Baseline([1.0, 1.1, 0.9, 1.05], [{"impulse": 1, "wobble": 0}] * 4, None, None)
    last = 101
    for score in np.linspace(0, 6, 2000):
        h, s = b.health(score), b.status(score)
        assert 0 <= h <= last
        assert s == ("Healthy" if h > 60 else "Warning" if h > 30 else "Fault")
        last = h


def test_fewer_clips_give_wider_limits():
    st = {"impulse": 1, "wobble": 0}
    few, many = [1.0, 1.4, 1.2], [1.0, 1.4, 1.2] * 6
    assert Baseline(few, [st] * 3, None, None).margin > Baseline(many, [st] * 18, None, None).margin


def test_fresh_simulated_clips(machines, models):
    normal = fresh(machines, models, None, n=3)
    bad = [r for i, c in enumerate(D.CAUSES) for r in fresh(machines, models, c, seed=300 + i)]
    auc = roc_auc_score([0] * len(normal) + [1] * len(bad), [r["index"] for r in normal + bad])
    false_alarms = np.mean([r["status"] != "Healthy" for r in normal])
    detected = np.mean([r["status"] != "Healthy" for r in bad])
    print(f"\nSIMULATED, fresh clips: AUC {auc:.3f} | false alarms {false_alarms:.1%} of {len(normal)} "
          f"| detected {detected:.1%} of {len(bad)}")
    assert auc > 0.95 and false_alarms <= 0.05 and detected >= 0.9


@pytest.mark.parametrize("cause", D.CAUSES)
def test_likely_cause_hint(machines, models, cause):
    r = [x for x in fresh(machines, models, cause, seed=55) if x["status"] != "Healthy"]
    right = np.mean([x["cause"] == cause for x in r])
    print(f"\nhint {cause}: {right:.0%} of {len(r)}")
    assert right >= 0.8


def test_phone_distance_does_not_matter(machines, models):
    rng = np.random.default_rng(5)
    v = D.voice("P17", "Pump")
    x = D.machine_sound(v, 10, rng).astype(np.float32)
    score = [check_clip(models, g * x, "P17", machines["P17"], 1e-4 * rng.standard_normal(32000))[1]["index"]
             for g in (0.5, 1, 2)]
    assert max(score) - min(score) < 0.3


def test_each_machine_has_its_own_baseline_and_kind(machines, models):
    for code, m in machines.items():
        assert pick_model(models, code, m["kind"]).has_baseline(code)
    assert pick_model(models, "X99", "Pump").kind == "Pump"      # unknown pump -> pump model
    assert pick_model(models, "X99", "Printer") is None          # never a wrong kind


def test_real_recordings_beat_the_demo_model(models):
    real = MachineModel("my_fan", kind="Fan")
    real.baselines["F20"] = object()
    assert pick_model(models + [real], "F20", "Fan") is real


def test_repair_needs_a_before_recording():
    bad, good = {"index": 3.0, "status": "Fault"}, {"index": 0.1, "status": "Healthy"}
    assert repair_worked(bad, good) == (True, "verified")
    assert repair_worked(None, good) == (False, "no_before")
    assert repair_worked(good, good) == (False, "was_healthy")
    assert repair_worked(bad, {"index": 2.0, "status": "Fault"}) == (False, "still_abnormal")


def test_save_and_load(models, tmp_path, monkeypatch, machines):
    import core.model as M
    monkeypatch.setattr(M, "MODEL_DIR", str(tmp_path))
    m = next(m for m in models if m.kind == "Fan")
    m.save()
    c = A.clean_clip(D.make_clip("F20", "Fan", "Hall B", 5, np.random.default_rng(1)))
    assert M.MachineModel.load(m.name).judge(c, "F20")["score"] == pytest.approx(m.judge(c, "F20")["score"])
    (tmp_path / "broken.joblib").write_bytes(b"junk")
    assert M.MachineModel.load("broken") is None
