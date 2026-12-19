#!/bin/sh
# Rebuilds a game's press-kit zip from its public assets.
# Usage: scripts/build-press-kit.sh stable-stakes
set -eu
slug="${1:?game slug, e.g. stable-stakes}"
cd "$(dirname "$0")/../public/$slug/assets"
out="$slug-press-kit.zip"
rm -f "$out"
zip -q -X -r "$out" app-icon-1024.png app-icon-512.png title-hero-1320x1000.png title-screen-1320x2868.png \
  screenshots-framed screenshots-raw video -x '*.DS_Store'
ls -l "$out"
