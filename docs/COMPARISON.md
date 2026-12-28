# Ashen comparison build

Original scene designs generated as native GLB files using Ashen. The same Three.js game logic, collisions, lighting, objectives, player skeleton, controls and camera are retained. The new assets are street facade/rubble modules, two transit wrecks, laboratory racks and portal hardware, and a full segmented Eli character attached to the existing animation skeleton. No gameplay state changes. The intro offers a 20-second real-time cinematic of the street, bus, Eli and lab, independently of chapter progression. New meshes are generated in each engine and bound to the existing 15-joint animation rig; animation timing and control remain identical.

Scene definitions in comparison/scenes are shared between branches. GLB exported in Ashen; game renders the GLB using Three.js. Blender uses bevelled box edges and smooth curved geometry; Ashen uses its native scene geometry. Offline lighting is not embedded in the game.

Ashen primitive geometry is normalized to centered, unit-sized geometry at GLTF load to match the specified design dimensions. This preserves intended actor proportions and floor contact.
