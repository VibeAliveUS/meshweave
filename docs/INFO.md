# MeshWeave — Information

Live positions of every published Starlink spacecraft on a black Earth, propagated with SGP4 from public orbital data. Version 1.0. Not an official SpaceX, Starlink, or xAI product.

## Sky

Catalog from CelesTrak. Primary feed is Supplemental GP, which Dr. T.S. Kelso fits to SpaceX’s public ephemerides. Fallback is the operational GP / TLE group. SpaceX also posts 72-hour Modified ITC ephemeris files, refreshed about every eight hours, at [api.starlink.com](https://api.starlink.com/public-files/ephemerides/README.md).

The star shell is NASA Goddard SVS Deep Star Maps 2020 ([SVS 4851](https://svs.gsfc.nasa.gov/4851/)): Hipparcos-2, Tycho-2, and ESA Gaia DR2 in celestial coordinates, with help from the Yale Bright Star Catalog, UCAC3, and XHIP. It is locked to Earth and turns with sidereal time.

## Ground

Gateway markers come from [juliensimon/starlink-ground-stations](https://huggingface.co/datasets/juliensimon/starlink-ground-stations) (CC-BY-4.0): 250 operational, 53 planned. That dataset is compiled from FCC IBFS earth-station filings and the community list at Starlink Insider.

**Earth** is the night globe; you can recolor and dim it. **Continents** are glowing coastline outlines on top of it — a map, not political borders.

## This dish

On the iPhone and iPad app, join Starlink Wi-Fi so this device can reach the user terminal at `192.168.100.1`. The app then reads GPS and look angle (azimuth and elevation) on the LAN only. That look vector is drawn as beams from the dish into space, then matched to the nearest cataloged spacecraft. The display holds the active satellite and the previous one (make-before-break); a third beam can flash briefly at handover. The gold path is a modeled route from dish to serving satellite through laser hops to a gateway, locked to the active bird. Consumer firmware does not publish the live hop chain or a satellite ID — the lock is geometric.

The globe at [vibealive.us/apps/meshweave](https://vibealive.us/apps/meshweave) cannot poll `192.168.100.1` from the public web. Location there uses the browser’s geolocation and a modeled look at the highest bird. Real dish boresight stays in the App Store build on Starlink Wi-Fi.

## Gold lines

Starlink does not publish live per-user traffic. The laser mesh is an in-plane necklace inside each operational shell, hidden where Earth blocks the line of sight. Shells do not cross-link. Raising and deorbit birds are not linked. Mesh brightness can cover the 53°, 43°, and VLEO shells. Each live gateway locks to one satellite, and each satellite to at most one gateway. The Wi-Fi dish lock can hold two birds, briefly three, at handover. This is not SpaceX routing.

## Umbrella data intake

Collapsed under the FCC section. Paste article text or a free link, or add a file (.txt, .html, .pdf). Figures go to a review queue with their source, never straight into the umbrella chart. Free sources only; no sign-ins. One news report stays an estimate until a second source agrees, and merger or deal terms always wait for approval. See [UMBRELLA-INTAKE.md](UMBRELLA-INTAKE.md).

## Error

SGP4 is an approximation. Maneuvers, drag, and stale elements show up as kilometers of error — typically about a degree at shell altitude. Tap a spacecraft for name, NORAD id, and current altitude.

## Credits

Conceived and designed by Anthony Taves. Copyright © 2026 Anthony Taves. Written with Grok, from xAI.

Anthony Taves publishes software for iPhone at [vibealive.us](https://vibealive.us).

Privacy: [vibealive.us/privacy/meshweave.html](https://vibealive.us/privacy/meshweave.html). Support: [vibealive.us/support.html](https://vibealive.us/support.html).

Contact: [support@vibealive.us](mailto:support@vibealive.us).

CelesTrak (Dr. T.S. Kelso) — Supplemental GP and GP / TLE — [celestrak.org](https://celestrak.org/).

SpaceX public Starlink ephemerides (72-hour Modified ITC) at [api.starlink.com](https://api.starlink.com/public-files/ephemerides/README.md).

NASA/Goddard SVS Deep Star Maps 2020 (SVS 4851). Visualizations by Ernie Wright (USRA). Gaia DR2: ESA/Gaia/DPAC. Constellation figures based on IAU figures by Alan MacRobert (Sky and Telescope; Roger Sinnott and Rick Fienberg). [svs.gsfc.nasa.gov/4851](https://svs.gsfc.nasa.gov/4851/).

Starlink ground stations: [juliensimon/starlink-ground-stations](https://huggingface.co/datasets/juliensimon/starlink-ground-stations), Hugging Face, 2026, CC-BY-4.0. Sources: FCC IBFS; [Starlink Insider](https://starlinkinsider.com/starlink-gateway-locations/); OpenStreetMap Nominatim.

three.js 0.170.0 — MIT — [github.com/mrdoob/three.js](https://github.com/mrdoob/three.js).

satellite.js 6.0.2 (SGP4/SDP4) — MIT — [github.com/shashwatak/satellite-js](https://github.com/shashwatak/satellite-js).

IBM Plex Sans and IBM Plex Mono — SIL OFL — [github.com/IBM/plex](https://github.com/IBM/plex).

Galactic plane and Sagittarius A* use NASA SVS 4851 Gaia shell. J2000 for Sgr A*: RA 17h 45m 40s, Dec −29° 00′ 28″. Hammer teaching map: [The Globe in Milky-Way Projection](https://www.physik.uzh.ch/~psaha/mus/globemw/) (Prasenjit Saha, 2016). The ring is a didactic Schwarzschild lens of the Gaia shell — not a science-grade Kerr render. Science-grade: [Synchray.jl](https://github.com/aplavin/Synchray.jl) / [blackhole.plav.in](https://blackhole.plav.in) (Alexander Plavin, MIT). True Sgr A* shadow ~50 μas — the in-app ring is scaled so Earth can occult it.

Not an official SpaceX, Starlink, NASA, ESA, IBM, EHT, or xAI product.
