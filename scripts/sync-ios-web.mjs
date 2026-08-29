#!/usr/bin/env node
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const web = join(root, "GlobalWeave", "Web");

const build = spawnSync("npx", ["vite", "build"], { cwd: root, stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

rmSync(web, { recursive: true, force: true });
mkdirSync(web, { recursive: true });
cpSync(dist, web, { recursive: true });
console.log("copied dist → GlobalWeave/Web");
