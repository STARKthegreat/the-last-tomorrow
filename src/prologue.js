import { createDepot } from "./depot.js";
import { createLab } from "./laboratory.js";
let depot = null;
function enterLab() {
  clear();
  caption("");
  yaw = 0;
  pitch = 0;
  depot = createLab({ panel, caption, tone, facts, clear });
}
import "./prologue.css";
import juma from "../docs/boards/juma.webp";
import map from "../docs/boards/map.webp";
import home from "../docs/boards/home.webp";
import nia from "../docs/boards/nia.webp";
import { build, clamp, route, V } from "./kisiwa.js";
const $ = (id) => document.getElementById(id);
const canvas = $("world"),
  dialog = document.querySelector("dialog");
const {
  crossbar,
  blind,
  gate,
  lamp,
  renderer,
  camera,
  scene,
  eli,
  sun,
  board,
  carried,
  bread,
  blades,
  shutter,
} = build(canvas);
const keys = new Set();
let s = -2,
  x = -0.75,
  yaw = -1.54,
  pitch = -0.06,
  third = false,
  step = 0,
  clock = 0,
  mode = "",
  speed = 0,
  race = false,
  time = 0,
  won = false,
  ready = false,
  taps = 0;
let joyX = 0,
  joyY = 0,
  look,
  stick,
  subUntil = 0,
  context,
  paused = false;
