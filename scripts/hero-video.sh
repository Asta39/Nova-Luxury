#!/bin/bash
# Makes the hero loop from the original 1080p wedding film: two drone shots at 60% speed.
#   field.mp4       wide screens, 1920 x 1080
#   field-tall.mp4  phones and tablets held upright, the middle 720 x 1080
# Needs ffmpeg. Takes about a minute. The original lives in the git history.
set -euo pipefail
cd "$(dirname "$0")/.."
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
git show 67bf770:public/assets/videos/luxury-event-background.mp4 > "$T/film.mp4"
shot() { ffmpeg -v error -y -i "$T/film.mp4" -vf "trim=start_frame=$2:end_frame=$3,setpts=(PTS-STARTPTS)/0.6,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1:me_mode=bidir:scd=none" -an -c:v libx264 -crf 6 -preset veryfast "$T/$1.mp4"; }
shot a 302 353 & A=$!; shot b 3 72 & B=$!; wait $A; wait $B
save() { ffmpeg -v error -y -i "$T/a.mp4" -i "$T/b.mp4" -filter_complex "[0:v][1:v]concat=n=2:v=1,$2hqdn3d=1.2:1:4:4,unsharp=5:5:0.3:5:5:0,format=yuv420p" -an -c:v libx264 -preset slow -crf 31 -movflags +faststart "public/video/$1.mp4"; }
save field "" & A=$!; save field-tall "crop=720:1080," & B=$!; wait $A; wait $B
