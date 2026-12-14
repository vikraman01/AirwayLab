# AirwayLab — Project Status & Handover

> **Purpose:** This file is the source of truth for handing AirwayLab development between ChatGPT conversations or contributors. Update it whenever a milestone is completed, a design decision changes, or a significant bug is found.
>
> **Last reviewed:** 2026-12-14  
> **Repository:** https://github.com/vikraman01/AirwayLab  
> **Default branch inspected:** `main`

## 1. Project overview

AirwayLab is a browser-based educational prototype for bronchoscopic airway orientation and navigation. The current goal is to evolve it into a useful, mobile-friendly bronchoscopy learning simulator.

The navigation concept is informed by [BronchSim by Andrea Jonas, MD](https://github.com/andreajonas/bronchsimulator) and its public website, https://bronchsimulator.com/. Treat BronchSim as a reference for interaction and learning design, not as permission to copy its code, datasets, or assets.

## 2. Current verified baseline

The repository README describes the current milestone as a **centerline-driven navigation prototype**.

Implemented features documented in the repository:
- Separate airway branch graph and centerline dataset in `airway.data.js`.
- First-person endoscopic camera following airway branch centerlines.
- Schematic trachea, carina, right and left main bronchi, lobar bronchi, and labelled segmental branch placeholders.
- Schematic airway map with current-position marker.
- Keyboard navigation (W/S or arrow keys), touch joystick, and branch selection at junctions.
- Explore mode, airway label toggle, and basic airway-identification quiz.

The README also documents:
- Three.js 0.170.0 loaded as an ES module from jsDelivr.
- No backend, database, login, or build step currently required.
- Local development through `python -m http.server 8000`.
- A modern WebGL-capable browser and internet access are required by the current CDN dependency.

**Verification note:** This status file is based on the repository README inspected on 2026-12-14. The full source tree, runtime behavior, tests, and build status have not been independently audited as part of this status-file addition. Do not interpret the feature list as a fresh test report.

## 3. Important limitations and safety

The current airway centerlines and radii are described as original schematic placeholders:
- They are not extracted from CT.
- They have not been anatomically validated.
- Segment names are educational labels that require review by respiratory clinicians.
- The prototype does not currently claim realistic mucosa, pathology, bleeding, secretions, haptics, or patient-specific anatomy.

**Educational use only.** Do not use AirwayLab for patient care, diagnosis, clinical decision-making, procedural planning, or unsupervised procedural training. Any anatomical dataset and teaching content must be appropriately licensed and reviewed by qualified clinicians before deployment.

## 4. Reference project and licensing

Primary reference:
- BronchSim repository: https://github.com/andreajonas/bronchsimulator
- BronchSim website: https://bronchsimulator.com/

The repository README states that the current AirwayLab milestone does not copy BronchSim application source, CT-derived airway model, centerline dataset, or visual assets. It also states that if BronchSim code or model assets are incorporated later, the applicable CC BY 4.0 terms and model creators' attribution requirements must be followed; see `NOTICE.md`.

Before importing any third-party code, anatomical data, models, textures, or other assets:
1. Verify the exact license and provenance of that specific material.
2. Preserve required copyright and attribution notices.
3. Record modifications and source links.
4. Check whether model creators have additional attribution requirements.
5. Do not assume the reference project's license applies to AirwayLab's original code or data.

A project-wide license has not yet been selected according to the README.

## 5. Suggested roadmap

These are proposed next steps, not claims that work has already been completed. Reprioritize after inspecting the current source and discussing the desired scope.

### Phase 1 — Audit and stabilize
- Inspect the complete repository tree and current source files.
- Run the application locally and check browser console/runtime errors.
- Verify keyboard, touch, junction selection, restart, labels, map, and quiz behavior.
- Check mobile layout, WebGL compatibility, and performance.
- Add concise setup and troubleshooting instructions.
- Add automated checks for airway graph integrity and navigation where practical.

### Phase 2 — Improve navigation and bronchoscopy interaction
- Improve scope steering, camera orientation, smooth transitions, and junction handling.
- Make branch selection intuitive on touchscreens and desktop.
- Improve the airway map and synchronize its position marker with the endoscopic view.
- Add clear landmarks and orientation cues.
- Provide reset, pause, and guided navigation controls.

### Phase 3 — Anatomical fidelity and content
- Identify a properly licensed, provenance-documented airway dataset.
- Evaluate CT-derived airway meshes and centerlines; do not substitute unverified anatomy.
- Validate laterality, lobar/segmental branching, labels, and paths with respiratory clinicians.
- Document the anatomical nomenclature and known model limitations.
- Keep schematic and anatomically validated model modes clearly distinguished.

### Phase 4 — Learning features
- Expand the quiz into structured identification and navigation tasks.
- Add scoring, feedback, difficulty levels, and progress tracking if appropriate.
- Add guided lessons and learning objectives.
- Keep educational explanations clinically reviewed.

### Phase 5 — Release readiness
- Test on Android phones, tablets, and desktop browsers.
- Optimize rendering, loading, and low-end device performance.
- Add accessibility and touch-target checks.
- Select and document a project license.
- Review third-party dependency and asset licenses.
- Publish deployment and versioning instructions.

## 6. Current development decisions

| Area | Current known decision |
|---|---|
| Application type | Browser-based educational prototype |
| Rendering | Three.js 0.170.0 |
| Module delivery | jsDelivr ES module |
| Backend | None documented |
| Database | None documented |
| Build system | No build step documented |
| Airway data | Schematic graph/centerlines in `airway.data.js` |
| Controls | Keyboard, touch joystick, branch buttons |
| Reference | BronchSim by Andrea Jonas, MD |
| Clinical status | Not validated; educational prototype only |
| Project-wide license | Not yet selected |

If source inspection reveals a different implementation, update this table rather than relying on assumptions.

## 7. Local development

The README documents this workflow:

```bash
git clone https://github.com/vikraman01/AirwayLab.git
cd AirwayLab
python -m http.server 8000
```

Open http://localhost:8000 in a modern WebGL-capable browser. The current Three.js CDN import requires internet access.

## 8. Handover instructions for the next conversation

When continuing AirwayLab development:

1. Start by reading this file and `README.md`, plus `NOTICE.md` before changing third-party attribution or assets.
2. Inspect the actual repository tree and relevant source files; do not assume this status file is a complete source audit.
3. Check the current branch and working state before making changes.
4. Reproduce reported bugs and inspect browser console/build output where relevant.
5. Preserve working features and avoid broad rewrites unless justified.
6. Make focused, testable changes and run available checks.
7. Do not claim a feature is implemented or tested unless verified.
8. Update this file with the actual changes, test results, known issues, and next concrete task before handing work over.

### Update this handover after every substantial change

Record:
- Date and milestone.
- Files added, changed, or removed.
- Features completed.
- Tests/checks run and their results.
- Known bugs or regressions.
- Decisions made and their rationale.
- The next recommended task.

## 9. Immediate next action

Implement a focused navigation-correctness milestone: gate branch selection until a junction is reached, align child centerlines with their actual parent junctions, and add graph/continuity tests. Do not begin by rebuilding the application from scratch.

## 10. Source audit — 2026-12-14

### Scope and verification level

Inspected the complete default-branch source files `index.html` and `airway.data.js`, plus `README.md`, `NOTICE.md`, and this handover file. The recursive Git tree contains only these five root-level files; there is no package manifest, test directory, CI workflow, or build configuration.

This was a **remote static source audit**. The application was not launched in a browser, and no live keyboard/touch interaction, WebGL rendering, Android device test, browser console check, or automated runtime test was performed. Do not describe runtime behavior as tested until those checks are run.

### Checks that passed

- The airway graph contains 28 branches and 89 centerline points.
- There is one root (`trachea`); all 28 branches are reachable from it.
- The graph has 27 parent-child edges and no broken parent/child references.
- Every parsed coordinate and radius is finite, every point has four values, and all radii are positive.
- The HTML contains 27 unique element IDs, with no duplicate IDs.
- All 19 literal JavaScript `$("...")` DOM lookups resolve to existing HTML IDs.

### Findings requiring attention

**P1 — Branch selection is not junction-gated**

- `renderUI()` displays child-branch buttons whenever the current node has children, regardless of `progress`.
- `selectChild()` also switches to a child without checking whether the camera has reached the branch point.
- This contradicts the README's documented junction-based workflow and permits premature branch changes.
- Recommended fix: make child selection available only at the end/junction state, while retaining a clear way to withdraw or reset.

**P1 — Parent/child centerline transitions are not consistently continuous**

- A static coordinate comparison found 9 of the 27 parent-to-child edges whose child's first centerline point differs from the parent's final point by more than 0.001 model units.
- The largest gap is 0.376 units (`right-main` → `right-upper`); other notable gaps include `bronchus-intermedius` → `right-middle` (0.164), `left-main` → `left-upper` (0.188), and `right-main` → `bronchus-intermedius` (0.104).
- Because `branchTo()` resets progress to zero on the selected child, these mismatches can cause the viewpoint to snap or jump at a branch transition.
- Recommended fix: explicitly model branch-point coordinates and ensure the selected child begins at the actual junction. Keep the data anatomical review separate; coordinate continuity alone does not validate anatomy.

**P2 — Per-point radius taper is not rendered**

- `airway.data.js` stores a radius value at each centerline point.
- `index.html` averages those values and passes the average as one constant radius to `THREE.TubeGeometry`.
- The saved radius profile is therefore discarded during mesh generation; tubes do not taper along a branch.
- Recommended fix: generate a tube mesh that interpolates radius along the curve, with geometry tests for positive radii and smooth transitions.

**P2 — Runtime failure handling is minimal**

- The Three.js renderer is initialized immediately, without a user-visible fallback for WebGL creation failure.
- Three.js is loaded from a version-pinned jsDelivr URL, so the current app depends on network access and CDN availability.
- Recommended fix: add a visible initialization/error state and document the online dependency. Consider offline packaging only if offline use becomes a requirement.

**P3 — Quiz is a basic identification prompt only**

- The current quiz displays four choices and feedback, but does not track score, attempts, completion, or progress.
- This matches the README's description of a basic quiz and is an enhancement opportunity, not a regression.

### Recommended next milestone: navigation correctness

Keep the next change set narrowly scoped:
1. Gate mouse/touch branch buttons and keyboard branch selection until the junction state is reached.
2. Align the parent/child branch-point coordinates in the schematic data and make branch transitions deterministic.
3. Add a small automated validation script for unique IDs, graph reachability, parent/child consistency, valid points/radii, and junction continuity.
4. Run the app in a real browser after changes and verify forward/back navigation, both carina choices, lobar/segmental choices, restart, labels, quiz, and touch controls.

Do not claim clinical or anatomical fidelity as part of this milestone. The dataset remains schematic and requires clinician review.

## 11. GitHub Pages hosting — 2026-12-14

### Hosting configuration committed

- Added `.github/workflows/deploy.yml` using GitHub Actions Pages deployment (configure-pages v5, upload-pages-artifact v3, deploy-pages v4).
- Deployment triggers on pushes to `main` and supports manual `workflow_dispatch`.
- Workflow permissions include `pages: write` and `id-token: write`.
- The workflow stages only `index.html` and `airway.data.js` into `_site`, adds `.nojekyll`, and uploads that static artifact. Repository documentation and workflow source are not part of the published artifact.
- Added `.nojekyll` at repository root as well.
- Added GitHub Pages setup and update instructions to `README.md`.

### Expected public URL

https://vikraman01.github.io/AirwayLab/

### Publication status

The repository-side workflow and documentation are committed, and GitHub Actions is triggering the workflow. The first deployment attempts reached `actions/configure-pages` but failed because Pages has not yet been enabled for this repository. The workflow's attempt to enable Pages automatically was rejected with `Resource not accessible by integration`; the connected GitHub integration cannot perform this repository-level Pages enablement.

**Required owner action:** open https://github.com/vikraman01/AirwayLab/settings/pages and set **Build and deployment → Source** to **GitHub Actions**. Then open https://github.com/vikraman01/AirwayLab/actions/workflows/deploy.yml and run **Deploy AirwayLab to GitHub Pages** on `main` (or let the next push trigger it).

**Do not mark the site as live until the deployment run succeeds and the URL has been checked.** Expected URL: https://vikraman01.github.io/AirwayLab/

### Runtime requirements

- Static GitHub Pages hosting; no server, database, or build framework.
- Modern browser with WebGL support.
- Internet access for the Three.js 0.170.0 jsDelivr ES module.

GitHub Pages hosting does not change the model's schematic, unvalidated, educational-only status.


## 12. Navigation correctness milestone — 2026-12-14

### Implemented

- Child branch buttons are now visibly locked until the current airway reaches the junction threshold. The UI explains how to unlock them.
- Keyboard left/right selection and touch-joystick branch selection use the same junction gate.
- The navigation function validates that a requested branch is actually a child of the current branch, and rejects premature selection.
- Single-child transitions remain automatic when the end of that branch is reached.
- Withdrawing away from a junction refreshes the UI and locks branch selection again.
- Corrected the nine discontinuous parent/child edges by making each affected child's first XYZ coordinate equal to its parent's terminal junction:
  - right main bronchus → right upper lobe bronchus
  - right main bronchus → bronchus intermedius
  - left main bronchus → left upper lobe bronchus
  - left main bronchus → left lower lobe bronchus
  - right upper lobe bronchus → B1, B2, and B3
  - bronchus intermedius → right middle and right lower lobe bronchi
- Added `tests/airway-data.test.mjs` using Node's built-in test runner. It checks unique IDs, valid points/radii, reciprocal graph references, reachability, acyclicity, and junction continuity.
- The GitHub Pages build workflow now runs the data validation suite before packaging/deployment. A failed graph check will block publication.

### Verification and limitations

- Static code edits were applied to `index.html` and `airway.data.js`; the changes are designed to preserve the existing static hosting architecture.
- GitHub Actions run 14 passed the graph-validation suite and deployed the navigation-correctness revision. The later radius-rendering changes are verified separately in run 21.
- No real-browser, WebGL, Android, keyboard, or touch-device session was available during this source-edit step. Runtime interaction and rendering still require a browser smoke test.
- The corrected coordinates guarantee mathematical continuity in the schematic graph only. They do not make the airway anatomy validated or patient-derived.
- The per-point radius profile is still stored but not yet used by the tube renderer.

### Files changed

- `index.html`
- `airway.data.js`
- `tests/airway-data.test.mjs` (new)
- `.github/workflows/deploy.yml`
- `README.md`
- `PROJECT_STATUS.md`

### Next recommended milestone

Implement radius-varying tube geometry and add graceful WebGL/CDN initialization error handling, followed by browser and Android-device checks. Keep the anatomy clearly marked as schematic until independently reviewed.


## 13. Radius rendering and startup resilience — 2026-12-14

### Implemented

- Added `airway.geometry.mjs`, a small geometry helper that interpolates per-point radius by cumulative centerline distance and builds a variable-radius tube using Three.js Frenet frames.
- Replaced constant-average-radius `TubeGeometry` construction with the variable-radius mesh. The rendered airway now uses the radius values stored in `airway.data.js`.
- Added a visible startup error panel for script/module loading failures and WebGL initialization errors. The WebGL renderer is also created inside an explicit try/catch.
- Extended the Node test suite to verify radius interpolation on unevenly spaced centerline points and clamping at both ends.
- Updated the Pages workflow to include `airway.geometry.mjs` in the published site.

### Verification and limitations

- GitHub Actions run 21 for commit `2667233a49bd4092bc65ae62c3455dde1d3f4375` completed successfully. The graph and junction checks, cumulative-distance radius interpolation tests, static artifact packaging, and GitHub Pages deployment all passed.
- Radius interpolation is tested independently, but the generated Three.js mesh has not yet been visually inspected in a real browser. Tube winding, inside-surface shading, and smoothness need a browser smoke test.
- The startup panel is intended to catch synchronous script/WebGL errors and script/module load failures; browser-specific error-event behavior should be checked on mobile and desktop.
- Radius tapering improves geometric use of the schematic data but does not establish anatomical accuracy.

### Files changed

- `index.html`
- `airway.geometry.mjs` (new)
- `tests/airway-data.test.mjs`
- `.github/workflows/deploy.yml`
- `README.md`
- `PROJECT_STATUS.md`

### Next recommended milestone

Run a browser smoke test on desktop and Android; inspect the tapered tube surface from inside the lumen; then add pause, guided navigation, and a structured quiz with scoring and progress history.


## 14. Scope steering and orientation cues — 2026-12-14

### Implemented

- Added `airway.controls.mjs` with pure helpers for bounded yaw/pitch look offsets and frame-rate-independent exponential smoothing.
- Added pointer drag-to-look on the endoscopic viewport. Dragging changes camera orientation without advancing or withdrawing along the airway.
- Added keyboard scope steering: J/L yaw left/right and I/K pitch up/down.
- Applied bounded look angles and eased motion to avoid abrupt camera jumps and unrestricted flipping.
- Scope orientation recentres automatically when entering a newly selected branch, withdrawing back to a parent branch, or restarting.
- Added a small rotating LOOK compass cue showing scope orientation relative to the airway centreline.
- Added a direction arrow to the schematic map. It follows the camera's current horizontal viewing direction rather than only marking the centreline tangent.
- Extended automated tests for angle clamping and frame-rate-independent damping.
- Updated GitHub Pages packaging to include the new controls module.

### Verification and limitations

- GitHub Actions run 29 passed after the scope-controls module was included. Run 30 for commit `4e96eace0f02ee70ea6084b2ba24c5acc11716ab` also completed successfully: graph checks, radius interpolation tests, scope-control tests, static packaging, and GitHub Pages deployment all passed.
- The source and CI validation are complete, but no interactive browser session or Android touchscreen test has been performed here. Verify drag-to-look, pointer cancellation, I/J/K/L controls, branch selection and joystick input on real devices.
- The map is a 2D schematic projection; its arrow indicates horizontal viewing direction and does not encode pitch or 3D orientation.
- Steering only changes the camera view. It does not move the scope laterally through airway geometry and must not be interpreted as physical scope simulation.

### Files changed

- `index.html`
- `airway.controls.mjs` (new)
- `tests/airway-data.test.mjs`
- `.github/workflows/deploy.yml`
- `README.md`
- `PROJECT_STATUS.md`

### Next recommended milestone

Add guided airway-identification routes and structured quiz scoring, then test the endoscopic view and controls in desktop and Android browsers. Keep all route content explicitly schematic pending expert anatomical review.
