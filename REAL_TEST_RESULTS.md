# Accuracy on REAL machines (measured 21 Dec 2026)

**Data:** DCASE 2020 Task 2 development set, pumps. Real pumps in real factories, with real factory noise
already in every clip (zenodo.org/records/3678171, CC BY-NC-SA 4.0). 4 pumps.
The AI learned from 300 normal clips per pump. It was tested on 856 clips it had never heard:
400 normal, and 456 with real faults (leaks, contamination, clogging).

**AUC:** 1.0 = perfect, 0.5 = guessing.

| | AUC |
|---|---|
| Old method (autoencoder) | 0.71 |
| Published DCASE 2020 baseline autoencoder, pumps | 0.73 |
| **New method (sound fingerprint), 1 recording** | **0.75** (pumps: 0.75, 0.70, 0.90, 0.68) |
| **New method, 3 recordings of the same machine (median)** | **0.82** |

**What a technician would see**, with the alarm line set so that about 1 in 16 normal checks gives a false alarm:

| | Real faults caught | False alarms |
|---|---|---|
| 1 recording | 24 of 100 | 6 of 100 |
| 3 recordings (median) | 50 of 100 | 9 of 100 |

These two rows use a line set on half the test clips and counted on the other half (average of 20 random splits).
The app's own strict line, set from normal clips only, gives few false alarms (10 of 400) but catches only 57 of 456 faults.

**Extra hall noise** (artificial pink noise added on top, as loud as the clip itself):
the AUC stays about the same (0.74), but at the app's strict line almost nothing is flagged.
So in a louder hall the machine must be re-learned in that hall, or the phone held closer.

## Honest summary
- Works clearly better than guessing on real machines, but it is **not** reliable enough to judge from one recording.
- Taking 3 recordings roughly doubles the faults caught.
- One pump (id_04) is easy (AUC 0.90), others are hard (0.68 to 0.75). It depends on the machine.
- On simulated sounds the app scores AUC 1.00. That number only shows the software works, not real accuracy.
- Not measured: textile looms. No public loom recordings exist; this needs recordings from a mill.

To repeat the test: `.venv/bin/python tools/real_test.py real_data/pump`. Raw numbers are in `real_data/results_pump.json`.
