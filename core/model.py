"""
The AI learns what NORMAL sounds like, from normal recordings only. Two methods are trained:

1. Sound fingerprint (decides the status). For every machine we measure, in each of 64 frequency
   bands, how loud it usually is, how much that loudness varies and how fast it changes. A new clip
   is compared with that fingerprint, taking into account which measures normally move together
   (Mahalanobis distance with Ledoit-Wolf shrinkage, so it works with only 10-25 recordings).
   On REAL pump recordings (DCASE 2020) this beat the autoencoder at every amount of training data
   we tried: see tools/real_test.py and real_data/results_pump.json.

2. Autoencoder (kept for comparison, shown on the Train AI page):

Analogy: a student copies a picture they have seen 1,000 times. For a familiar
picture the copy is almost perfect. For a strange picture the copy is bad.
The size of the copying mistake (reconstruction error) = how abnormal the sound is.

The mistake is measured separately in each of 64 frequency bands and compared with the
mistake this machine USUALLY gives in that band. Otherwise a whine in one narrow band
would be hidden by the other 63. (The DCASE machine-sound challenge baseline uses the same idea.)
Two rhythm measures (spikiness, loudness swing) are added, because a spectrogram
is too slow to see shaft-speed wobble.

We only need NORMAL recordings to train - no need to break machines on purpose.

Three separate sets of clips, never mixed:
  train  (60%)  the autoencoder learns from these
  limits (20%)  normal clips it has never seen: they set the warning and fault lines
  test   (20%)  normal clips used for nothing else, plus all the faulty clips: AUC
Every machine has its own limits (its "baseline"), because no two machines sound the same.
"""
import os
import glob
import json
import warnings
import numpy as np
import joblib
from scipy.stats import t as student_t
from sklearn.neural_network import MLPRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.covariance import LedoitWolf
from sklearn.metrics import roc_auc_score, roc_curve

from .audio import load_audio, log_mel, level_normalise, sound_stats, mel_center_freqs, clean_clip

FORMAT = 4             # raise this when saved models from older code can no longer be used
CONTEXT = 5            # stack 5 neighbouring frames -> captures short patterns
MAX_TRAIN_VECTORS = 20000
FALSE_ALARM = 0.005    # the warning line aims at about 1 false alarm in 200 normal checks
FAULT_INDEX = 2.0      # fault = twice as far from normal as the warning line
MIN_NORMAL = 10
RHYTHM_WEIGHT = 0.5
NOISE_AUGMENT = (0.5, 2.0)   # louder-hall copies: extra noise, as a multiple of the recorded background
MODEL_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "models")


def clip_mel(x):
    return level_normalise(log_mel(x))               # (64, T)


def clip_vectors(M):
    """Turn one clip's mel picture into many feature vectors (frames x (64*5))."""
    T = M.shape[1] - CONTEXT + 1
    if T <= 0:
        return np.empty((0, M.shape[0] * CONTEXT), dtype=np.float32)
    V = np.stack([M[:, i:i + T] for i in range(CONTEXT)], axis=0)   # (C,64,T)
    return V.transpose(2, 0, 1).reshape(T, -1).astype(np.float32)


def list_wavs(folder):
    return sorted(glob.glob(os.path.join(glob.escape(folder), "**", "*.wav"), recursive=True))


def wilson(k, n):
    """95% range for a percentage measured on only n clips (honest with small tests)."""
    if n == 0:
        return (0.0, 100.0)
    z, p = 1.96, k / n
    c, h = p + z * z / (2 * n), z * np.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return (float(100 * max(0, (c - h) / (1 + z * z / n))), float(100 * min(1, (c + h) / (1 + z * z / n))))


