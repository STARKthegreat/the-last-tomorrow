# Ashen integration plan

## What Ashen is (and is not)

Ashen's official site calls Ashen Core a free 3D filmmaking engine. The official repository describes a Windows x64 workflow and asks for compatible graphics and supported Python 3.14. It is excellent as a world / shot / asset authoring tool, but its official documentation does not establish a supported browser game runtime or one-click HTML5 export.

For that reason, THE LAST TOMORROW uses a dedicated browser renderer (Three.js) for the playable game. Ashen should be used where it genuinely adds value: creating high-quality reusable environment assets and cinematic sequences, then bringing supported exports into the browser runtime.

## First asset batch

1. Ruined Nairobi-inspired research district: modular concrete facade, collapsed skybridge, road debris, bus wreck.
2. Underground lab: modular wall/floor kit, console, temporal ring, industrial lights.
3. Scavenger props: power cell, data drive, scrap bundle, field receiver.
4. Professor Michael: character model and idle / gesture animation, if the Ashen workflow can export a suitable rigged asset.

## Browser handoff

- Prefer `.glb` / glTF for browser-side asset loading.
- Put approved files in `public/assets/ashen/`.
- Add `GLTFLoader` from `three/addons/loaders/GLTFLoader.js`.
- Replace only the matching procedural meshes; retain interaction IDs and world positions so quest logic remains stable.
- Compress meshes/textures and test on mid-range mobile hardware.
- If Ashen's release or community forks later document a supported web runtime, evaluate it separately; do not couple game progression to an undocumented renderer.

## Attribution and licensing

The Ashen repository lists separate licenses/notices for source software, included pictures/textures, USGS terrain and dependencies. Check the exact asset's `LICENSE.txt`, `NOTICE`, `NOTICES.md`, `CC-BY-4.0.txt` and `WHAT_CAN_I_DO.md` before redistributing. Preserve required notices and attribution.
