#!/usr/bin/env bash
# Generate WebP variants of site images (originals stay as JPEG fallbacks).
# Uses the local ffmpeg in .tools/ (see compress-videos.sh) or ffmpeg on PATH.
#
#   ./scripts/optimize-images.sh          # only builds missing variants
#   FORCE=1 ./scripts/optimize-images.sh  # rebuild everything
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FFMPEG="$ROOT/.tools/ffmpeg"
[ -x "$FFMPEG" ] || FFMPEG="$(command -v ffmpeg)"
ASSETS="$ROOT/website/assets"

webp() { # in out width quality
  local in="$1" out="$2" w="$3" q="$4"
  if [ -f "$out" ] && [ -z "${FORCE:-}" ]; then return; fi
  "$FFMPEG" -loglevel error -y -i "$in" -vf "scale='min($w,iw)':-2:flags=lanczos" \
    -c:v libwebp -quality "$q" -compression_level 6 -preset photo "$out"
  echo "  $(basename "$out")  $(du -h "$out" | cut -f1)"
}

echo "Renders (full + 800w)"
for f in "$ASSETS"/images/*.jpg; do
  b="${f%.jpg}"
  webp "$f" "$b.webp" 1920 78
  webp "$f" "$b-800.webp" 800 74
done

echo "Floor plans (full + 1200w)"
for f in "$ASSETS"/plans/*.jpg; do
  b="${f%.jpg}"
  webp "$f" "$b.webp" 2400 85
  webp "$f" "$b-1200.webp" 1200 82
done

echo "Hero poster (1280w)"
webp "$ASSETS/images/aerial-evening.jpg" "$ASSETS/images/aerial-evening-1280.webp" 1280 72

echo "Social share image (1200x630 JPEG)"
OG="$ASSETS/images/og-anandam-ranchi.jpg"
if [ ! -f "$OG" ] || [ -n "${FORCE:-}" ]; then
  "$FFMPEG" -loglevel error -y -i "$ASSETS/images/aerial-evening.jpg" \
    -vf "scale=1260:-2:flags=lanczos,crop=1200:630" -q:v 3 "$OG"
  echo "  $(basename "$OG")  $(du -h "$OG" | cut -f1)"
fi
