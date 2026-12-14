# AirwayLab

AirwayLab is a browser-based educational prototype for bronchoscopic airway orientation and navigation.

## Current milestone: 3D navigation prototype

- Three-dimensional schematic bronchial tree with trachea, carina, right and left main bronchi, and selected lobar bronchi.
- Tapered tubular airway geometry and simple tracheal cartilage-ring landmarks.
- Anatomy view with mouse/touch orbit, pan, and zoom.
- Endoscopic-style first-person camera positions for the selected airway.
- Selectable airway landmarks, branch navigation, advance/withdraw, reset, and session counters.
- Responsive layout designed for desktop and mobile browsers.

## Run locally

AirwayLab uses Three.js ES modules loaded from jsDelivr, so an internet connection is required. Serve the project over HTTP rather than opening the HTML file directly:

```bash
git clone https://github.com/vikraman01/AirwayLab.git
cd AirwayLab
python -m http.server 8000
```

Then open http://localhost:8000 in a modern browser with WebGL support.

No build step, backend, database, or login is required for this prototype.

## Navigation

- **Anatomy view:** drag to rotate, scroll or pinch to zoom, and select turquoise landmarks.
- **Endoscopic view:** use Advance, Withdraw, or the branch list to move the camera to the selected airway.
- **Overview:** returns to the full-tree anatomy view.
- **Reset:** restarts the session at the trachea and clears the session counters.

## Development roadmap

1. Improve anatomical fidelity with clinician-reviewed airway geometry and segmental branching.
2. Add a structured systematic airway inspection pathway and guided cases.
3. Add learning checkpoints, assessment questions, scoring, and session review.
4. Add optional teaching cases with clearly labelled normal and abnormal examples.
5. Evaluate performance and usability on mobile devices and lower-powered hardware.

## Scope and safety

This is a schematic learning aid, not a validated bronchoscopy simulator. Geometry, branch dimensions, views, and navigation are illustrative and are not anatomically validated. It does not reproduce realistic mucosa, pathology, bleeding, secretions, haptics, or clinical decision-making. It must not be used to guide patient care or replace hands-on training under qualified supervision. Clinical anatomy and teaching content should be reviewed by qualified respiratory clinicians before educational deployment.

## Dependencies

- Three.js 0.170.0 (loaded as ES modules from jsDelivr)
- WebGL-capable modern browser

## License

No open-source license has been added yet. A license must be selected and added before the project is distributed for reuse or contributions are accepted.
