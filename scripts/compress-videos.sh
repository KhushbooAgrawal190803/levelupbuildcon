#!/usr/bin/env bash
# Compress site videos for web deploy: H.264 + AAC, faststart, target under 100 MB.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FF="${FFMPEG:-$ROOT/.tools/ffmpeg}"
VIDEOS="$ROOT/website/assets/videos"

if [[ ! -x "$FF" ]]; then
  echo "ffmpeg not found at $FF"
  exit 1
fi

compress() {
  local input="$1"
  local output="$2"
  local vbitrate="$3"   # e.g. 2500k
  local maxrate="$4"    # e.g. 3000k
  local bufsize="$5"    # e.g. 6000k

  echo ""
  echo "▶ Compressing: $(basename "$input")"
  echo "  → $(basename "$output") (${vbitrate} video)"

  "$FF" -y -hide_banner -loglevel error -stats \
    -i "$input" \
    -c:v libx264 -preset medium -profile:v high -level 4.0 \
    -b:v "$vbitrate" -maxrate "$maxrate" -bufsize "$bufsize" \
    -pix_fmt yuv420p \
    -c:a aac -b:a 128k -ac 2 \
    -movflags +faststart \
    "$output"

  local size
  size=$(ls -lh "$output" | awk '{print $5}')
  echo "  ✓ Done: $size"
}

mkdir -p "$VIDEOS"

# Long walkthroughs (~3:40 @ 1080p) → ~70–80 MB
compress \
  "$ROOT/website/Anandam_Walkthrough__(3BHK).mp4" \
  "$VIDEOS/walkthrough-3bhk.mp4" \
  "2500k" "3000k" "6000k"

compress \
  "$ROOT/website/Anandam_Walkthrough_26.03.26_(4BHK).mp4" \
  "$VIDEOS/walkthrough-4bhk.mp4" \
  "2500k" "3000k" "6000k"

# Short landscape clips (~12–23s @ 1080p) → ~12–25 MB
compress \
  "$VIDEOS/hero-aerial-full.mp4" \
  "$VIDEOS/hero-aerial-full.web.mp4" \
  "5000k" "6000k" "12000k"

compress \
  "$VIDEOS/aerial-film.mp4" \
  "$VIDEOS/aerial-film.web.mp4" \
  "5000k" "6000k" "12000k"

# Portrait social clip (~34s @ 1080x1920) → ~25 MB
compress \
  "$VIDEOS/showcase.mp4" \
  "$VIDEOS/showcase.web.mp4" \
  "5000k" "6000k" "12000k"

# Replace originals with compressed versions (keep .orig backup)
for pair in \
  "hero-aerial-full:hero-aerial-full.web" \
  "aerial-film:aerial-film.web" \
  "showcase:showcase.web"; do
  orig="${pair%%:*}"
  tmp="${pair##*:}"
  if [[ -f "$VIDEOS/$tmp.mp4" ]]; then
    mv "$VIDEOS/$orig.mp4" "$VIDEOS/$orig.orig.mp4"
    mv "$VIDEOS/$tmp.mp4" "$VIDEOS/$orig.mp4"
    echo "  ↳ Replaced $orig.mp4 (original saved as $orig.orig.mp4)"
  fi
done

echo ""
echo "=== Final sizes ==="
ls -lh "$VIDEOS"/*.mp4 | awk '{print $5, $9}'
