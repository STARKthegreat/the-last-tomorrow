# The room above the sea

[Prologue, shots 01–04](../PROLOGUE.md) · [Character sheets](../CHARACTERS.md) · [Open the Blender file](Eli-Home.blend)

![Eli’s room from the entrance](Room.webp)

## The first minute

Start at Eli’s eye level. The uneven tick leads left towards the workbench. Leave the camera under player control as the lamp catches the spanner. Once the player has seen the fan, let the scrape of the pulley draw them right towards the open shutter. On the way outside they pass the radio and the board together.

The two empty bunks sit behind the player on the right. Their absence is something a player can notice by turning around. The camera should never force a pause to explain them.

![The fan on the repair bench](Fan.webp)

## Scene handoff

Open the scene in Blender 4.3 or later. It uses metres and procedural materials. No external textures are needed. The active camera frames the room. For the workbench, select the second camera in the Dawn collection and use Ctrl + Numpad 0. Use F12 for a Cycles render.

The room, bench, family furniture, shutter props, surrounding district and lighting have separate collections. Keep the near furniture and remove the distant building proxies when the district is ready. The gallery and the character sheets are visual references. There are no character rigs, interaction scripts or collision meshes in this environment study.

To rebuild in an empty output directory, run the following command with the absolute path to the script. It writes a new blend file and both stills into the working directory.

```sh
blender -b --factory-startup --python-exit-code 1 -P /path/to/home.py
```

## Lighting and scale

The preview uses 32 Cycles samples and direct light with fill sources for the ceiling, sky and terrace. This keeps the scene usable on CPU installations without OpenImageDenoise. For a final lighting study, tune indirect bounce and fill together, increase samples and check the skin tones with a character in place. The window faces positive Y. The window sill is 0.98 m high, the bench surface is 0.89 m and the standing camera is at 1.51 m. Treat these as layout measurements until the character rigs are ready.