def fp_vector(clean, typical=None):
    """The numbers that make up a sound fingerprint, twice: (with hidden bands as NaN, as recorded).
    Bands hidden by hall noise are NaN = ignored. The 'as recorded' copy is the sound before the hall
    noise was subtracted; it is used only where training never heard the machine (see Fingerprint)."""
    def numbers(x):
        M = clip_mel(x)
        return np.r_[M.mean(axis=1), M.std(axis=1), np.abs(np.diff(M, axis=1)).mean(axis=1)]
    v = numbers(clean["x"])
    v[np.tile(~clean["audible"], 3)] = np.nan
    s = sound_stats(clean["x"])
    tail = [s["impulse"], 10 * s["wobble"]]
    raw = numbers(clean["evidence"]) if clean.get("evidence") is not None and clean.get("background_used") else np.nan_to_num(v)
    return np.r_[v, tail], np.r_[raw, tail]


class Fingerprint:
    """What one machine's normal sound looks like, as numbers, and how they normally vary together."""

    def __init__(self, pairs):
        V = np.asarray([p[0] for p in pairs], dtype=float)
        R = np.asarray([p[1] for p in pairs], dtype=float)
        self.raw_mu, self.raw_sd = R.mean(axis=0), np.maximum(R.std(axis=0), 0.5)
        with np.errstate(all="ignore"), warnings.catch_warnings():
            warnings.simplefilter("ignore")              # a band hidden in every clip is simply ignored
            self.mu = np.nan_to_num(np.nanmean(V, axis=0))
            self.sd = np.maximum(np.nan_to_num(np.nanstd(V, axis=0)), 0.5)
        # a band the hall hid in most training clips was never really learned: never judge it
        self.known = np.mean(~np.isnan(V), axis=0) >= 0.5
        Z = np.nan_to_num((V - self.mu) / self.sd)
        self.lw = LedoitWolf().fit(Z)

    def distance(self, pair):
        v, raw = pair
        z = np.nan_to_num((np.asarray(v, dtype=float) - self.mu) / self.sd)   # hidden = "as usual"
        # Where training never heard the machine (hall too loud), only one thing can be judged:
        # is that band now clearly LOUDER than machine + hall together were then? (a new whine).
        # A quieter hall today makes it softer, never louder, so it cannot cause an alarm.
        new = ~self.known
        z[new] = np.maximum((np.asarray(raw, dtype=float)[new] - self.raw_mu[new]) / self.raw_sd[new] - 3, 0)
        return float(np.sqrt(self.lw.mahalanobis(z[None])[0] / len(z)))


class Baseline:
    """What is normal for ONE machine: its typical score, its limits, its sound fingerprint."""

    def __init__(self, scores, stats, usual, typical):
        self.usual = usual            # usual autoencoder error pattern, from this machine's training clips
        self.typical = typical        # average spectrum, from the same clips
        s = np.asarray(scores, dtype=float)
        self.n = len(s)
        self.mean = float(s.mean())
        # Student-t margin: with few clips we are less sure, so the margin is automatically wider
        k = student_t.ppf(1 - FALSE_ALARM, self.n - 1) * np.sqrt(1 + 1 / self.n)
        self.margin = float(max(k * s.std(ddof=1), 0.25 * self.mean))
        self.warn_th = self.mean + self.margin
        self.fault_th = self.mean + FAULT_INDEX * self.margin
        self.ref = {}
        for key, floor in (("impulse", 0.08), ("wobble", 0.01)):
            v = np.array([st[key] for st in stats])
            self.ref[key] = v.mean(axis=0)
            self.ref[key + "_sd"] = np.maximum(v.std(axis=0, ddof=1), floor)

    def index(self, score):
        """0 = typical normal, 1 = warning line, 2 = fault line. Comparable between machines."""
        return float((score - self.mean) / self.margin)

    def status(self, score):
        i = self.index(score)
        return "Fault" if i >= FAULT_INDEX else "Warning" if i >= 1 else "Healthy"

    def health(self, score):
        """Anomaly index -> easy 0-100 number. Normal 95, warning line 60, fault line 30."""
        h = int(round(float(np.interp(self.index(score), [-1, 0, 1, FAULT_INDEX, 6], [100, 95, 60, 30, 0]))))
        # rounding must never show a number that disagrees with the status
        return {"Healthy": max(h, 61), "Warning": min(max(h, 31), 60), "Fault": min(h, 30)}[self.status(score)]


