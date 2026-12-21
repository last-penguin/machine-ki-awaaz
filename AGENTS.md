Machine ki Awaaz: build plan (paste into a new local chat)
I am presenting this university project (AIC378 Speech Processing, COMSATS) today at 3:00 pm Pakistan time. Be a senior web developer and senior AI engineer. Make it professional, stunning and easy to use. Work fast, but build step by step in parts, and wait for me to say "go" before each next part. Test each part yourself by running it before moving on.

What it is
"Machine ki Awaaz" ("the machine's voice") listens to factory machine sound and tells staff if each machine is Healthy, Warning or Fault. Target: Pakistani textile mills, about PKR 1 million for a 20-machine setup. A technician holds a phone or cheap mic near a machine for about 10 seconds. A clip-on sensor kit (vibration, temperature, current) is Future scope only, shown on a page, not built.

Existing code
My folder machine-ki-awaaz already has a Streamlit app: app.py (9 pages), core/ (audio, model, asr, repair, state, demo_data), install_voice.command. Read it first and upgrade it rather than starting over. Known gaps:

Thresholds and AUC are measured on the same 5 to 8 clips. Use separate sets.
Repair after-check skips the privacy guard and background subtraction.
Recorded background clips are not used automatically.
Savings counts repairs as verified even without a "before" recording.
One model scores all machines.
Launcher is Mac only. That is fine, but it must work on my Mac.
No tests.
Technical rules
Python + Streamlit. numpy, scipy, scikit-learn, matplotlib, pandas. No heavy deep-learning libraries.
Runs offline on a Mac laptop, no GPU, slow internet. Data in a local file, no cloud database.
One double-clickable launcher and a very simple README (I am not comfortable with the terminal).
Mark any simulated data on screen as "simulated". Do not claim results you did not measure. The demo model on synthetic data scores perfectly, so label it clearly as synthetic.
How the AI works
Audio to 16 kHz mono, then log-mel spectrogram.
Autoencoder trained on normal sound only. Reconstruction error is the anomaly score.
Warning and fault thresholds from held-out normal clips.
Score becomes a 0 to 100 health number and a status: Healthy, Warning, Fault.
AUC and ROC curve when abnormal test clips exist.
Simple rule-based "likely cause" hint (bearing, rubbing or loose part, imbalance or belt) by comparing the clip with the machine's normal sound.
Data: MIMII dataset or my own recordings, plus a synthetic fake-sound generator so the demo works immediately.
First run creates demo data and trains a demo model automatically.
Privacy guard: detect human speech with a simple syllable-rhythm check and drop those seconds. Say plainly that a trained voice-activity detector would replace it in production.
Noise filter: subtract a separately recorded background clip (machine off). Do not use ordinary noise reduction, because it removes the machine's steady hum.
Pages
Factory Floor: grid of about 20 machine tiles. Green healthy, yellow and red blink. "Needs attention" list (issue, how long abnormal, likely cause). Filter by hall, ranking board, health trend graph per machine, rupee savings counter.
Walk-around Check: record from browser mic, upload a file, or pick a demo clip. Quality check first (too short, too quiet, too loud). Show health score, spectrogram, what changed versus normal, a Roman Urdu alert read aloud by the browser, WhatsApp-style message preview. Save the check and keep the clip as evidence. Each machine has a QR code that opens this page with the machine preselected.
Voice Repair Assistant (very important): Roman Urdu with English underneath. Safety gate first: technician confirms "power band kar di". Repair guide matched to the likely cause. Next, repeat, pause, help buttons, plus optional voice commands (agla, dobara, ruko). Help shows a WhatsApp-style message to a senior engineer with fault details. After the last step, record again and compare before and after: "Repair kamyab" or "Masla abhi baqi hai". Log time per step, parts used, technician name. Verified repairs count toward savings.
Voice Maintenance Log: speak Urdu or English ("Loom 7 ka bearing badal diya"), transcribe with faster-whisper (CPU, small or base), detect the machine, save to its history. Fall back to typing if speech recognition is unavailable.
Machine Usage and Idle Time: from a shift recording, detect running versus silent, draw a timeline. For idle gaps longer than a set number of minutes, the worker picks a reason: planned break, material change, no material, machine broken (the last two are not the worker's fault), or no reason (wasted). Show utilization and "fair utilization" excluding planned and not-the-worker's-fault stops. Machine sound only, never record voices.
End-of-shift Report: Roman Urdu WhatsApp-style summary for the owner (healthy, warning, fault counts, problem machines, verified repairs, idle time, estimated savings).
Train AI: train on a folder of normal clips, optionally test on abnormal clips, show AUC, ROC curve, score histograms. No terminal needed.
Record Dataset: record or bulk-upload normal, abnormal and background clips into folders.
Settings: factory name, cost of one breakdown, QR label generator, reset demo data.
Future scope (list only, do not build): fault type classification with labelled data, add-on sensors for silent machines, sound source location, multi-factory view, TinyML on a Rs 1,500 chip, federated learning, sound-to-fabric-quality link, generator monitoring.
Build order (one part at a time, wait for my "go")
Audio and AI core (with honest evaluation, tests for AUC, name and voice-command matching, on/off timeline)
Factory Floor
Walk-around Check + QR codes
Repair Assistant
The rest (maintenance log, idle time, shift report, Train, Record, Settings, Future scope)
README: setup steps, 6-minute demo script, simple architecture, likely examiner questions with honest answers (including very noisy halls and needing a normal baseline per machine)
Competitor context (be honest about both sides)
Augury: vibration, temperature, magnetic and ultrasound sensors, analyst support, subscription.
Neuron Soundware: acoustic and vibration sensors on its own edge units.
ABB Smart Sensor: attaches to motors, cloud portal.
Siemens Senseye: only works on data a plant already collects.
My advantages: priced in rupees, no hardware needed to start, offline, Urdu alerts and voice, repair assistant with sound-based verification, fair worker idle-time tracking.
Their advantages: years of data, human analysts, proven reliability.
