#!/usr/bin/env python3
"""Create the MeshWeave App Store Connect record and fill listing fields."""
from __future__ import annotations

import json
import os
import subprocess
import tempfile
import time
from pathlib import Path

import jwt

KEY_ID = "HFKK7UPX8X"
ISSUER = "012204dc-505d-4931-8acd-aee3284d061c"
P8 = Path.home() / ".appstoreconnect" / "private_keys" / "AuthKey_HFKK7UPX8X.p8"
BASE = "https://api.appstoreconnect.apple.com"
BUNDLE_ID = "us.vibealive.meshweave"
APP_NAME = "MeshWeave"
SKU = "orbitweave-ios"
PRIVACY = "https://vibealive.us/privacy/meshweave.html"
SUPPORT = "https://vibealive.us/support.html"
MARKETING = "https://vibealive.us"
COPYRIGHT = "© 2026 Anthony Taves"
# Review contact phone is not stored in the repo. Set ASC_REVIEW_PHONE to send one.
PHONE = os.environ.get("ASC_REVIEW_PHONE", "").strip()
EMAIL = "support@vibealive.us"
FIRST = "Anthony"
LAST = "Taves"

SUBTITLE = "Live satellite mesh globe"
PROMO = (
    "A live SGP4 globe of every published Starlink spacecraft, gateways, and a geometric laser mesh. "
    "Optional lock to your dish on the local network."
)
DESCRIPTION = """MeshWeave is a live globe of the Starlink constellation for iPhone and iPad.

It plots every published Starlink spacecraft from public CelesTrak element sets on a dark Earth, with gateway earth stations and a geometric laser / feeder mesh. Drag to spin. Pinch to zoom. The globe stays centered.

Optional This dish reads GPS and look angle from a Starlink user terminal on your LAN and draws a holographic beam to the spacecraft it is tracking. Location is used only on this device, and only if the terminal does not publish GPS.

Gold laser lines are a geometric model, not live Starlink traffic. This is not an official SpaceX, Starlink, or xAI product.

Designed by Anthony Taves. Made with Grok, from xAI."""
KEYWORDS = "starlink,satellite,globe,orbit,constellation,space,leo,dish,earth,gps"
WHATS_NEW = "First release. Live satellite mesh globe, optional dish lock, pinch to zoom."
REVIEW = """MeshWeave is a visualization of public Starlink orbital data.

The globe works without a dish: CelesTrak Supplemental GP / GP over HTTPS, bundled snapshot fallback, public gateway list.

Optional This dish: join Starlink Wi-Fi so the phone can reach 192.168.100.1 on the LAN. Grant Local Network. Location When In Use is optional and only used if the terminal does not publish GPS. Coordinates stay on device.

Not an official SpaceX / Starlink / xAI product. Free. No account. No ads. No in-app purchases. ITSAppUsesNonExemptEncryption is false (HTTPS + local HTTP to the dish).

Reviewer can run on Simulator or device without hardware. Dish lock is optional.
"""


def token() -> str:
    now = int(time.time())
    return jwt.encode(
        {"iss": ISSUER, "iat": now, "exp": now + 19 * 60, "aud": "appstoreconnect-v1"},
        P8.read_text(),
        algorithm="ES256",
        headers={"kid": KEY_ID, "typ": "JWT"},
    )


def req(method: str, path: str, body=None):
    url = path if path.startswith("http") else BASE + path
    cmd = ["curl", "-gsS", "-X", method, "--max-time", "60", "-w", "\nHTTPSTATUS:%{http_code}"]
    headers = {"Authorization": f"Bearer {token()}", "Content-Type": "application/json"}
    tmp = None
    if body is not None:
        tmp = tempfile.NamedTemporaryFile(prefix="asc-", suffix=".json", delete=False)
        tmp.write(json.dumps(body).encode())
        tmp.close()
        cmd += ["--data-binary", f"@{tmp.name}"]
    for k, v in headers.items():
        cmd += ["-H", f"{k}: {v}"]
    cmd.append(url)
    try:
        out = subprocess.check_output(cmd, stderr=subprocess.STDOUT)
    except subprocess.CalledProcessError as e:
        out = e.output
    finally:
        if tmp:
            Path(tmp.name).unlink(missing_ok=True)
    text = out.decode("utf-8", "replace")
    payload, _, status_s = text.rpartition("HTTPSTATUS:")
    status = int(status_s.strip() or "0")
    try:
        data = json.loads(payload) if payload.strip() else {}
    except json.JSONDecodeError:
        data = {"raw": payload}
    if status >= 400:
        print(f"ERR {method} {path} {status}")
        print(json.dumps(data, indent=2)[:4000])
    return status, data


