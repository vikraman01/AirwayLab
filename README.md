# AirwayLab

AirwayLab is a browser-based educational prototype for bronchoscopic airway orientation and navigation.

## Current milestone: centerline-driven navigation prototype

The interaction design takes inspiration from [BronchSim by Andrea Jonas, MD](https://github.com/andreajonas/bronchsimulator): first-person airway navigation, an airway map, joystick/keyboard controls, anatomical labels, and quiz-style learning.

AirwayLab currently implements:
- A separate branch graph and centerline dataset in `airway.data.js`
- Radius-varying airway tubes that interpolate the saved per-point radius profile
- A visible startup error panel for WebGL initialization and script-loading failures
- Scope yaw and pitch steering using drag-to-look or I/J/K/L keys
- A rotating scope-orientation cue and a map arrow indicating current viewing direction
- A first-person endoscopic camera that follows each branch centerline
- Trachea, carina, right and left main bronchi, lobar bronchi, and labelled segmental branch placeholders
- A schematic airway map with a current-position marker
- Keyboard navigation (W/S or arrow keys), touch joystick, and branch selection at junctions
- Explore mode, label toggle, and a basic airway identification quiz

**Important model limitation:** the current centerlines and radii are original schematic placeholders. They are not extracted from CT, not anatomically validated, and not suitable for clinical planning or procedural rehearsal. Segment names are educational labels and need review by respiratory clinicians.

## Run locally

Three.js is loaded from jsDelivr as an ES module, so an internet connection is required. Serve the project over HTTP:

```bash
git clone https://github.com/vikraman01/AirwayLab.git
cd AirwayLab
python -m http.server 8000
```

Open http://localhost:8000 in a modern WebGL-capable browser. No backend, database, login, or build step is currently required.

## Publish with GitHub Pages

AirwayLab is a static site and does not require a server, backend, database, or build framework. The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that publishes the app files to GitHub Pages whenever changes are pushed to `main`, and can also be started manually from the Actions tab.

**Expected site URL:** https://vikraman01.github.io/AirwayLab/

### First-time setup

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source if it is not already selected.
3. Open the **Actions** tab and select **Deploy AirwayLab to GitHub Pages**.
4. If the workflow has not started automatically, choose **Run workflow** on the `main` branch.
5. Wait for the deploy job to complete successfully. The deployed URL will be shown in the workflow's `github-pages` environment.

The workflow packages only `index.html` and `airway.data.js`; it does not publish repository documentation or workflow files. A `.nojekyll` marker is added to the generated site artifact.

### Updating the published site

Push changes to `index.html` or `airway.data.js` on `main`. GitHub Actions will deploy the updated static site automatically. Check **Actions → Deploy AirwayLab to GitHub Pages** for deployment status and logs.

### Hosting requirements

- GitHub Pages enabled for this repository.
- A modern browser with WebGL support.
- Internet access, because Three.js 0.170.0 is loaded from jsDelivr.

GitHub Pages hosting does not make the airway model anatomically validated or suitable for clinical use. See the safety limitations below.

## Controls

- **W / Up arrow:** advance along the current airway.
- **S / Down arrow:** withdraw.
- **Drag on the airway view:** look left/right and up/down without moving the scope position.
- **J / L:** yaw left/right; **I / K:** pitch up/down. Movement is eased and bounded to avoid unrestricted flipping.
- **A / Left arrow and D / Right arrow:** select the first or last branch only after reaching a junction.
- **Touch joystick:** advance/withdraw; move left or right and release at a junction to choose a branch.
- **Branch buttons:** available child branches are shown but remain locked until the junction is reached.
- **Labels:** show or hide airway names.
- **Quiz:** identify the airway currently displayed.
- **Restart:** return to the trachea and clear navigation history.

## Validate the airway graph

Run the built-in Node.js checks from the repository root:

```bash
node --test tests/airway-data.test.mjs
```

The checks validate unique branch IDs, valid centerline coordinates and radii, reciprocal parent/child references, graph reachability, acyclicity, exact parent-to-child junction continuity, cumulative-distance radius interpolation, and bounded/smoothed scope-look controls. These structural checks do not establish anatomical accuracy.

## Next development steps

1. Replace schematic centerlines with a properly licensed, clinician-reviewed CT-derived airway mesh and centerline graph.
2. Validate branch laterality, segment labels, and navigation paths against accepted anatomical references.
3. Improve endoscopic rendering, scope steering, smooth junction transitions, and branch selection.
4. Render the per-point airway radius profile so the schematic airway tapers along each centerline.
5. Add structured quiz scoring, challenge tasks, and progress tracking.
6. Test on Android phones, tablets, and desktop browsers.

## Reference and attribution

The navigation concept was informed by **BronchSim**, created by Andrea Jonas, MD:

- https://github.com/andreajonas/bronchsimulator
- https://bronchsimulator.com/

This AirwayLab milestone does **not** copy BronchSim's application source, CT-derived airway model, centerline dataset, or visual assets. The AirwayLab airway graph is a newly authored schematic placeholder. If BronchSim code or model assets are incorporated in a future version, the applicable CC BY 4.0 terms and the model creators' attribution requirements must be followed. See [NOTICE.md](NOTICE.md).

## Scope and safety

AirwayLab is an educational software prototype, not a validated bronchoscopy simulator. It does not reproduce patient-specific anatomy, realistic mucosa, pathology, bleeding, secretions, haptics, or clinical decision-making. Do not use it for patient care, diagnosis, or procedural planning. Any anatomical data and teaching content must be reviewed by qualified clinicians before educational deployment.

## Dependencies

- Three.js 0.170.0 (ES module loaded from jsDelivr)
- WebGL-capable modern browser
- Internet access to load Three.js; the page now displays a startup message if initialization fails

## License

A project-wide open-source license has not yet been selected. Do not assume that the reference project's license applies to AirwayLab's original code or data.
