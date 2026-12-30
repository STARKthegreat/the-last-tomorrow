# One More Run · Playtest 01

Open **/prologue.html** on the branch preview or run `npm ci` and `npm run dev` and follow the local address with that path. The root still runs the older Chapter 1 prototype.

This greybox covers [P01 through P05](PROLOGUE_LEVEL_DESIGN.md). It ends after Eli lowers the handset. Choose either camera on the title screen. Progress lives in the current page only.

## First visit

Play without reading the route below. Try to learn what Eli needs and why he sleeps here. After the call, describe who gave him the board, why they split up and what two taps mean. Report any point where you spent more than 20 seconds searching for an action. Include device, browser, view and input method.

| Action | Input |
|---|---|
| Walk and sprint | WASD or arrows, hold Shift to sprint. On touch, drag the left stick. |
| Look | Drag on the scene or IJKL |
| Interact | E or the gold action. In a dialogue E advances the first choice. |
| Change camera | C or View |
| Notebook and pause | M and Escape, or top controls |
| Skate | Up to push, release and press to push again. Down brakes. B or the action button changes travel mode. |
| Recover | Pause and select Return to safety. Ends timing. |

## Reviewer route

Use Juma’s tool, turn to the opposite hatch, pack the board by the shutter, fasten the cuff and free the collar. Raise the shutter. Walk or ride to the bell, approach the crate, test the radio, send two taps in the present and lower the handset.

The optional clock compares a full mounted run against 38 seconds. Manual steering uses left and right on the curve. Assisted riding follows the stripe. Neither the timer nor the choice of camera changes the family information.

## Browser checks

Serve the production build with `npm run build` and `python -m http.server 8098 --directory dist`. With Playwright for Python installed and CHROMIUM set to the Chrome executable, run both commands in a second terminal.

```sh
python tests/prologue.py http://127.0.0.1:8098/prologue.html
python tests/prologue.py http://127.0.0.1:8098/prologue.html --walk
```

The test drives keyboard input and dialogue choices, advances animation frames in fixed increments and omits intermediate WebGL draws on long holds. Captures use rendered frames. The test cannot measure human pacing, frame rate or comprehension.

## Visual review

[Workbench](playtest-01/bench.jpg) · [Pulley](playtest-01/hatch.jpg) · [Harbour](playtest-01/harbour.jpg) · [Ride](playtest-01/ramp.jpg) · [Crate](playtest-01/crate.jpg) · [Ending](playtest-01/end.jpg)

The silhouettes, room, skyline and skating stance are provisional. The memories use stills from the [storyboard](PROLOGUE.md). Dialogue uses captions. No final voice acting, persistent saves, P06 memorial or Chapter 1 handoff in this milestone.