def find_bundle():
    st, data = req("GET", f"/v1/bundleIds?filter[identifier]={BUNDLE_ID}&limit=10")
    for b in data.get("data") or []:
        if b["attributes"].get("identifier") == BUNDLE_ID:
            return b
    return None


def find_app():
    st, data = req("GET", "/v1/apps?limit=200")
    for a in data.get("data") or []:
        bid = a["attributes"].get("bundleId")
        name = a["attributes"].get("name")
        if bid == BUNDLE_ID or name == APP_NAME:
            return a
    return None


def ensure_bundle():
    existing = find_bundle()
    if existing:
        print("bundle exists", existing["id"])
        return existing
    st, data = req(
        "POST",
        "/v1/bundleIds",
        {
            "data": {
                "type": "bundleIds",
                "attributes": {
                    "identifier": BUNDLE_ID,
                    "name": APP_NAME,
                    "platform": "IOS",
                },
            }
        },
    )
    if st >= 400:
        # retry UNIVERSAL
        st, data = req(
            "POST",
            "/v1/bundleIds",
            {
                "data": {
                    "type": "bundleIds",
                    "attributes": {
                        "identifier": BUNDLE_ID,
                        "name": APP_NAME,
                        "platform": "UNIVERSAL",
                    },
                }
            },
        )
    b = data.get("data")
    print("bundle created", b and b.get("id"), st)
    return b


def ensure_app(bundle):
    existing = find_app()
    if existing:
        print("app exists", existing["id"], existing["attributes"].get("bundleId"))
        return existing
    st, data = req(
        "POST",
        "/v1/apps",
        {
            "data": {
                "type": "apps",
                "attributes": {
                    "name": APP_NAME,
                    "primaryLocale": "en-US",
                    "sku": SKU,
                },
                "relationships": {
                    "bundleId": {"data": {"type": "bundleIds", "id": bundle["id"]}},
                },
            }
        },
    )
    app = data.get("data")
    print("app created", app and app.get("id"), st)
    return app


def ensure_version(app_id: str):
    st, data = req("GET", f"/v1/apps/{app_id}/appStoreVersions?limit=20")
    for v in data.get("data") or []:
        if v["attributes"].get("versionString") == "1.0" and v["attributes"].get("platform") == "IOS":
            print("version exists", v["id"], v["attributes"].get("appStoreState"))
            return v
    st, data = req(
        "POST",
        "/v1/appStoreVersions",
        {
            "data": {
                "type": "appStoreVersions",
                "attributes": {
                    "platform": "IOS",
                    "versionString": "1.0",
                    "copyright": COPYRIGHT,
                    "releaseType": "MANUAL",
                },
                "relationships": {"app": {"data": {"type": "apps", "id": app_id}}},
            }
        },
    )
    v = data.get("data")
    print("version created", v and v.get("id"), st)
    return v


def fill_version_localization(version_id: str):
    st, data = req("GET", f"/v1/appStoreVersions/{version_id}/appStoreVersionLocalizations")
    loc = None
    for item in data.get("data") or []:
        if item["attributes"].get("locale") == "en-US":
            loc = item
            break
    if not loc:
        st, data = req(
            "POST",
            "/v1/appStoreVersionLocalizations",
            {
                "data": {
                    "type": "appStoreVersionLocalizations",
                    "attributes": {"locale": "en-US"},
                    "relationships": {
                        "appStoreVersion": {"data": {"type": "appStoreVersions", "id": version_id}}
                    },
                }
            },
        )
        loc = data.get("data")
    if not loc:
        print("no localization")
        return
    st, data = req(
        "PATCH",
        f"/v1/appStoreVersionLocalizations/{loc['id']}",
        {
            "data": {
                "type": "appStoreVersionLocalizations",
                "id": loc["id"],
                "attributes": {
                    "description": DESCRIPTION,
                    "keywords": KEYWORDS,
                    "marketingUrl": MARKETING,
                    "promotionalText": PROMO,
                    "supportUrl": SUPPORT,
                    "whatsNew": WHATS_NEW,
                },
            }
        },
    )
    print("version localization", st)


