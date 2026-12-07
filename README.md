# MeshWeave

Black-Earth view of every published Starlink spacecraft, plus gateway earth stations and a geometric laser/feeder mesh.

Not an official SpaceX, Starlink, or xAI product.

## Run

```bash
npm install
npm run dev
```

iOS: `open MeshWeave.xcodeproj` then Run. After web changes, `npm run ios:web` first. The WKWebView loads the bundled page on the internal `meshweaveweb://` scheme (not a public URL type).

Open http://localhost:5173

Public web build: https://vibealive.us/apps/meshweave/

```bash
cd /Users/ophase/vibealive.us
npm run sync:meshweave
npm run push
```

The dev server proxies CelesTrak. If the live feed is blocked, the app falls back to `public/data/starlink-omm.json`.

Refresh the snapshot:

```bash
npm run fetch-data
```

## Data

| Layer | Source |
| --- | --- |
| Satellite positions | [CelesTrak Supplemental GP](https://celestrak.org/NORAD/elements/supplemental/) fitted to SpaceX ephemerides; fallback [GP / TLE](https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=json) |
| FCC shells | Faint reference rings for the Gen2 shells in [FCC DA 26-36](https://docs.fcc.gov/public/attachments/DA-26-36A1.pdf) (Jan 9, 2026). Credit: FCC. |
| Capacity / power | SpaceX: V2 Mini ~96 Gbps down, V3 1,024 Gbps design target, lasers 100 Gbps sustained / 200 peak, ~9,000 lasers >42 PB/day (2024). Solar power is **est.** only: filed array area × 1361 W/m² × 18–22 % (assumed silicon cells), beginning of life. |
| SpaceX ephemerides | [api.starlink.com public files](https://api.starlink.com/public-files/ephemerides/README.md) — 72-hour Modified ITC, ~8 hour cadence. Too large to render directly; SupGP is the usable fit. |
| Gateways | [juliensimon/starlink-ground-stations](https://huggingface.co/datasets/juliensimon/starlink-ground-stations) (CC-BY-4.0), from FCC IBFS and community lists |
| Umbrella data intake (private builds only) | Paste, free link or file upload into a review queue (`public/data/umbrella-intake.json`), never the chart. Not in `npm run build` or the Release iOS bundle; in `npm run dev`, `npm run build:private` and Debug Simulator builds. See [docs/UMBRELLA-INTAKE.md](docs/UMBRELLA-INTAKE.md). `npm run umbrella:intake`, `npm run test:umbrella`. |

Gold lines are **not** Starlink traffic. Laser mesh: each working bird links to up to three nearest birds in its own shell (shortest first, degree-capped), about every hundredth bird also hops to the nearest bird in the shell above or below, and each link is lit by a stable, slowly re-rolling random draw weighted by distance, shell and inferred class, so the web stays unsaturated. Topology is built in a Web Worker; segments fully behind the limb are clipped in the vertex shader (drawing only; routing stays in-plane). Pulses along the links are a style. Feeder lines are one gateway to one satellite (25° mask). The Wi-Fi dish lock still holds two birds, briefly three, at handover.

Positions are SGP4 in ECEF, then mapped onto a sphere of radius 6378.137 km.

## Controls

- Top tools (circles): Stargazer, Ui, Information, Location (this dish), Equipment, Scintillate (twinkle; still under Reduce Motion), Capture
- Zoom: pinch on touch; trackpad pinch and two-finger / wheel scroll on Mac, the Simulator, and iPad trackpads
- One-finger drag: polar rotation and polar tilt (the globe stays centered). Pinch zooms; pinch out of a close limb view to leave horizon roll-in. Two-finger drag rolls the horizon. Location flies to a nadir shot over the terminal.
- Equipment is an icon column hanging in space (no panel). Polar, 53°, 43°, then VLEO sit at the top. Earth, Continents, and Galactic center sit in a three-tile stack at the bottom. Hue / luminosity float beside a selected tile (Laser mesh is luminosity only). On iPhone Duo held upright (fully open or tabletop), the 16 chips split into one column on the left edge and one on the right, skipping the crease. Notes on the right scroll vertically only.
- Laser mesh luminosity can paint the 53°, 43°, and VLEO shells; a shell you adjust or save keeps its own color.
- Tap a satellite for NORAD id, altitude, and a ~96 minute trail. Tap the card to dismiss. Globe taps pick spacecraft only. Location’s third tap drops the dish lock and its birds.
- Information and Ui cover the globe to the bottom of the screen. On iPhone Duo held sideways (partly open or fully open), the Ui text stays on the left screen with its dark backing fitted to the text, and the Ui pick buttons sit on the right screen, inboard of the Equipment column. The FCC concordance fills both screens there, with its writing and controls kept off the crease; Back returns to the Information article.