const names = [
  "Workbench",
  "Breakfast",
  "Suit check",
  "Ferry ramp",
  "Empty crate",
  "Bell Landing",
  "School court",
  "Ticket booth",
  "Depot 7",
  "Home",
];
const goals = [
  "Inspect the failing filter",
  "Ask Rehema about spare parts",
  "Pack Nia’s board",
  "Fasten the suit",
  "Free the collar",
  "Lift the shutter",
  "Follow the white stripe",
  "Find Nia’s crate",
  "Call Nia",
  "Lower the radio",
  "Straighten the lift at Juma’s rail",
  "Cross the court and pull the blind",
  "Open the family locker",
  "Align the map",
  "Enter Depot 7",
  "Salvage the bus motor brush",
  "Return home with the brush",
  "Install the replacement brush",
  "Test the air filter",
  "Check in with Rehema",
];
const verbs = [
  "Fit Dad’s spanner",
  "Ask about parts",
  "Take board",
  "Fasten cuff",
  "Free the fold",
  "Lift shutter",
  "Choose descent",
  "Use handset",
  "Tap twice",
  "Lower radio",
  "Match Dad’s spanner",
  "Pull the blind",
  "Use spanner",
  "Open map",
  "Enter depot",
  "Open grille",
  "Call ferry",
  "Replace brush",
  "Switch on",
  "Check in",
];
const targets = [
  V(-2.22, 1.48, 2),
  V(2.57, 1.22, 2.5),
  V(-1.36, 0.8, 0.36),
  V(1.73, 1, 0.57),
  V(1.73, 1, 0.57),
  V(0, 0.87, 0.19),
  V(0, 0.5, -1),
  route(173.55, 0.6).pos.add(V(0, 0.85, 0)),
];
const point = (d, l, h) => route(d, l).pos.add(V(0, h, 0));
targets.push(
  targets[7],
  targets[7],
  point(189.65, 1.05, 1.3),
  point(247.15, 0.84, 1.5),
  point(249.54, -1.08, 1),
  point(249.54, -1.08, 1),
  point(253, 0, 1.35),
  point(261.6, 0, 1),
  point(261.6, 0, 1),
  targets[0],
  targets[0],
  targets[0],
);
const facts = [];
const isRide = () => step === 6 && mode && mode !== "Walk";
function tone(f, d = 0.1, delay = 0) {
  if (!context) return;
  const at = context.currentTime + delay,
    o = context.createOscillator(),
    g = context.createGain();
  o.frequency.value = f;
  g.gain.setValueAtTime(0.09, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + d);
  o.connect(g).connect(context.destination);
  o.start(at);
  o.stop(at + d);
}
function caption(str, seconds = 5) {
  $("sub").textContent = str;
  subUntil = clock + seconds;
}
function clear() {
  keys.clear();
  look = stick = null;
  joyX = joyY = 0;
  $("stick").firstChild.style.transform = "";
}
function close() {
  dialog.close();
  paused = false;
  clear();
}
function panel(tag, title, body, actions, shot) {
  clear();
  paused = true;
  $("when").textContent = tag;
  dialog.querySelector("h1").textContent = title;
  dialog.querySelector("p").textContent = body;
  const f = $("frame");
  f.hidden = !shot;
  if (shot) {
    let n = (shot - 1) % 6;
    f.style.backgroundImage =
      "url(" + [home, nia, juma, map][Math.floor((shot - 1) / 6)] + ")";
    f.style.backgroundPosition =
      (n % 2) * 100 + "% " + Math.floor(n / 2) * 50 + "%";
  }
  const buttons = dialog.querySelector("section");
  buttons.replaceChildren();
  for (const [label, fn] of Object.entries(actions)) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      close();
      fn();
    };
    buttons.append(b);
  }
  if (!dialog.open) dialog.showModal();
  buttons.firstChild.focus();
  dialog.scrollTop = 0;
}
const noop = () => {};
function notes() {
  panel(
    "Family notebook · Day 42",
    "Eli’s notes",
    $("mission").textContent +
      " · " +
      $("goal").textContent +
      "\n\n" +
      facts.join("\n\n"),
    { Back: noop },
  );
}
function pause() {
  panel(
    "Session only · Reloading clears progress",
    "Paused",
    "WASD / arrows to move. Drag or IJKL to look. E to use, C to change view. Follow the gold marker. On the board, push with Up and brake with Down. B to walk. In the yard F throws at nearby metal. Step outside the beam before it locks.",
    {
      Resume: noop,
      Notebook: notes,
      "Return to safety": recover,
      Restart: () =>
        panel(
          "Start over",
          "Clear this run?",
          "Your notes and time will be lost.",
          { Cancel: pause, Restart: () => location.reload() },
        ),
    },
  );
}
dialog.oncancel = (e) => e.preventDefault();
function begin() {
  if (window.AudioContext) context = new AudioContext();
  caption("Metal ticks twice. The third beat is missing.", 4);
}
panel(
  "The Last Tomorrow   /   Kisiwa Bay · 2230",
  "One More Run",
  "The air filter is failing. I need to repair it before nightfall.\n\nMove with WASD or the stick. Drag to look. Use E or tap the action. Progress lasts until reload.",
  {
    "Start in first person": begin,
    "Third person": () => {
      third = true;
      begin();
    },
  },
  1,
);
function choose() {
  const ride = (m) => {
    if (s < 0) {
      s = 0;
      x = 0;
    }
    lastPush = false;
    mode = m;
    speed = 3.4;
    yaw = route(s).a;
    pitch = -0.14;
    caption("Push with Up · Down to brake · B to walk");
  };
  const select = (m) =>
    s > 0
      ? ride(m)
      : panel(
          "Nia’s time · 38 seconds",
          "Race the clock?",
          "The clock starts at the threshold. Both routes end at the bell.",
          {
            "Just ride": () => ride(m),
            "Beat 0:38": () => {
              race = true;
              ride(m);
            },
            Back: choose,
          },
        );
  panel(
    "Old ferry ramp · 168 m",
    "One more run?",
    "Stay between the rails. Assisted riding follows the curve. On manual, steer with left and right or drag to turn.",
    {
      Walk: () => {
        mode = "Walk";
        yaw = route(s).a;
      },
      "Assisted ride": () => select("Assist"),
      "Manual ride": () => select("Manual"),
    },
  );
}
function memory(tag, title, body, shot, done) {
  const skip = () =>
    panel(tag, "Skip this memory?", "Keep the facts in your notebook.", {
      "Keep watching": () => memory(tag, title, body, shot, done),
      Skip: done,
    });
  panel(tag, title, body, { Continue: done, Skip: skip }, shot);
}
let travel = 0,
  repairedAt = null;
const minutes = () => Math.floor(16 * 60 + clock / 6 + travel);
const displayTime = (t) =>
  String(Math.floor(t / 60) % 24).padStart(2, "0") +
  ":" +
  String(t % 60).padStart(2, "0");