def fill_app_info(app_id: str):
    st, data = req("GET", f"/v1/apps/{app_id}/appInfos")
    infos = data.get("data") or []
    if not infos:
        print("no appInfos")
        return
    info = infos[0]
    # subtitle + privacy on appInfoLocalization
    st, locs = req("GET", f"/v1/appInfos/{info['id']}/appInfoLocalizations")
    loc = None
    for item in locs.get("data") or []:
        if item["attributes"].get("locale") == "en-US":
            loc = item
            break
    if not loc and locs.get("data"):
        loc = locs["data"][0]
    if loc:
        st, data = req(
            "PATCH",
            f"/v1/appInfoLocalizations/{loc['id']}",
            {
                "data": {
                    "type": "appInfoLocalizations",
                    "id": loc["id"],
                    "attributes": {
                        "name": APP_NAME,
                        "subtitle": SUBTITLE,
                        "privacyPolicyUrl": PRIVACY,
                    },
                }
            },
        )
        print("appInfo localization", st, loc["id"])
    # category
    st, cats = req("GET", "/v1/appCategories?limit=50")
    nav = None
    for c in cats.get("data") or []:
        if c["id"] in ("NAVIGATION", "EDUCATION", "REFERENCE"):
            print("cat", c["id"], c["attributes"])
        if c["id"] == "NAVIGATION":
            nav = c
    if nav:
        st, data = req(
            "PATCH",
            f"/v1/appInfos/{info['id']}",
            {
                "data": {
                    "type": "appInfos",
                    "id": info["id"],
                    "relationships": {
                        "primaryCategory": {"data": {"type": "appCategories", "id": nav["id"]}}
                    },
                }
            },
        )
        print("primaryCategory", st)


def fill_review(version_id: str):
    st, data = req("GET", f"/v1/appStoreVersions/{version_id}/appStoreReviewDetail")
    detail = data.get("data")
    attrs = {
        "contactFirstName": FIRST,
        "contactLastName": LAST,
        "contactEmail": EMAIL,
        "demoAccountRequired": False,
        "notes": REVIEW,
    }
    if PHONE:
        attrs["contactPhone"] = PHONE
    if detail:
        st, data = req(
            "PATCH",
            f"/v1/appStoreReviewDetails/{detail['id']}",
            {"data": {"type": "appStoreReviewDetails", "id": detail["id"], "attributes": attrs}},
        )
        print("review PATCH", st)
        return
    st, data = req(
        "POST",
        "/v1/appStoreReviewDetails",
        {
            "data": {
                "type": "appStoreReviewDetails",
                "attributes": attrs,
                "relationships": {
                    "appStoreVersion": {"data": {"type": "appStoreVersions", "id": version_id}}
                },
            }
        },
    )
    print("review POST", st)


def fill_encryption(version_id: str):
    # usesNonExemptEncryption on the version
    st, data = req(
        "PATCH",
        f"/v1/appStoreVersions/{version_id}",
        {
            "data": {
                "type": "appStoreVersions",
                "id": version_id,
                "attributes": {"copyright": COPYRIGHT},
            }
        },
    )
    print("version copyright", st)
    st, data = req("GET", f"/v1/appStoreVersions/{version_id}")
    print("version attrs", json.dumps(data.get("data", {}).get("attributes", {}), indent=2)[:1500])


def main():
    bundle = ensure_bundle()
    if not bundle:
        raise SystemExit("no bundle")
    app = ensure_app(bundle)
    if not app:
        raise SystemExit("no app")
    app_id = app["id"]
    print("APP_ID", app_id)
    version = ensure_version(app_id)
    if not version:
        raise SystemExit("no version")
    vid = version["id"]
    fill_version_localization(vid)
    fill_app_info(app_id)
    fill_review(vid)
    fill_encryption(vid)
    print("ASC_URL", f"https://appstoreconnect.apple.com/apps/{app_id}")
    Path("/tmp/meshweave-asc.json").write_text(
        json.dumps({"appId": app_id, "versionId": vid, "bundleId": BUNDLE_ID}, indent=2)
    )


if __name__ == "__main__":
    main()