class MachineModel:
    def __init__(self, name, synthetic=False, kind=None):
        self.name, self.synthetic, self.kind = name, synthetic, kind
        self.format = FORMAT
        self.scaler = StandardScaler()
        self.ae = MLPRegressor(hidden_layer_sizes=(128, 32, 128), activation="relu", max_iter=30,
                               early_stopping=True, n_iter_no_change=4, random_state=0,
                               batch_size=256, learning_rate_init=1e-3)
        self.baselines = {}           # machine code -> Baseline
        self.fingerprints = {}        # machine code -> Fingerprint (decides the status)
        self.ae_limits = {}           # machine code -> (mean, sd) of autoencoder scores on limit clips
        self.background = {}          # machine code -> background clip used in training
        self.metrics = {}

    # ------------------------------------------------ scoring
    def _vectors(self, clean, typical):
        """Bands hidden by hall noise are filled with this machine's typical value, so that
        a louder hall does not look like a fault."""
        M = clip_mel(clean["x"])
        hidden = ~clean["audible"]
        M[hidden] = typical[hidden, None]
        return clip_vectors(M)

    def _pattern(self, clean, typical):
        """One clip -> autoencoder error per band (size and direction) + two rhythm measures.
        Hidden bands become NaN = 'cannot tell', and are left out of the score."""
        Z = self.scaler.transform(self._vectors(clean, typical))
        E = (Z - self.ae.predict(Z)).reshape(len(Z), CONTEXT, -1)
        size, direction = np.log((E ** 2).mean(axis=(0, 1)) + 1e-6), E.mean(axis=(0, 1))
        size[~clean["audible"]] = direction[~clean["audible"]] = np.nan
        s = sound_stats(clean["x"])
        return np.r_[size, direction, s["impulse"], s["wobble"]]

    def _distance(self, pattern, usual):
        """How unusual the error pattern is: average squared distance in 'usual variation' units."""
        z2 = np.minimum(((pattern - usual) / self.spread) ** 2, 400)
        bands = z2[:128][~np.isnan(z2[:128])]
        return float(np.sqrt((2 * bands.mean() + RHYTHM_WEIGHT * z2[128:].mean()) / (2 + RHYTHM_WEIGHT)))

    def score_audio(self, clean, code=None):
        """clean = the result of audio.clean_clip. Distance from this machine's sound fingerprint."""
        b = self.baseline(code)
        return self.fingerprints.get(code, self.general_fp).distance(fp_vector(clean, b.typical))

    def ae_score(self, clean, code=None):
        """The autoencoder's opinion, for comparison only."""
        b = self.baseline(code)
        return self._distance(self._pattern(clean, b.typical), b.usual)

    def ae_index(self, clean, code=None):
        mean, sd = self.ae_limits.get(code, self.ae_limits.get(None, (0.0, 1.0)))
        return (self.ae_score(clean, code) - mean) / sd

    def has_baseline(self, code):
        return code in self.baselines

    def baseline(self, code=None):
        return self.baselines.get(code, self.general)

    def judge(self, clean, code=None):
        """Everything the screens need to know about one clip cleaned by audio.clean_clip."""
        b = self.baseline(code)
        score = self.score_audio(clean, code)
        status = b.status(score)
        cause, evidence = self.likely_cause(clean, code)
        return {"score": score, "index": b.index(score), "status": status, "health": b.health(score),
                "cause": cause if status != "Healthy" else None, "evidence": evidence,
                "own_baseline": self.has_baseline(code), "synthetic": self.synthetic, "model": self.name,
                "diff": self._diff(clean, b)}

    @staticmethod
    def _diff(clean, b):
        """dB change per band compared with this machine's normal sound (0 where the hall hides it)."""
        d = clip_mel(clean["x"]).mean(axis=1) - b.typical
        return np.where(clean["audible"], d, 0.0)

    def likely_cause(self, clean, code=None):
        """Rule-based HINT, not a trained classifier (that is future work: it needs labelled faults).
        The rules were set on simulated faults only.
          bearing   = ONE new narrow whine above 2 kHz
          rubbing   = MANY high bands rise together (scraping)
          imbalance = high bands unchanged, but loudness swings at shaft speed
        Strength 1.0 or more = worth mentioning."""
        b, s = self.baseline(code), sound_stats(clean["x"])
        d = self._diff(clean, b)[mel_center_freqs() > 2000]
        i = int(d.argmax())
        peak = max(float(d[i]), 0.0)
        elsewhere = max(float(d[np.abs(np.arange(len(d)) - i) > 3].max()), 0.0)
        narrow = peak > 0 and elsewhere < 0.4 * peak
        swing = max((s["wobble"] - b.ref["wobble"]) / (4 * b.ref["wobble_sd"]),
                    (s["impulse"] - b.ref["impulse"]) / (3 * b.ref["impulse_sd"]), 0.0)
        evid = {"bearing": peak / 2.5 if narrow else 0.0,
                "rubbing": 0.0 if narrow else elsewhere / 2.5,
                "imbalance": float(swing) if peak < 2.5 else 0.0}
        best = max(evid, key=evid.get)
        return (best if evid[best] >= 1.0 else "general"), evid

    # ------------------------------------------------ training
    def _clean(self, clip, code):
        x = load_audio(clip) if isinstance(clip, str) else clip
        c = clean_clip(x, self.background.get(code))
        return c if c["ok"] else None

    def _louder_hall(self, clean, code, rng):
        """The same clip as it would sound in a louder hall (uses this machine's background clip)."""
        bg, x = self.background[code], clean["evidence"]
        extra = rng.uniform(*NOISE_AUGMENT)
        shift = rng.integers(len(bg))
        noisy = x + extra * np.resize(np.roll(bg, shift), len(x))
        c = clean_clip(noisy.astype(np.float32), bg * np.sqrt(1 + extra ** 2), privacy=False)
        return c if c["ok"] else None

    def _with_noisy_copies(self, sets, rng):
        """Add one louder-hall copy of every clip. Done AFTER splitting, so a clip and its copy
        always stay in the same set."""
        out = {}
        for code, clips in sets.items():
            extra = [self._louder_hall(c, code, rng) for c in clips] if code in self.background else []
            out[code] = clips + [c for c in extra if c is not None]
        return out

    def fit(self, normal, abnormal=None, background=None, progress=None):
        """
        normal     {machine code: [clips]}   clip = file path or sound array
        abnormal   {machine code: [clips or (cause, clip)]}  only ever used for TESTING
        background {machine code: sound with the machine off}
        """
        say = progress or (lambda p, t: None)
        abnormal = abnormal or {}
        self.background = {c: b for c, b in (background or {}).items() if b is not None}
        rng = np.random.default_rng(0)
        train, limits, test, skipped = {}, {}, [], 0

        # 1. clean, then split. Every clip goes to exactly one set.
        for i, (code, clips) in enumerate(normal.items()):
            say(0.3 * i / len(normal), f"Listening to normal clips ({code})...")
            clean = [self._clean(c, code) for c in clips]
            good = [c for c in clean if c is not None]
            skipped += len(clean) - len(good)
            if len(good) < MIN_NORMAL:
                raise ValueError(f"{code}: need at least {MIN_NORMAL} good normal clips, found {len(good)}"
                                 + (f" ({len(clean) - len(good)} were too short, too quiet or had talking)"
                                    if len(good) < len(clean) else ""))
            order = rng.permutation(len(good))
            n_test = max(2, round(0.2 * len(good)))
            n_lim = max(4, round(0.2 * len(good)))
            test += [(code, good[j]) for j in order[:n_test]]
            limits[code] = [good[j] for j in order[n_test:n_test + n_lim]]
            train[code] = [good[j] for j in order[n_test + n_lim:]]

        n_train, n_limits = (sum(map(len, s.values())) for s in (train, limits))
        train, limits = self._with_noisy_copies(train, rng), self._with_noisy_copies(limits, rng)

        # 2. autoencoder: train clips only
        typical = {code: np.mean([clip_mel(c["x"]).mean(axis=1) for c in clips], axis=0) for code, clips in train.items()}
        X = np.concatenate([self._vectors(c, typical[code]) for code, clips in train.items() for c in clips])
        if len(X) > MAX_TRAIN_VECTORS:
            X = X[rng.choice(len(X), MAX_TRAIN_VECTORS, replace=False)]
        say(0.35, f"Training the autoencoder on {len(X):,} sound frames...")
        Xs = self.scaler.fit_transform(X)
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")          # "max_iter reached" is fine here
            self.ae.fit(Xs, Xs)

        # the error pattern each machine usually gives, and how much it normally varies
        pat = {code: np.array([self._pattern(c, typical[code]) for c in clips]) for code, clips in train.items()}
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")          # a band hidden in every clip stays NaN = ignored
            usual = {code: np.nanmean(p, axis=0) for code, p in pat.items()}
            dev = np.concatenate([(p - usual[code]) * np.sqrt(len(p) / (len(p) - 1)) for code, p in pat.items()])
            sd = np.sqrt(np.nanmean(dev ** 2, axis=0))
            floor = np.r_[np.full(128, 0.5 * np.nanmedian(sd[:128])), 0.05, 0.005]
            self.spread = np.where(np.isnan(sd), np.nan, np.maximum(sd, floor))
            mid, mid_typ = np.nanmean(list(usual.values()), axis=0), np.mean(list(typical.values()), axis=0)

        # sound fingerprints: train clips only
        fpv = {code: [fp_vector(c, typical[code]) for c in clips] for code, clips in train.items()}
        self.fingerprints = {code: Fingerprint(v) for code, v in fpv.items()}
        self.general_fp = Fingerprint([v for vs in fpv.values() for v in vs])

        # 3. warning and fault lines: limit clips only
        say(0.75, "Setting the warning and fault lines...")
        all_stats, all_ae = [], []
        for code, clips in limits.items():
            sc = [self.fingerprints[code].distance(fp_vector(c, typical[code])) for c in clips]
            st = [sound_stats(c["x"]) for c in clips]
            self.baselines[code] = Baseline(sc, st, usual[code], typical[code])
            ae = [self._distance(self._pattern(c, typical[code]), usual[code]) for c in clips]
            self.ae_limits[code] = (float(np.mean(ae)), float(max(np.std(ae, ddof=1), 1e-6)))
            all_stats, all_ae = all_stats + st, all_ae + ae
        # fallback for a machine with no baseline of its own: the average machine, wider limits
        all_scores = [self.general_fp.distance(fp_vector(c, mid_typ)) for clips in limits.values() for c in clips]
        self.general = Baseline(all_scores, all_stats, mid, mid_typ)
        self.ae_limits[None] = (float(np.mean(all_ae)), float(max(np.std(all_ae, ddof=1), 1e-6)))

        # 4. honest test: clips not used in steps 2 and 3
        say(0.85, "Testing on clips the AI has never heard...")
        n_idx = [self.baseline(c).index(self.score_audio(x, c)) for c, x in test]
        n_ae = [self.ae_index(x, c) for c, x in test]
        a_idx, a_ae, hint_ok, hint_n = [], [], 0, 0
        for code, clips in abnormal.items():
            for item in clips:
                truth, clip = item if isinstance(item, tuple) else (None, item)
                x = self._clean(clip, code)
                if x is None:
                    skipped += 1
                    continue
                idx = self.baseline(code).index(self.score_audio(x, code))
                a_idx.append(idx)
                a_ae.append(self.ae_index(x, code))
                if truth and idx >= 1:
                    hint_n += 1
                    hint_ok += self.likely_cause(x, code)[0] == truth
        self.metrics = self._metrics(np.array(n_idx), np.array(a_idx))
        if a_ae:                                 # the autoencoder on the very same test clips
            self.metrics["ae_auc"] = float(roc_auc_score(np.r_[np.zeros(len(n_ae)), np.ones(len(a_ae))], np.r_[n_ae, a_ae]))
        self.metrics.update(synthetic=self.synthetic, machines=list(normal), train_clips=n_train,
                            limit_clips=n_limits, skipped_clips=skipped,
                            background_used=bool(self.background), hint_correct=hint_ok, hint_total=hint_n)
        say(1.0, "Done")
        return self.metrics

    @staticmethod
    def _metrics(n_idx, a_idx):
        """All numbers come from the test set. Index 1 = warning line, 2 = fault line."""
        fa = int((n_idx >= 1).sum())
        m = {"test_normal": len(n_idx), "test_abnormal": len(a_idx), "normal_index": n_idx.tolist(),
             "abnormal_index": a_idx.tolist(), "false_alarms": fa,
             "false_alarm_pct": 100 * fa / len(n_idx), "false_alarm_range": wilson(fa, len(n_idx))}
        if len(a_idx):
            hit = int((a_idx >= 1).sum())
            y = np.r_[np.zeros(len(n_idx)), np.ones(len(a_idx))]
            s = np.r_[n_idx, a_idx]
            fpr, tpr, _ = roc_curve(y, s)
            m.update(auc=float(roc_auc_score(y, s)), roc_fpr=fpr.tolist(), roc_tpr=tpr.tolist(),
                     detected=hit, detected_pct=100 * hit / len(a_idx), detected_range=wilson(hit, len(a_idx)))
        return m

    # ------------------------------------------------ save / load
    def save(self):
        os.makedirs(MODEL_DIR, exist_ok=True)
        path = os.path.join(MODEL_DIR, f"{self.name}.joblib")
        joblib.dump(self, path + ".tmp")
        os.replace(path + ".tmp", path)
        with open(os.path.join(MODEL_DIR, f"{self.name}_metrics.json"), "w") as fh:
            json.dump(self.metrics, fh, indent=2)
        return path

    @staticmethod
    def load(name):
        """None if missing, or if it was saved by an older version of the app."""
        path = os.path.join(MODEL_DIR, f"{name}.joblib")
        try:
            m = joblib.load(path)
            return m if getattr(m, "format", 0) == FORMAT else None
        except Exception:
            return None

    @staticmethod
    def available():
        return sorted(os.path.basename(p)[:-7] for p in glob.glob(os.path.join(MODEL_DIR, "*.joblib")))


