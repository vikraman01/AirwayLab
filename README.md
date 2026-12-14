# AirwayLab

AirwayLab is a browser-based educational prototype for bronchoscopic airway orientation and navigation.

## Current milestone: centerline-driven navigation prototype

The interaction design takes inspiration from [BronchSim by Andrea Jonas, MD](https://github.com/andreajonas/bronchsimulator): first-person airway navigation, an airway map, joystick/keyboard controls, anatomical labels, and quiz-style learning.

AirwayLab currently implements:
- A branch graph stored separately in `airway.data.js`
- A first-person endoscopic camera that follows each branch centerline
- Trachea, carina, right and left main bronchi, lobar bronchi, and labelled segmental branch placeholders
- A schematic airway map with current-position marker
- Keyboard navigation (W/S or arrow keys), touch joystick, and branch selection at junctions
- Explore mode, label toggle, and a basic airway identification quiz

**Important model limitation:** the current centerlines and radii are original schematic placeholders. They are not extracted from CT, not anatomically validated, and not suitable for clinical planning or procedural rehearsal. The segment names are educational labels and need review by respiratory clinicians.

## Run locally

Three.js is loaded from jsDelivr as an ES module, so an internet connection is required. Serve the project over HTTP:

```bash
git clone https://github.com/vikraman01/AirwayLab.git
cd AirwayLab
python -m http.server 8000
```

Open http://localhost:8000 in a modern WebGL-capable browser. No backend, database, login, or build step is currently required.

## Controls

- **W / Up arrow:** advance along the current airway.
- **S / Down arrow:** withdraw.
- **A / Left arrow and D / Right arrow:** choose a branch at a junction.
- **Touch joystick:** advance/withdraw and select a side at a junction.
- **Branch buttons:** directly select an available child branch.
- **Labels:** show or hide airway names.
- **Quiz:** identify the airway currently displayed.
- **Restart:** return to the trachea and clear the navigation history.

## Next development steps

1. Replace schematic centerlines with a properly licensed, clinician-reviewed CT-derived airway mesh and centerline graph.
2. Validate branch laterality, segment labels, and navigation paths against an accepted anatomical reference.
3. Improve the endoscopic rendering, scope steering, smooth junction transitions, and branch selection.
4. Add structured quiz scoring, challenge tasks, and progress tracking.
5. Test on Android phones, tablets, and desktop browsers.

## Reference and attribution

The navigation concept was informed by **BronchSim**, created by Andrea Jonas, MD. BronchSim's repository and live application are linked below:

- https://github.com/andreajonas/bronchsimulator
- https://bronchsimulator.com/

This AirwayLab milestone does **not** copy BronchSim's application source, CT-derived airway model, centerline dataset, or visual assets. The AirwayLab airway graph is a newly authored schematic placeholder. If BronchSim code or model assets are incorporated in a future version, the applicable CC BY 4.0 terms and the model creators' attribution requirements must be followed. See [NOTICE.md](NOTICE.md).

## Scope and safety

AirwayLab is an educational software prototype, not a validated bronchoscopy simulator. It does not reproduce patient-specific anatomy, realistic mucosa, pathology, bleeding, secretions, haptics, or clinical decision-making. Do not use it for patient care, diagnosis, or procedural planning. Any anatomical data and teaching content must be reviewed by qualified clinicians before educational deployment.

## Dependencies

- Three.js 0.170.0 (ES module loaded from jsDelivr)
- WebGL-capable modern browser

## License

A project-wide open-source license has not yet been selected. Do not assume that the reference project's license applies to AirwayLab's original code or data.
