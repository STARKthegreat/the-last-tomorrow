# Native Apple Silicon production source
Original scene prepared for IlyaPiontek/ashen-for-codex-mac revision 039de5b070a964abbf4e68199020260ad7a19a24. Copy this directory to Films/TheLastTomorrowDeluge in a clean Mac fork checkout. Run setup-mac.sh on a signed-in Apple Silicon desktop, then:
```sh
./ashen proof TheLastTomorrowDeluge 16 88 132
./ashen preview TheLastTomorrowDeluge --start 0 --end 144 --width 960 --scale 1 --samples 1 --silent
./ashen render TheLastTomorrowDeluge --silent
```
Review proof frames before master render. This source is not Mac-render verified: the current cloud host is Linux, and the fork requires Darwin arm64, Apple SIMD and Dispatch headers, an Apple graphics context and VideoToolbox. No fork film assets or soundtrack are included.

## Portable stills
The street and lab links on the title screen use frames 16 and 88 of this scene rendered with the pinned fork's bridge, renderer and shaders. The Linux test uses GCC vector helpers and Mesa EGL llvmpipe. It exercises still rendering only. It does not test Apple graphics, encoding or real-time performance. The playable version runs Three.js.

From this directory with g++, Mesa EGL, Pillow, ModernGL and the fork's Python renderer dependencies installed, run

    python linux/proof.py /path/to/ashen-for-codex-mac 1440 6

This writes proof-16.png and proof-88.png in the working directory.