def pick_model(models, code, kind):
    """Which model should judge this machine?
    1. one trained on real recordings of this exact machine   2. a demo model that knows this machine
    3. a demo model for the same kind of machine.  Never a model of a different kind of machine."""
    own = [m for m in models if m.has_baseline(code)]
    same_kind = [m for m in models if kind and m.kind == kind]
    for group in (own, same_kind):
        if group:
            return min(group, key=lambda m: m.synthetic)
    return None


def train_demo_models(machines, progress=None, save=True):
    """One simulated model per KIND of machine, with a separate baseline for every machine."""
    from .demo_data import training_set
    say = progress or (lambda p, t: None)
    kinds = sorted({m["kind"] for m in machines.values()})
    out = []
    for i, kind in enumerate(kinds):
        group = {c: m for c, m in machines.items() if m["kind"] == kind}
        say(i / len(kinds), f"Simulating {kind} sounds...")
        # few machines of a kind -> more clips each, so there is still enough to learn from
        normal, abnormal, bg = training_set(group, n_normal=12 if len(group) > 4 else 30,
                                            n_abnormal=3 if len(group) > 4 else 12, seed=i)
        model = MachineModel(f"demo_{kind.lower()}", synthetic=True, kind=kind)
        model.fit(normal, abnormal, bg,
                  progress=lambda p, t, i=i, k=kind: say((i + p) / len(kinds), f"{k}: {t}"))
        if save:
            model.save()
        out.append(model)
    return out
