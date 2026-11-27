#!/bin/bash
# Hinge routing tests (pure Swift, macOS): compiles MWRouting.swift + the test runner and runs it.
# The page side (src/routing.ts) is covered by `npm test` (scripts/routing.test.ts).
set -euo pipefail
cd "$(dirname "$0")/../.."
export DEVELOPER_DIR="${DEVELOPER_DIR:-/Applications/Xcode.app/Contents/Developer}"
out="$(mktemp -d)/mwrouting-tests"
xcrun swiftc -O -o "$out" MeshWeave/MWRouting.swift Tools/hinge/MWRoutingTests/main.swift
"$out"
