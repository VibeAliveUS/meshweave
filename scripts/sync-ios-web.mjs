#!/usr/bin/env node
/*
 * iOS web bundles:
 *   MeshWeave/Web       Release / TestFlight (and the fallback for any build). Public build: no intake panel.
 *   build/web-private   Mo's Debug builds on the Simulator (WebSchemeHandler, #if DEBUG). Includes the
 *                       umbrella data intake panel. Git-ignored, never copied into the app.
 * Afterwards it checks that the Release bundle has no intake code (scripts/check-intake-stripped.mjs).
 */
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const web = join(root, "MeshWeave", "Web");
const run = (args, env = {}) => {
  const r = spawnSync("npx", args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

run(["vite", "build"], { MESHWEAVE_PRIVATE: "" });
rmSync(web, { recursive: true, force: true });
mkdirSync(web, { recursive: true });
cpSync(dist, web, { recursive: true });
console.log("copied dist → MeshWeave/Web (Release, no intake)");

run(["vite", "build", "--outDir", "build/web-private", "--emptyOutDir"], { MESHWEAVE_PRIVATE: "1" });
console.log("built build/web-private (Debug Simulator, with intake)");

const check = spawnSync(process.execPath, [join(root, "scripts", "check-intake-stripped.mjs"), web], { stdio: "inherit" });
if (check.status !== 0) process.exit(check.status ?? 1);