function recover() {
  if (depot) {
    depot.recover();
    yaw = 0;
    pitch = -0.07;
    return;
  }
  x = step >= 17 ? -0.75 : 0;
  s =
    step < 6 || step >= 17
      ? -2
      : step === 6
        ? s >= 88
          ? 88
          : -0.4
        : step <= 10
          ? 170
          : step === 11
            ? 222
            : step <= 14
              ? 246
              : 255;
  if (s === 170) x = -0.9;
  speed = 0;
  race = false;
  yaw = s < 0 && step !== 6 ? -1.54 : route(s).a;
  pitch = 0;
}
function bearing(offset = -15) {
  const align = () => {
    step = 14;
    gate.position.y = 5.3;
    facts.push("The red mast lines up with the orange bus at Depot 7.");
    caption(
      "Past the green shutter, straight ahead. Look for the orange bus.",
      6,
    );
  };
  panel(
    "Map · Depot 7",
    "Line up the red mast",
    "Slide the printed mast over the striped landmark. The blue line is Mum’s clean-air route.",
    {
      "Check alignment": () =>
        Math.abs(offset) <= 5 ? align() : bearing(offset),
      "Align for me": align,
      "Read directions": () =>
        panel(
          "Accessible route",
          "Orange bus 07",
          "Follow the stripe through the depot door. The orange bus is parked below the red mast. Find the vent below the route number.",
          { Continue: align },
        ),
      "Fold map": noop,
    },
  );
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = -25;
  slider.max = 25;
  slider.value = offset;
  slider.setAttribute("aria-label", "Printed mast offset");
  const track = document.createElement("div"),
    mark = document.createElement("div");
  track.style.cssText =
    "background:linear-gradient(90deg,#c2b393 49%,#b4432b 49% 51%,#c2b393 51%);height:45px;position:relative";
  mark.style.cssText =
    "position:absolute;top:0;height:45px;width:14px;transform:translateX(-50%);border:3px solid #174652";
  track.append(mark);
  const label = document.createElement("div");
  slider.style.width = "100%";
  slider.oninput = () => {
    offset = +slider.value;
    mark.style.left = 50 + offset * 2 + "%";
    label.textContent =
      Math.abs(offset) <= 5
        ? "Aligned. Check alignment to confirm."
        : Math.abs(offset) +
          "° " +
          (offset < 0 ? "left — slide right" : "right — slide left");
  };
  slider.oninput();
  dialog.querySelector("p").append(track, slider, label);
}
function finish() {
  panel(
    "Chapter 1 · Home",
    "Air filter restored",
    (repairedAt < 1080
      ? "Repaired before nightfall."
      : "The backup held until I got home.") +
      " Three steady beats at " +
      displayTime(repairedAt) +
      ".\n\nRehema   “I can hear it from here.”\nEli   “Save me the burnt bit of the bread.”\n\nThe dispatch strip is still folded inside Mum’s map." +
      (won ? " You beat Nia’s time." : ""),
    {
      "Return to Depot 7": () => {
        depot = createDepot({ panel, caption, tone, facts, clear, enterLab });
        yaw = 0;
        pitch = -0.08;
        caption("Find the yellow aerial and the empty seat. Use E at each.", 6);
      },
      "Read notes": notes,
      "Stay home": noop,
      "Play again": () => location.reload(),
    },
  );
}
function act() {
  if (paused) return;
  if (depot) {
    depot.use();
    return;
  }
  if (!ready) return;
  eli.reach();
  tone(310);
  switch (step) {
    case 0:
      panel(
        "Juma’s 10 mm spanner",
        "A worn brush",
        "Inside the cover, a drawing shows the same carbon brush in a bus ventilation motor. The air filter’s backup battery will last until 18:00. Rehema has one spare emergency pack if I’m late.",
        {
          "Keep the spanner": () => {
            step++;
            facts.push(
              "The air filter needs a matching bus motor brush before nightfall.",
            );
            caption("Three spoons rattle. The pulley rings behind you.");
            tone(870, 0.6);
          },
        },
        2,
      );
      break;
    case 1:
      panel(
        "Across the gap",
        "Breakfast for one",
        "Rehema   “Got room at ours tonight.”\nEli   “Your aerial only gets the harbour.”\nRehema   “I know. I ask you every morning anyway.”\n\nEli   “Any spare motor brushes?”\nRehema   “Try the orange bus at Depot 7. Call me for a lift home.”",
        {
          "Take the flatbread": () => {
            step++;
            facts.push(
              "Mama Rehema watches out for me. Only our roof aerial reaches both the depot and the ferry crew.",
            );
          },
        },
        3,
      );
      break;
    case 2:
      step++;
      caption(
        "Birthday recording  ·  Nia\n“Fourteen today. Old enough to stop blaming the board.”",
      );
      facts.push(
        "I’m Eli, 14. Nia, my older sister, built my board from a ferry bench.",
      );
      break;
    case 3:
      memory(
        "2224 · Age eight",
        "Chin up",
        "Asha   “Wrists?”\nEli   “Tight.”\nAsha   “Neck?”\nEli   “Clear.”\n\nShe frees a fold of shirt. I press my forehead to hers.",
        5,
        () => {
          step++;
          facts.push("Mum always checked my seal. Wrists tight. Neck clear.");
          caption("The same fold is caught under my collar.");
        },
      );
      break;
    case 4:
      step++;
      caption("Wrists tight. Neck clear.", 2);
      break;
    case 5:
      memory(
        "Three months ago · Birthday",
        "The yellow wheel",
        "Eli   “You put a shopping trolley wheel on it.”\nNia   “And I still beat you.”",
        7,
        () => {
          step++;
          yaw = 0;
          pitch = -0.13;
          caption("The red mast. The far harbour. And her white line.");
        },
      );
      break;
    case 6:
      if (isRide()) {
        mode = "Walk";
        race = false;
        speed = 0;
        break;
      }
      if (mode) {
        mode = "";
        race = false;
        speed = 0;
      }
      choose();
      break;
    case 7: {
      const back = () => {
        step++;
        facts.push(
          "Nia had one staff pass. She left me her good radio and went to trace Mum’s bus. Two taps mean “I hear you.”",
        );
        caption("Today  ·  Send two taps. I hear you.", 30);
      };
      panel(
        "Six weeks ago · Before the early shift",
        "You’re the station",
        "Nia has one staff pass. She gives me the good radio and keeps the cracked one.\n\nEli   “You said we weren’t splitting up.”\nNia   “I know. I thought Mum was getting off that bus, too. What do you do if I miss the call?”\nEli   “Tell Rehema. Give her the gate number.”",
        {
          "Test two taps": () => {
            [0, 0.2, 0.8, 1].forEach((t) => tone(t < 0.5 ? 430 : 690, 0.12, t));
            panel(
              "Six weeks ago · Radio test",
              "I hear you",
              "Two taps. From outside the door, Nia taps twice in reply.",
              { "Return to the crate": back },
              11,
            );
          },
          Skip: () =>
            panel(
              "Memory",
              "Skip the test?",
              "The radio code will stay in your notebook.",
              { Skip: back, Back: act },
            ),
        },
        11,
      );
      break;
    }
    case 8:
      tone(480);
      if (++taps === 2) {
        step++;
        caption("Wind. No answer.", 1000);
      } else caption("One more tap.", 100);
      break;
    case 9:
      step++;
      facts.push(
        "I told Rehema. The crew reached the sealed gate. Today the booth is above water.",
      );
      caption("");
      caption("Follow the rail past the crate to Dad’s memorial.", 6);
      race = false;
      travel += 45;
      break;
    case 10:
      memory(
        "Bell Landing · 2228 · Age twelve",
        "One more load",
        "The bent rail under my fingers squeaks. For a moment I’m back on the high bridge. The lift has stopped. Dad finds a teacher and three children under the stairs.",
        14,
        () => {
          const done = () => {
            step++;
            facts.push(
              "Dad died holding the brake open. Four people made it up to the bridge.",
            );
            caption(
              "Two blasts. Ash approaching. Follow the stripe to the ticket booth.",
              8,
            );
            tone(230, 0.8);
            tone(230, 0.8, 1);
          };
          memory(
            "What the crew told me",
            "Keep pulling!",
            "If Juma lets go of the brake release, the cage stops. He stays at the wheel while the crew hauls the last four passengers up.",
            16,
            () =>
              memory(
                "The high bridge",
                "Dad?",
                "One teacher. Three children. I keep looking past them into the empty lift.\n\nDad died that night. Someone has left four tiny figures on the rail.",
                18,
                done,
              ),
          );
        },
      );
      break;
    case 11:
      memory(
        "Six weeks ago · Evacuation",
        "Two seats",
        "Two punches on the ticket. Mum steps aboard to talk to the driver.\n\nNia   “There are three of us.”\n\nThe doors shut early. My sister and I are still on the pavement.",
        21,
        () => {
          tone(110);
          tone(110, 0.1, 0.32);
          tone(110, 0.1, 0.64);
          panel(
            "Day 42 · Outgoing check-in",
            "Three knocks",
            "Her palm against the glass. Now there’s only dust.\n\nEli   “Dad’s spanner finally fits something. I’m trying the depot, Nia. Same time tonight.”",
            {
              "Put the radio away": () => {
                step++;
                facts.push(
                  "Mum’s bus left with her aboard. Nia and I were on the platform.",
                );
              },
            },
            22,
          );
        },
      );
      break;
    case 12:
      panel(
        "Family locker · 10 mm",
        "Asha’s maintenance map",
        "Mum marked clean air with blue fish. A corner is missing. Nia circled Depot 7 and wrote “Check the dispatch log.”\n\nSaved call · Nia   “Gate Seven. Mum’s bus came back empty.” Two taps, then a bell.",
        {
          "Unfold map": () => {
            step++;
            facts.push(
              "Depot 7. Check the dispatch log. Nia’s last call was a recording.",
            );
            bearing();
          },
        },
        23,
      );
      break;
    case 13:
      bearing();
      break;
    case 14:
      panel(
        "The Last Tomorrow · Chapter 1",
        "The Signal",
        "A child calls across the water. “One more run?” I hold up one finger.\n\nTwo clicks of static. The orange bus is just beyond the gate.",
        {
          Continue: () => {
            step++;
            yaw = 0.8;
            pitch = -0.1;
          },
        },
        24,
      );
      break;
    case 15:
      panel(
        "Depot 7 · Ventilation grille",
        "The matching brush",
        "Juma’s spanner fits behind the grille. The carbon block matches the drawing inside our filter. A strip of dispatch paper is tucked behind the motor.",
        {
          "Take brush and dispatch strip": () => {
            step++;
            facts.push(
              "I salvaged one motor brush and kept the dispatch strip with Mum’s map.",
            );
            caption(
              "Brush packed. Rehema has a skiff waiting for the trip home.",
              6,
            );
          },
        },
      );
      break;
    case 16:
      panel(
        "Rehema’s ferry · 15 minutes",
        "Back to the roof?",
        "The brush is in my pack. I can study the dispatch strip once the air is safe.",
        {
          "Ride home": () => {
            step++;
            travel += 15;
            recover();
            caption(
              "The motor has stopped. Fit the brush and test the filter.",
              6,
            );
          },
          "Stay here": noop,
        },
      );
      break;
    case 17:
      panel(
        "Filter housing · Power off",
        "Replace the worn brush",
        "Slide the old carbon block out of its holder. The bus brush fits under the spring.",
        {
          "Fit brush and close cover": () => {
            step++;
            facts.push("Brush installed. The filter still needs a power test.");
            tone(260);
          },
        },
        2,
      );
      break;
    case 18:
      step++;
      repairedAt = minutes();
      facts.push("I tested the air filter. Three steady beats. It works.");
      for (let j = 0; j < 3; j++) tone(340, 0.15, 0.4 * j);
      caption("Three steady beats. Clean air.", 5);
      break;
    case 19:
      finish();
      break;
  }
}
function changeView() {
  third = !third;
}
$("use").onclick = act;
$("stone").onclick = () => depot?.throwStone();
$("book").onclick = notes;
$("pause").onclick = pause;
$("camera").onclick = changeView;
window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (paused) {
    if ((k === "e" || k === "enter") && !e.repeat) {
      e.preventDefault();
      (
        dialog.querySelector("button:focus") || dialog.querySelector("button")
      ).click();
    }
    return;
  }
  if (e.repeat) return;
  keys.add(k);
  if (k === "f") depot?.throwStone();
  if (k === "e") act();
  if (k === "c") changeView();
  if (k === "m") notes();
  if (k === "escape") pause();
  if (k === "b" && step === 6) {
    if (isRide()) {
      mode = "Walk";
      race = false;
      speed = 0;
    } else choose();
  }
});
window.onkeyup = (e) => keys.delete(e.key.toLowerCase());
window.onblur = () => {
  if (!paused) pause();
};
function pointer(el, down, move, up) {
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    down(e);
  };
  el.onpointermove = move;
  el.onlostpointercapture = up;
}
pointer(
  canvas,
  (e) => (look = e),
  (e) => {
    if (look?.pointerId === e.pointerId) {
      yaw += (e.clientX - look.clientX) * 0.005;
      pitch = clamp(pitch - (e.clientY - look.clientY) * 0.005, -1.1, 0.9);
      look = e;
    }
  },
  () => (look = null),
);
pointer(
  $("stick"),
  (e) => (stick = e),
  (e) => {
    if (stick?.pointerId === e.pointerId) {
      joyX = clamp((e.clientX - stick.clientX) / 32, -1, 1);
      joyY = clamp((stick.clientY - e.clientY) / 32, -1, 1);
      $("stick").firstChild.style.transform =
        "translate(" + 32 * joyX + "px," + -32 * joyY + "px)";
    }
  },
  () => {
    stick = null;
    joyX = joyY = 0;
    $("stick").firstChild.style.transform = "";
  },
);
for (const [id, key] of [
  ["push", "w"],
  ["brake", "s"],
])
  pointer(
    $(id),
    () => keys.add(key),
    noop,
    () => keys.delete(key),
  );
