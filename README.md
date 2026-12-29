# APUSH Unit 5 (1844–1877) — MCQ & DBQ Study Hub

An interactive, zero-build single-page website built specifically for **AP U.S. History Unit 5 (Period 5: 1844–1877)** — covering Manifest Destiny, the Mexican-American War, Sectional Conflict, the Civil War, and Reconstruction.

## Features

- **Dedicated Section-by-Section MCQ Practice Page (`mcq-practice.html`)**
  - Clicking **"Start MCQ Practice"** opens a focused webpage where students step through **all 12 sections one at a time** (with section status pills, `Previous` / `Next` buttons, and a completion summary view synced with `index.html`).

- **Stimulus-Based Multiple-Choice Questions (MCQs) — Section 1**
  - **12 Stimulus Sets / 31 MCQs** spanning every APUSH Unit 5 topic (**5.2–5.11**), including **5 visual chart/graph sets** (grouped bar immigration chart, 1860 election comparison chart, 1861 resources stacked chart, logarithmic Civil War inflation line graph, and dual-axis Reconstruction Congress vs. literacy bar chart).
  - **Full Source Context**: Every MCQ stimulus displays **Author/Creator**, **Published In**, **Year**, and **Source Context** directly above the stimulus.
  - **Immediate Feedback**: Clicking any answer choice (`A`–`D`) grades it instantly—no submit button required.
  - **Auto-Explanations When Wrong**: Selecting an incorrect option immediately highlights your choice in red, reveals the correct answer in green, and **automatically expands the detailed explanation** detailing why your chosen option is wrong and why the correct option is right (plus notes on the other choices and source links). Correct answers immediately show green confirmation with an optional `View explanation` toggle (or enable *Always show explanation on correct answers*).
  - Topic filter chips (`Visual Charts`, `5.2–5.3 Expansion`, `5.4–5.6 Sectionalism`, `5.7–5.9 Civil War`, `5.10–5.11 Reconstruction`, `Missed Only`, `Unanswered`), shuffle order, reset quiz, per-topic mastery tracking, and `localStorage` persistence.

- **Document-Based Questions (DBQs) — Section 2 (directly after MCQs)**
  - **8 Distinct DBQ Varieties** (**58 primary-source documents total**, 7–8 documents per DBQ):
    1. **Causation** (1844–1861): Breakdown of Compromise & Causes of the Civil War
    2. **Continuity & Change (CCOT)** (1860–1877): Was Reconstruction a Revolution? *(Official 1996 College Board prompt)*
    3. **Comparison** (1863–1877): Presidential vs. Congressional (Radical) Reconstruction
    4. **Turning Point** (1859–1865): Shifting Northern Attitudes & Union War Aims *(1982 John Brown DBQ inspiration)*
    5. **Migration & Identity** (1844–1860): Expansion, Immigration & Free Labor vs. Proslavery Ideologies
    6. **Constitutional Crisis** (1850–1861): The Constitution & Sectional Discord *(Official 1987 College Board prompt)*
    7. **Home Front & Mobilization** (1861–1865): Union vs. Confederate Wartime Home Fronts
    8. **End of Reconstruction** (1865–1877): Southern Resistance vs. Waning Northern Resolve
  - Every DBQ document (58/58) includes structured **Author/Creator**, **Published In**, **Year**, and **Source Context** metadata, and 4 quantitative documents include inline SVG charts/graphs.
  - Filterable by variety, with per-document **HIPP sourcing hints**, collapsible **Contextualization Guides**, **Outside Evidence Banks**, **Sample High-Scoring Theses**, a **60-minute AP DBQ timer** (15m reading / 45m writing), auto-saved essay/outline workspace, and an interactive **7-point APUSH rubric self-check**.

- **Live Internet Scourer & Importer — Section 3**
  - Search **Library of Congress**, **Wikisource**, and **Wikipedia** live right from the browser via CORS-friendly public APIs.
  - One-click Unit 5 topic chips, a curated external resource directory (AP Central, Khan Academy, Fiveable, Gilder Lehrman, Library of Congress, OpenStax), and a **JSON Question Pack Importer** to load additional MCQs/DBQs.
  - Includes a **Dark / Light Mode** toggle.

## Project Structure

```text
index.html                   # Main hub (MCQs -> DBQs -> Live Web Scourer)
mcq-practice.html            # Dedicated section-by-section MCQ practice webpage
css/styles.css               # Archival-modern responsive styles, charts & dark mode
js/charts.js                 # Inline SVG chart & graph renderer (no dependencies)
js/data-mcqs.js              # 12 stimulus sets (5 visual charts) / 31 MCQs + sourceMeta
js/data-dbqs.js              # 8 DBQ varieties / 58 primary-source docs + context & charts
js/scour.js                  # Live API scourer (LoC, Wikisource, Wikipedia) & directory
js/app.js                    # Main hub controller (grading, filters, timer, rubric)
js/mcq-practice.js           # Section-by-section practice controller (synced state)
data/scoured-supplement.json # Optional pre-scoured archive loaded automatically on HTTP
scripts/scour_unit5.py       # Zero-dependency Python CLI scourer
```

## How to Run Locally

1. **Quick open**: Double-click `index.html` in your browser (works directly via `file://`—no build tools or ES modules required).
2. **Local HTTP server** (also auto-loads `data/scoured-supplement.json`):
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000`.

## Updating Pre-Scoured Sources (Optional)

Use the zero-dependency Python 3 script to refresh `data/scoured-supplement.json`:

```bash
python3 scripts/scour_unit5.py --dry-run   # preview counts without writing
python3 scripts/scour_unit5.py             # scour all Unit 5 topics & update JSON
```

## Deploying to GitHub Pages

1. Rename your repository on GitHub to `apush-unit5` if desired.
2. Push your files to the `main` branch.
3. In **Settings → Pages**, set **Source** to **Deploy from a branch** (`main`, `/ (root)`).
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.
