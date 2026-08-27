# OrbitWeave

Black-Earth view of every published Starlink spacecraft, plus gateway earth stations and a geometric laser/feeder mesh.

## Run

```bash
npm install
npm run dev
```

iOS: `open OrbitWeave.xcodeproj` then Run. After web changes, `npm run ios:web` first.

Open http://localhost:5173

The dev server proxies CelesTrak. If the live feed is blocked, the app falls back to `public/data/starlink-omm.json`.

Refresh the snapshot:

```bash
npm run fetch-data
```

## Data

| Layer | Source |
| --- | --- |
| Satellite positions | [CelesTrak Supplemental GP](https://celestrak.org/NORAD/elements/supplemental/) fitted to SpaceX ephemerides; fallback [GP / TLE](https://celestrak.org/NORAD/elements/gp.php?GROUP=starlink&FORMAT=json) |
| SpaceX ephemerides | [api.starlink.com public files](https://api.starlink.com/public-files/ephemerides/README.md) — 72-hour Modified ITC, ~8 hour cadence. Too large to render directly; SupGP is the usable fit. |
| Gateways | [juliensimon/starlink-ground-stations](https://huggingface.co/datasets/juliensimon/starlink-ground-stations) (CC-BY-4.0), from FCC IBFS and community lists |

Gold lines are **not** Starlink traffic. Laser mesh is in-plane neighbors plus adjacent-plane crosslinks inside laser range. Feeder lines go from each live gateway to the satellite with the highest elevation (25° mask).

Positions are SGP4 in ECEF, then mapped onto a sphere of radius 6378.137 km.

## Controls

- Top bar: Information, Location (this dish), Equipment (layers), Interface (gestures)
- One-finger drag: polar rotation and polar tilt (the globe stays centered). Pinch zooms; two-finger drag rolls the horizon. Location flies to a nadir shot over the terminal.
- Equipment opens a two-column layer grid. Swipe the tiles up to dismiss the tray and any notes. Scroll the right-hand page to read — that does not close it.
- Tap a satellite for NORAD id, altitude, and a ~96 minute trail