const held = (a, b) => +(keys.has(a) || keys.has(b));
let lastPush = false,
  lastTick = -1;
function tick(dt) {
  clock += dt;
  if (clock > subUntil) $("sub").textContent = "";
  const beat = Math.floor(clock * 2.6);
  if (step === 0 && beat !== lastTick && beat % 3 !== 2) tone(180, 0.055);
  lastTick = beat;
  if (step >= 19) blades.rotation.z += dt * 15;
  else if (step === 0 && beat % 3 !== 2) blades.rotation.z += dt * 5;
  if (step >= 12) blind.position.y = Math.max(1.8, blind.position.y - dt * 3);
  if (step >= 6 && step < 17)
    shutter.position.y = Math.min(4.6, shutter.position.y + dt * 5);
  yaw += dt * 2 * (held("l") - held("j"));
  pitch = clamp(pitch + dt * 1.6 * (held("i") - held("k")), -1.1, 0.9);
  const f = clamp(held("w", "arrowup") - held("s", "arrowdown") + joyY, -1, 1);
  const h = clamp(
    held("d", "arrowright") - held("a", "arrowleft") + joyX,
    -1,
    1,
  );
  if (depot) {
    depot.tick(dt, { f, h, yaw, sprint: keys.has("shift") });
    return;
  }
  const { a } = route(s);
  let dx = 0,
    ds = 0;
  if (isRide()) {
    if (f > 0.25 && !lastPush) speed = Math.min(7.5, speed + 2.5);
    lastPush = f > 0.25;
    if (f < -0.2) speed = Math.max(0, speed - 6 * dt);
    if (mode === "Assist") {
      yaw = a;
      dx = -x * 3;
      ds = speed;
    } else {
      yaw = clamp(yaw + h * dt * 1.6, a - 1, a + 1);
      dx = speed * Math.sin(yaw - a);
      ds = speed * Math.cos(yaw - a);
    }
    if (race && s >= 0) time += dt;
  } else {
    const v = (keys.has("shift") ? 5.2 : 3.2) / Math.max(1, Math.hypot(h, f));
    dx = (f * Math.sin(yaw - a) + h * Math.cos(yaw - a)) * v;
    ds = (f * Math.cos(yaw - a) - h * Math.sin(yaw - a)) * v;
    speed = Math.hypot(dx, ds);
  }
  const min =
    step >= 17
      ? -3.54
      : step >= 15
        ? 254
        : step >= 7
          ? 168
          : step === 6 && mode
            ? Math.min(0, s)
            : -3.54;
  const max =
    step < 6 || (step === 6 && !mode)
      ? -0.4
      : step === 6
        ? 168
        : step < 10
          ? 181.5
          : step === 10
            ? 189
            : step === 11
              ? 246.4
              : step < 14
                ? 248.85
                : step === 14
                  ? 252.5
                  : step < 17
                    ? 261
                    : -0.4;
  let nx = x + dx * dt,
    ns = clamp(s + ds * dt, min, max);
  if (s < 0) {
    nx = clamp(nx, -1.63, 2.06);
    if (Math.abs(nx) > 0.66 && ns > -0.4) {
      if (s <= -0.4) ns = -0.4;
      else nx = clamp(nx, -0.66, 0.66);
    }
    if (nx > 1.08 && ns > -0.88) ns = -0.88;
    if (step === 6 && mode && s <= -0.4 && ns === -0.4 && Math.abs(nx) > 0.66)
      caption("Line up with the doorway to leave.", 1);
  } else if (step === 6) nx = clamp(nx, -1.58, 1.58);
  else {
    const width =
      ns < 182
        ? 3.55
        : ns < 192
          ? 3
          : ns < 222
            ? 2
            : ns < 244
              ? 6.35
              : ns < 254
                ? 0.64
                : 2.85;
    nx = clamp(nx, -width, width);
    if (ns >= 189 && ns < 191 && nx > 0.01) nx = 0;
    if (ns > 173.2 && ns < 174.8 && Math.abs(nx - 0.6) < 0.9) {
      if (s <= 173.2) ns = 173.2;
      else if (s >= 174.8) ns = 174.8;
      else nx = x;
    }
  }
  if (step === 6 && mode === "Walk") yaw += route(ns).a - a;
  if (step === 6 && s < 88 && ns >= 88) caption("Eli laughs into the wind.");
  s = ns;
  x = nx;
  if (s >= 168 && step === 6) {
    won = race && time < 38;
    step++;
    speed = 0;
    yaw = 0.8;
    pitch = -0.12;
    caption(
      (won ? "“You owe me—”" : "The crate is empty.") +
        "\nTwo notes from the ferry bell.",
      6,
    );
    tone(330, 1);
    tone(247, 1, 0.42);
  }
  eli.pose(dt, clock, isRide() ? 0 : speed, false, true, f);
  // Keep the skater's weight over the trucks. Restore non-walk axes on dismount.
  const skating = !!isRide();
  const flex = 0.36 + 0.055 * Math.sin(clock * 3);
  for (const side of ["L", "R"]) {
    const sign = side === "L" ? -1 : 1;
    eli.getObjectByName("Thigh" + side).rotation.z = skating ? sign * 0.14 : 0;
    if (skating) {
      eli.getObjectByName("Thigh" + side).rotation.x = flex;
      eli.getObjectByName("Shin" + side).rotation.x = -flex * 2;
      eli.getObjectByName("Boot" + side).rotation.x = flex;
      eli.getObjectByName("Shoulder" + side).rotation.z =
        sign * (0.65 + 0.14 * Math.sin(clock * 2));
    }
  }
  eli.getObjectByName("Head").rotation.y = skating ? -0.68 : 0;
  if (skating) {
    eli.getObjectByName("Pelvis").position.y =
      0.87 - 0.755 * (1 - Math.cos(flex));
    eli.getObjectByName("Spine").rotation.x = -0.35;
  }
}
function draw() {
  if (depot) {
    const hud = depot.draw({ camera, renderer, third, yaw, pitch });
    $("area").textContent =
      "Ch. 1   /   " + (hud.area || "Depot 7") + "   ·   Save " + hud.save;
    $("mission").textContent = hud.mission || "Trace Mum’s route to P-3";
    $("air").textContent =
      "Filter " + hud.air + "%   " + hud.threat + "   " + hud.inventory;
    $("goal").textContent = hud.goal;
    $("pin").hidden = true;
    $("stats").textContent = "";
    $("use").hidden = !hud.label;
    $("use").disabled = false;
    $("use").textContent = "E · " + hud.label;
    $("stone").hidden = !hud.canThrow;
    $("stone").textContent = "F · Throw at metal (" + hud.stones + ")";
    return;
  }
  const { pos, a } = route(s, x),
    riding = !!isRide();
  const section =
    step >= 17
      ? 9
      : step >= 15
        ? 8
        : step >= 12
          ? 7
          : step === 11
            ? 6
            : step === 10
              ? 5
              : step < 2
                ? step
                : step < 6
                  ? 2
                  : step === 6
                    ? 3
                    : 4;
  $("area").textContent =
    (section >= 8 ? "Ch. 1" : "P0" + (section + 1)) + "  /  " + names[section];
  $("goal").textContent = goals[step];
  const t = minutes(),
    dusk = clamp((t - 960) / 120, 0, 1);
  $("mission").textContent =
    step === 19
      ? "✓ Air filter restored"
      : t >= 1080
        ? "Repair the air filter · On reserve"
        : "Fix the air filter before nightfall";
  const air =
    step === 19
      ? "Home · Clean air"
      : step >= 17
        ? "Home · Backup"
        : s < 0
          ? "Home · Weak airflow"
          : s >= 222 && s < 246
            ? "Ash · Suit sealed"
            : s >= 246 && s < 253
              ? "Booth · Clean air"
              : "Outside · Suit sealed";
  $("air").textContent =
    displayTime(t) +
    "  ·  " +
    air +
    (step < 19 && t < 1080 ? "  ·  Dusk 18:00" : "");
  scene.background.setRGB(
    0.95 - 0.73 * dusk,
    0.74 - 0.57 * dusk,
    0.46 - 0.22 * dusk,
  );
  scene.fog.color.copy(scene.background);
  sun.intensity = 2.45 - 1.85 * dusk;
  crossbar.rotation.z = step < 11 ? 0.18 : 0;
  lamp.material.color.setHex(step === 19 ? 0x70fa93 : 0xe04216);
  if (step < 12) blind.position.y = 3.35;

  if (step >= 17) shutter.position.y = 1.5;
  $("stats").textContent =
    (riding ? speed.toFixed(1) + " m/s   " : "") +
    (race ? time.toFixed(2) + " s  /  38 s" : "");
  $("ride").hidden = !riding;
  document.body.classList.toggle("skating", riding);
  bread.visible = step < 2;
  board.visible = step <= 2 || riding;
  carried.visible = step > 2 && !riding;
  if (riding) {
    board.position.copy(pos);
    board.position.y += 0.14;
    board.rotation.set(-0.053, -yaw, 0, "YXZ");
  }
  eli.position.copy(pos);
  eli.position.y += riding ? 0.17 : 0;
  eli.rotation.y = -yaw + (riding ? 0.9 : 0);
  const dir = V(Math.sin(yaw), 0, -Math.cos(yaw)),
    head = pos.clone().add(V(0, 1.49, 0));
  let dist = third ? (riding ? 3.45 : 2.4) : 0;
  if (s < 2.6 && third) {
    for (let d = 0.08; d < 2.4; d += 0.08) {
      const bx = x - dir.x * d,
        bz = -s - dir.z * d;
      if (
        Math.abs(bx) > 2.75 ||
        bz > 4.78 ||
        (bz < 0.22 &&
          bz > -0.2 &&
          (step < 6 || step >= 17 || Math.abs(bx) > 0.81))
      ) {
        dist = d - 0.08;
        break;
      }
    }
  }
  if (third && s >= 245 && s <= 261) {
    // Retract the chase camera before it crosses a locker or vehicle.
    for (let d = 0.08; d < dist; d += 0.08) {
      const back = s - Math.cos(yaw - a) * d,
        side = x - Math.sin(yaw - a) * d;
      if (
        (back > 249.4 && back < 250.3 && side < -0.76) ||
        (back > 247 && back < 247.9 && side > 0.57) ||
        (back >= 252.8 && step < 14) ||
        back > 261.45
      ) {
        dist = d - 0.08;
        break;
      }
    }
  }
  eli.visible = dist > 0.6;
  camera.position.copy(head).addScaledVector(dir, -dist);
  camera.position.y += dist * 0.32;
  if (third && s < 0 && dist > 1.1 && Math.abs(yaw + 1.54) < 0.3)
    camera.position.addScaledVector(V(Math.cos(yaw), 0, Math.sin(yaw)), 0.55);
  if (riding && third)
    camera.position.addScaledVector(V(Math.cos(yaw), 0, Math.sin(yaw)), 0.75);
  camera.rotation.set(pitch - dist * 0.104, -yaw, 0, "YXZ");
  camera.updateMatrixWorld();
  sun.target.position.copy(pos);
  sun.position.copy(pos).add(V(23, 17 - 12 * dusk, -9));
  const focus = targets[step];
  const v = focus.clone().sub(head);
  const angle = Math.atan2(v.x, -v.z) - yaw;
  const mark = focus.clone().project(camera);
  const visible =
    mark.z < 1 && Math.abs(mark.x) < 0.93 && Math.abs(mark.y) < 0.91;
  const active =
    step < 6 ||
    (step === 6 && !mode) ||
    step === 7 ||
    (step >= 10 && step !== 13 && step !== 16 && step !== 19);
  $("pin").hidden = !active || !visible;
  $("pin").style.left = (mark.x + 1) * 50 + "%";
  $("pin").style.top = (1 - mark.y) * 50 + "%";
  ready =
    [8, 9, 13, 16, 19].includes(step) ||
    step === 6 ||
    ((visible || Math.hypot(v.x, v.z) < 0.88) &&
      v.length() < 2.08 &&
      Math.cos(angle) > 0.1);
  const btn = $("use");
  btn.disabled = !ready;
  btn.textContent = ready
    ? "E  ·  " +
      (step === 8 && taps
        ? "Tap again"
        : step === 6 && mode
          ? riding
            ? "Dismount"
            : "Board"
          : verbs[step])
    : mark.z < 1 && Math.abs(mark.x) < 0.93 && !visible
      ? mark.y < 0
        ? "Look down"
        : "Look up"
      : !visible || Math.cos(angle) <= 0.1
        ? Math.sin(angle) > 0
          ? "Turn right  ›"
          : "‹  Turn left"
        : "Move closer  ·  " + Math.ceil(v.length()) + " m";
  renderer.render(scene, camera);
}
window.onresize = () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
};
window.onresize();
let previous = performance.now(),
  acc = 0;
renderer.setAnimationLoop((now) => {
  acc += Math.min(0.25, (now - previous) / 1000);
  previous = now;
  while (acc >= 1 / 60) {
    if (!paused) tick(1 / 60);
    acc -= 1 / 60;
  }
  draw();
});
