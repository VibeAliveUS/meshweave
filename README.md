# GlobalWeave

Black-Earth view of every published Starlink spacecraft, plus gateway earth stations and a geometric laser/feeder mesh.

## Run

```bash
npm install
npm run dev
```

iOS: `open GlobalWeave.xcodeproj` then Run. After web changes, `npm run ios:web` first.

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

- Top tools (circles): Information, Location (this dish), Equipment, Ui, Capture
- One-finger drag: polar rotation and polar tilt (the globe stays centered). Pinch zooms; pinch out of a close limb view to leave horizon roll-in. Two-finger drag rolls the horizon. Location flies to a nadir shot over the terminal.
- Equipment is an icon column hanging in space (no panel). Polar, 53°, then 43° sit at the top. Earth, Continents, and Galactic center sit in a three-tile stack at the bottom. Hue / luminosity float beside a selected tile (Laser mesh is luminosity only). Notes on the right scroll vertically only.
- Laser mesh luminosity can paint both 53° and 43° shells; a shell you adjust or save keeps its own color.
- Tap a satellite for NORAD id, altitude, and a ~96 minute trail. Tap the card to dismiss. Globe taps pick spacecraft only. Location’s third tap drops the dish lock and its birds.
- Information and Ui cover the globe to the bottom of the screen.
