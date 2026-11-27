# ML Sentinel: An Intelligent Framework for Machine Learning Model Health Monitoring and Drift Investigation

ML Sentinel monitors a milling-machine failure classifier as its operating conditions change. Adjust a sensor, score the next batch, and follow the evidence from a drift notification to the model’s performance when labels arrive. React runs the simulator and charts, Vue runs the incident explorer, and FastAPI serves both from one local address.

## Start the dashboard

Install Python 3.11 and extract the entire project into a writable folder. On Windows, open PowerShell in VS Code and run the commands below. If your project is in a different folder, change the path on the first line. You can also double-click **start.cmd**.

~~~powershell
cd "C:\Harshith\Mycoding\ML-Sentinel"
.\start.cmd
~~~

The launcher opens [the local dashboard](http://127.0.0.1:8765). It uses installed packages when their versions match. Otherwise, it creates a project-local virtual environment and installs the pinned requirements. That first installation needs internet access. The project includes the dataset, trained model, compiled dashboard, and fonts. Node.js is only needed when rebuilding or developing the frontend.

Keep this terminal open while you use the dashboard. Stop the server with **Ctrl+C**. Runs are stored in `.runtime/sentinel.sqlite3` and can be reopened from **Run history**. On Windows, macOS, or Linux, `python launch.py` starts the same server in the terminal. Use `--port 8770` to select another port.

### Retrain the model and reopen the dashboard (optional)

The dashboard loads the bundled model by default. To train it again on the included milling data, press **Ctrl+C** in the server terminal, then run this command in the same window. It saves the fitted model and evaluation results before opening the dashboard.

~~~powershell
.\start.cmd --train
~~~

![ML Sentinel dashboard with the milling spindle, model risk, output drift, and operating controls](docs/dashboard.png)

## Try the faculty demo

1. Open **Monitor**. A new run starts with eight scored batches of 128 consecutive records. Select **Output drift** in the timeline to see how far the batch’s score distribution has moved from the reference. Select a point to inspect that batch.
2. Choose **Cooling stress**, then click **Run one batch** twice. Over these three batches the simulator raises air temperature by 4 K and reduces spindle speed by 270 rpm. Changing either slider lets you test a different condition. **Play simulation** advances automatically.
3. Choose **Sensor dropout**. By default, 45 of 128 torque readings disappear. Open **View batch** on the popup to see the measured missing share, input comparisons, applied changes, and label status. Set dropout to **100%** to see the sensor comparison marked **Insufficient**.
4. Click **Release labels**. The original saved predictions now receive their outcomes. Ground-truth metrics show the source and number of labelled failures. Normal playback also releases labels after three batches.
5. Open **Incidents**, filter by **Input quality**, acknowledge an alert, and reopen its batch. **Model report** contains the held-out confusion matrix and alert benchmark.

Use **Sensor drift** to follow an individual measurement over time and **Predicted positive** to view the fraction above the classifier threshold. **Distribution comparison** overlays the batch and reference shares on identical bins. Select a bin to read its numeric limits and both percentages.

For a repeatable example inside a terminal, run `python -m sentinel.demo` in the environment containing the requirements. On batch six, the classifier scored the **same 128 records** twice. Mean failure risk was **0.69% unedited** and **30.86% under cooling stress**. Output KS distance reached **0.790** against the frozen reference. The batch details in the dashboard provide the same paired comparison for each run.

### Save the terminal demo and open it in the dashboard

Leave the dashboard running and open a **second PowerShell terminal**. Run the following block, adjusting the project path if needed. It uses the project’s virtual environment when available.

~~~powershell
cd "C:\Harshith\Mycoding\ML-Sentinel"

if (Test-Path ".\.venv\Scripts\python.exe") {
    .\.venv\Scripts\python.exe -m sentinel.demo --save
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    py -3.11 -m sentinel.demo --save
} else {
    python -m sentinel.demo --save
}
~~~

The terminal prints each batch’s model score and drift. Open the link it prints or select the saved run in **Run history**. To inspect that run as JSON, use the same Python command with `-m sentinel.demo --show RUN_ID --json`, replacing `RUN_ID` with the printed ID. If you use a custom database location, set `SENTINEL_DB` identically in both terminals.

## Model and ground truth

The public AI4I 2020 dataset contains 10,000 synthetic industrial observations. Model features include air temperature, process temperature, speed, torque, tool wear, and product type. The pipeline also calculates the cooling gap, spindle power, and wear multiplied by torque. The model uses the recorded **Machine failure** target. Serial identifiers and the five recorded failure-mode indicators are excluded from its inputs. [Dataset, attribution, units, and checksum](data/SOURCE.md)

| Ordered rows | Use |
| --- | --- |
| 1–5,000 | Fit preprocessing and a 96-tree random forest |
| 5,001–6,500 | Select the decision threshold by validation F1 |
| 6,501–8,000 | Freeze sensor distributions, the output-score distribution, and baseline performance |
| 8,001–10,000 | Evaluate the classifier and replay batches |

At decision threshold **0.5086**, the classifier detected **28 of 39** held-out failures and raised **8 false positives**. Precision was **0.778**, recall **0.718**, F1 **0.747**, and average precision **0.767**. The dashboard’s mean risk is the average classification score on a percentage scale. [Training evidence](artifacts/training.json)

Recorded replay uses the published outcomes. Dropping a sensor reading corrupts the observed input while preserving its physical outcome. Changing a physical condition uses a separately seeded outcome simulator based on cooling, power, wear, and overstrain. These batches are marked **simulated**. Performance is aggregated separately by outcome source. Displayed F1 and recall require at least five labelled failures. Playback wraps after the 2,000 held-out records and uses batch order as its clock.

## How Sentinel evaluates drift

- Raw inputs are checked for missing values, unsupported product types, and out-of-range readings before model imputation. A 5% invalid-or-missing share raises a quality alert. A feature needs 64 valid readings for a distribution comparison.
- Numerical inputs and prediction scores use empirical KS distance. Product mix uses total variation distance. PSI uses fixed reference bins and smoothed counts. A constant reference has explicit bins for values below, equal to, and above it.
- The alert threshold is calibrated on the **largest distance across all seven monitored distributions** in each of 320 stable resamples. The calibrated cutoff for this model is **0.1442**. The mean-risk chart also displays the reference mean and a shaded central 95% range of stable batch means.
- The benchmark compares the reference KS/PSI rule, Holm-adjusted KS tests, and the calibrated rule on identical five-sensor batches. It uses a fresh seed for 60 stable resamples and 60 four-batch episodes with temperature offsets of 0.10, 0.30, 0.70, and 1.50 K. Zero delay means the altered feature was detected in the first shifted batch.

| Rule | Stable batches alerted | Feature precision | Feature recall | Episodes detected |
| --- | ---: | ---: | ---: | ---: |
| Reference KS p-value < 0.05 or PSI ≥ 0.20 | 9 / 60 | 0.830 | 0.933 | 60 / 60 |
| Holm-adjusted KS | 1 / 60 | 0.959 | 0.871 | 60 / 60 |
| Calibrated distance | 1 / 60 | 0.951 | 0.883 | 60 / 60 |

A separate experiment injected 2%, 8%, 20%, then 100% missing torque readings. The 5% quality rule detected 60 of 60 episodes, at a median delay of one batch. It flagged 180 of the 240 affected batches and zero of 60 stable controls. Ground-truth coverage, positive-case counts, and prevalence are shown separately for recorded and simulated outcomes.

These figures describe resampling from one frozen reference. Unmodified chronological replay can raise alerts because operating conditions already vary across the published dataset. A shift prompts investigation. Labelled outcomes provide the performance evidence.

## Rebuild and verify

Run these commands from the project root. If the launcher created a virtual environment, use its Python, such as `.venv\Scripts\python.exe` on Windows.

~~~powershell
python -m pip install -r requirements-dev.txt
python -m sentinel.train
python -m unittest discover -s tests -v
python -m sentinel.demo
~~~

The training command regenerates the model and benchmark. Use `python launch.py --rebuild` after changing the frontend. For frontend development, start the Python server in one terminal, then run `npm ci` and `npm run dev` inside `frontend` in another terminal. Vite proxies API calls to port 8765.

With the built site running, run `npm run test:browser` inside `frontend` after `npm ci`. This exercises the controls, computed values, timed playback, alert popups, delayed labels, Vue filters and acknowledgement, history, and mobile layout in an installed Chromium browser. Set `CHROME_PATH` for a nonstandard browser location or `SENTINEL_URL` for another server address. Set `SENTINEL_DB` before starting the server to use a separate test database.

Set `SENTINEL_CHECK_CLI=1` to include a direct browser-to-CLI comparison of a saved run’s displayed mean risk, output KS, and F1. Both processes must point at the same database. `SENTINEL_PYTHON` can select a project virtual environment for the CLI part of that test.

| Source | Responsibility |
| --- | --- |
| [Training pipeline](sentinel/train.py) | Frozen preprocessing, model, threshold, and held-out metrics |
| [Drift monitor](sentinel/drift.py) | Reference profiles, effect sizes, thresholds, and comparison experiment |
| [Simulator](sentinel/engine.py) | Operating changes, sensor faults, scoring, and alert evidence |
| [Store](sentinel/store.py) and [API](sentinel/api.py) | SQLite history, idempotent batch writes, delayed outcomes, and HTTP endpoints |
| [React dashboard](frontend/src/main.jsx) and [3D spindle](frontend/src/MachineScene.jsx) | Controls, charts, notifications, and the scroll-responsive scene |
| [Vue explorer](frontend/src/Incidents.vue) | Incident filtering, batch inspection, and acknowledgement |
| [Frontend notices](frontend/public/third-party-notices.txt) | Bundled framework, icon, 3D-library, and font licences |
