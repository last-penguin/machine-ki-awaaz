# Machine ki Awaaz

**AI that listens to machines.** AIC378 Speech Processing · Muhammad Laraib · COMSATS · Fall 2026

Hold a phone or a cheap mic near a factory machine for 10 seconds. The app says **Healthy**, **Warning** or **Fault**, gives a likely cause, guides the repair in Urdu, and then checks by sound whether the repair worked. It runs on a normal laptop, without the internet. Every page can be switched between **English and Urdu** with the button at the top right.

**Online:** [machine-ki-awaaz.vercel.app](https://machine-ki-awaaz.vercel.app) shows the landing page and a 4-minute demo video. It is a showcase only: the working AI runs on your laptop (see Setup). To update it after a change, run `tools/build_showcase.sh deploy` (needs `vercel login` once).

Contents: [1 Setup](#1-setup) · [2 Before you present](#2-before-you-present) · [3 Demo script](#3-demo-script-6-minutes) · [4 How it works](#4-how-it-works) · [5 Results](#5-results) · [6 Examiner questions](#6-likely-examiner-questions) · [7 Competitors](#7-competitors-both-sides)

---

**No faulty machine?** Every page has **Demo clip** buttons. You can also upload the files in the `Sample_Recordings` folder: on Walk-around Check choose the machine, press **Upload file** and pick the "before_repair" file. At the end of a repair, upload the "after_repair" file. These sounds are simulated, and the app labels them so. Keep the word SIMULATED in the file name.

**Want something real?** Machine **P21, Pump 03 (real)** is judged by an AI that learned from real recordings of a real factory pump (DCASE 2020, pump id_00). Its three **Demo clip** buttons are real recordings the AI never heard: **Real: normal pump** (Healthy 95), **Real: faulty pump A** (Fault 28, caught) and **Real: faulty pump B** (Healthy 84, a real fault it **misses**). The same files are in `Sample_Recordings/Pump_03_REAL` for **Upload file**. Use P21 only for checks, not for the repair demo: there is no real "after repair" recording.

## 1. Setup

| I want to | Double-click | Internet |
|---|---|---|
| Start the app | `start.command` | Only the first time |
| Add Urdu and English speech recognition | `install_voice.command` | Only the first time (about 250 MB) |
| Use a phone's microphone and the QR codes | `start_phone.command`, with `start.command` still open | Same Wi-Fi only |

- The app opens in your browser at **`http://localhost:8600`**. Use **Chrome**.
- If a page looks old after an update, press **Cmd + Shift + R** once.
- If the Mac blocks a file the first time: right-click it, choose **Open**, then **Open** again. If it is still blocked: System Settings → Privacy & Security → **Open Anyway**.
- The very first start also prepares the demo AI (1 to 2 minutes). After that it opens quickly.
- To stop, close the black Terminal window.
- A new computer needs Python 3.11, 3.12 or 3.13 from python.org.
- On a phone the address is `https://<laptop address>:8601` (shown in the Terminal window and on Settings). A certificate warning appears because the certificate is your own. Choose Advanced, then Proceed.
- `start_classic.command` opens the older Streamlit version (backup only, at `http://localhost:8501`). You do not need it for the demo.

## 2. Before you present

**If you have a fan (about 10 minutes). A result from a real machine matters more than anything else here.**

1. **More → Record Sounds**, set name `my_fan`.
   - **Normal:** 25 clips. Change the speed and move the laptop a little between clips.
   - **Abnormal:** 10 clips. Let a thin paper strip touch the blade from outside the guard. Keep your fingers away. **Never tape a coin or any metal to a blade, it can fly off.**
   - **Background:** 1 clip with the fan off.
2. **More → Train AI**: choose Fan 01 and `my_fan`, press **Train**.
3. Write down the AUC and the number of test clips. Say both.

**On the day**

- [ ] Open the app once in Chrome and press one 🔊 button to check the sound.
- [ ] Allow the microphone when Chrome asks.
- [ ] **More → Settings → Reset demo data.**
- [ ] Laptop on charger, notifications off, volume up.

## 3. Demo script (6 minutes)

Every step works without a microphone. Say what is **bold**.

| Time | Do this | Say this |
|---|---|---|
| 0:00 | **Home page**, scroll once | **"A loom that stops costs money. An experienced technician can hear that a bearing is going bad, but there are few of them and they cannot stand at every machine. We taught that skill to a computer."** |
| 0:30 | **Factory Floor** (3D) | **"These 20 machines are simulated. Green is healthy, yellow and red need attention."** Turn the 3D view with the mouse, point at Loom 07. |
| 0:50 | **Check**, choose Loom 07, **Demo clip → Worn bearing** | **"The technician holds a phone near the machine for 10 seconds. The app shows health, a likely cause, and what changed compared with this machine's own normal sound."** Point at the peak in the chart. Press 🔊. |
| 1:45 | **Save check**, then **Start repair** | **"The clip is saved as evidence. Now the repair assistant."** |
| 2:00 | Type a name, tick the safety boxes | **"Safety first. The steps stay locked until the power is off and the tag is on."** |
| 2:20 | **Next** a few times, then **Help** | **"Each step is read aloud in Urdu, because hands are busy. Help prepares a WhatsApp message for the senior engineer."** |
| 3:00 | Finish the steps, **Power on, now check the sound**, **Demo clip → After repair**, **Save repair** | **"Most systems trust the technician here. We listen again. Repair successful: the bearing peak is gone. Only a repair proven by sound counts as a saving."** |
| 3:45 | **More → Machine Usage → Demo shift**. First stop: "No material arrived". Second: "No reason" | **"When it stops, we ask why. Missing material is not the worker's fault, so fair utilization goes up. Only loudness is measured, never words."** |
| 4:15 | **Check → Pump 03 (real) → Demo clip → Real: faulty pump A**, then **Real: faulty pump B** | **"Now real recordings of a real pump in a factory, which the AI never heard. Fault A is caught. Fault B is a real fault it misses. On this pump it flags about 1 in 5 real faults from one clip, with 4 false alarms in 100, which is why we use three clips."** |
| 5:00 | **Shift Report** | **"The owner gets one message in Roman Urdu."** Press 🔊. |
| 5:15 | **More → Train AI**, scroll to *Measured on real recordings* | **"On simulated sound it is almost perfect, which proves nothing. On real factory pumps it scores AUC 0.75 from one clip and 0.82 from three. That is the honest number."** |
| 5:45 | **More → Future Scope** | **"Next: a trial in a real mill, and a clip-on device for the critical machines."** |

**Optional:** **More → Voice Log**, say "Loom saat ka bearing badal diya", or type it.

**If something goes wrong:** refresh the page. Nothing is lost, even in the middle of a repair. If the microphone fails, use **Demo clip**. If speech recognition fails, type.

## 4. How it works

```
 10 s of sound (phone, laptop mic or file)
        |
 1  Quality check ........ too short, too quiet, too loud?
 2  Privacy guard ........ seconds that sound like speech are removed
 3  Noise filter ......... subtract a background clip recorded with the machine OFF
 4  Log-mel picture ...... 64 frequency bands over time, 16 kHz mono
 5  Sound fingerprint .... average level and spread of each band
 6  Compare .............. distance from THIS machine's normal fingerprints
        |
 Health 0 to 100  ->  Healthy / Warning / Fault  ->  likely cause (simple rules)
        |
 Urdu alert  ->  repair guide  ->  listen again  ->  "Repair kamyab"  ->  savings, report
```

- **Sound fingerprint:** each clip becomes a short list of numbers (how loud each band is, and how much it changes). The AI learns what these lists look like when the machine is healthy, and measures how far a new clip is from that (Mahalanobis distance). An autoencoder (a small neural network) was tried as well; on real pumps it scored lower (AUC 0.71 against 0.75), so it is kept only for comparison.
- **Three separate sets:** 60% of the normal clips teach, 20% set the warning and fault lines, 20% are only for testing. Abnormal clips are never used for teaching.
- **Three clips are better than one:** the Check page can take 3 recordings and uses the middle score. One unusual clip alone gives a Warning, not a Fault.
- **Likely cause** is a hint from rules: a high narrow whine suggests a bearing, scraping bursts suggest rubbing, a slow swing suggests imbalance or a belt.
- **Built with** Python (NumPy, SciPy, scikit-learn) and a React web page with a 3D factory floor (three.js). Speech recognition is Whisper "base" on the laptop. No cloud, no GPU.

| Folder | What is inside |
|---|---|
| `core/` | Sound cleaning, AI model, repair logic, speech, saved data |
| `web/` | The app's pages (React). `web/dist` is the ready-built version |
| `web_server.py`, `web_api.py`, `web_more.py` | The small local server behind the pages |
| `ui/`, `app.py`, `start_classic.command` | The older Streamlit version, kept as a backup |
| `tests/` | 153 automatic tests |
| `data/` | Your recordings and `state.json`, where checks and repairs are saved |
| `real_data/`, `tools/real_test.py` | The test on real pump recordings (DCASE 2020 Task 2 data, from the MIMII dataset, CC BY-SA 4.0) |
| `tools/make_real_pump.py`, `Sample_Recordings/Pump_03_REAL` | Machine P21: the AI trained on a real pump, and its real demo recordings |

## 5. Results

**On real machines** (DCASE 2020 pump recordings: 4 real pumps in real factories, factory noise included; 300 normal clips per pump to learn from, 856 clips never heard before for testing). Full details in `REAL_TEST_RESULTS.md`.

| | AUC (1.0 perfect, 0.5 guessing) |
|---|---|
| Autoencoder (old method) | 0.71 |
| Published DCASE 2020 baseline, pumps | 0.73 |
| **Sound fingerprint, 1 clip** | **0.75** (per pump 0.75, 0.70, 0.90, 0.68) |
| **Sound fingerprint, middle of 3 clips** | **0.82** |

With the alarm line set so that about 5 to 6 in 100 normal checks give a false alarm:

| | Real faults caught |
|---|---|
| 1 clip | 24 of 100 |
| 3 clips | 50 of 100 |

The app's own careful line (set from normal clips only) gives 10 false alarms in 400 but catches only 57 of 456 faults.

**Extra hall noise** (artificial noise added on top of the real recordings, as loud as the machine): the AUC stays about the same (0.74 for one clip, 0.81 for three), but at the app's careful line only 5 of 456 faults are flagged. A louder hall needs the machine to be re-learned in that hall, or the phone held closer.

**Machine P21 in the app** (pump id_00 only; AI learned from 300 of its normal clips; tested on its 232 official test clips): AUC 0.748. Warning or Fault for 26 of 132 real faults and for 4 of 100 normal clips. Fault alone: 4 of 132 faults, 0 of 100 normal. The three demo clips are the middle example of each group (normal judged healthy, fault caught, fault missed), not the best ones. The "likely cause" hint is not tested on real faults (these pumps had leaks, contamination and clogging). Made by `tools/make_real_pump.py`; if its model is removed on the Train page, run that file again.

**On simulated sound** (only proves that the software works):

| Test (simulated) | Result |
|---|---|
| Faults caught on the test set, all four machine types | 93 of 96 |
| False alarms on the test set | 2 of 56 |
| AUC: looms / pumps / fan / compressor | 0.995 / 1.000 / 1.000 / 1.000 |
| Likely cause correct, for faults that were caught | 87 of 93 |

**Speech recognition** (the Mac's computer voice, not a real person): the right machine in 9 of 16 new Urdu sentences, a wrong machine in none. When unsure, the app asks.

**Not tested yet:** textile looms (no public loom recordings exist), a real mill, real technicians.

## 6. Likely examiner questions

**An experienced technician can hear a fault. Why do we need this?**
Three reasons. A technician hears a fault when it is already loud; the app compares with the machine's own normal sound every day, so a slow change is noticed earlier. One technician cannot stand at 20 machines, but a helper with a phone can check all of them in a few minutes. And the app keeps a record: the before and after sound proves that a repair worked, which ears cannot prove to an owner.

**How accurate is it?**
On real factory pumps: AUC 0.75 from one clip and 0.82 from three. In plain words, with about 5 false alarms in 100 checks it catches about half of the faults when three clips are taken. That is useful as an early warning, not as a final judge. On simulated sound it scores almost 1.0, but that only proves the software works.

**Why train only on normal sound?**
Factories have many hours of normal sound and almost no recordings of faults, and nobody will break a loom for us. The AI learns "normal" and reports anything unusual, even a fault it has never met.

**What exactly does AUC mean?**
Take one random faulty clip and one random normal clip. AUC is the chance that the faulty one gets the higher score. 1.0 is perfect and 0.5 is guessing.

**What happens in a very noisy hall?**
It is our biggest limit. We subtract a background clip and ignore the bands the hall hides. On real pumps with extra noise added, the AI still ranks clips almost as well (AUC 0.74), but the alarm line must be set again in that hall. When noise hides too much, the app refuses to judge and asks you to move closer. For the loudest halls, the clip-on device with a vibration sensor (Future Scope) is the real answer.

**Why not use ordinary noise reduction?**
It removes steady sound, and a machine's hum is steady sound. It would delete the machine. For the same reason, our recorder asks the browser to switch off its own noise suppression.

**Does every machine need its own recording first?**
Yes. Two looms of the same type sound different. We need at least 10 normal clips per machine, and 25 or more is better. The machine must be healthy at that time, so a technician should confirm it.

**Where is the speech processing in this project?**
The same tools are used: 16 kHz audio, short-time Fourier transform, mel scale, log-mel spectrogram, and spectral subtraction. There is also speech detection for privacy, Urdu speech recognition, and speech output.

**How do you protect privacy?**
Speech has a rhythm of about 3 to 8 syllables a second. Seconds with that rhythm are removed before anything is saved. It is a simple check and can miss quiet voices. A trained voice-activity detector would replace it in production. Nothing leaves the laptop.

**How do you know that it is a bearing?**
We do not know, it is a hint. To name the fault properly, we need many labelled recordings of real faults. That is future work.

**Why not use a large deep-learning model?**
It must run on a cheap laptop without the internet. On real pumps the simple fingerprint was even better than our neural network (0.75 against 0.71).

**Why not a device on each machine instead of a phone?**
That is our next step for critical machines (Future Scope page): about Rs 5,000 to 8,000 per machine. It would send results, not live audio, for privacy and because mill Wi-Fi is weak. The phone comes first because it costs nothing to start.

**How is the saving calculated?**
Proven repairs × the cost of one breakdown, which the owner enters in Settings. It is an estimate, because nobody can prove that a machine would have failed. A repair without a "before" recording is not counted.

**Is PKR 1 million realistic for 20 machines?**
It is our target price, not a tested one. The first version needs only a phone, a laptop and the software. The price has to cover installation, training on each machine, and support.

**Can it predict when a machine will fail?**
No. It says that the sound is abnormal today and shows the trend. Predicting a date needs months of recordings that end in real failures.

## 7. Competitors: both sides

| | What they offer |
|---|---|
| **Augury** | Vibration, temperature, magnetic and ultrasound sensors, support from analysts, subscription |
| **Neuron Soundware** | Acoustic and vibration sensors on its own edge units |
| **ABB Smart Sensor** | A sensor attached to motors, with a cloud portal |
| **Siemens Senseye** | Works on data that a plant already collects |

**Our advantages:** priced in rupees, no hardware needed to start, works offline, Urdu alerts and voice, a repair assistant that checks the repair by sound, and fair idle-time tracking for workers.

**Their advantages:** years of real machine data, human analysts, and proven reliability. We do not have these yet.
