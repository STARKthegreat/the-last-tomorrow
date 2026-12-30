import "./prologue.css";
import home from "../docs/boards/home.webp";
import nia from "../docs/boards/nia.webp";
import { build, clamp, route, V } from "./kisiwa.js";
const $ = (id) => document.getElementById(id);
const canvas = $("world"),
  dialog = document.querySelector("dialog");
const {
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
];
const goals = [
  "Listen to the fan",
  "Take the bread at the hatch",
  "Pack Nia’s board",
  "Fasten the suit",
  "Free the collar",
  "Lift the shutter",
  "Follow the white stripe",
  "Find Nia’s crate",
  "Call Nia",
  "Lower the radio",
  "One More Run",
];
const verbs = [
  "Fit Dad’s spanner",
  "Take breakfast",
  "Take board",
  "Fasten cuff",
  "Free the fold",
  "Lift shutter",
  "Choose descent",
  "Use handset",
  "Tap twice",
  "Lower radio",
  "Review run",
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
    f.style.backgroundImage = "url(" + (shot <= 6 ? home : nia) + ")";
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
    facts.join("\n\n") || "Dad taught me to listen for a missing beat.",
    { Back: noop },
  );
}
function pause() {
  panel(
    "Session only · Reloading clears progress",
    "Paused",
    "WASD / arrows to move. Drag or IJKL to look. E to use, C to change view. Follow the gold marker. On the board, push with Up and brake with Down. B to walk.",
    {
      Resume: noop,
      Notebook: notes,
      "Return to safety": () => {
        x = 0;
        s = step < 6 ? -2 : step === 6 ? (s >= 88 ? 88 : 0) : 170;
        speed = 0;
        race = false;
        yaw = step < 6 ? -1.54 : route(s).a;
        pitch = 0;
      },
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
  "Dad could hear a worn motor before anyone else. This morning, so can I.\n\nMove with WASD or the stick. Drag to look. Use E or tap the action. Progress lasts until reload.",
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
function finish() {
  panel(
    "P01 – P05   /   Bell Landing",
    "One More Run",
    "The ferry crew found Gate 7 sealed. Today, for the first time in six weeks, the tide has fallen below the ticket booth door.\n\nEnd of this playtest. " +
      (won
        ? "You beat Nia’s time."
        : "The rest of the route begins at the memorial."),
    {
      "Read notes": notes,
      "Explore landing": noop,
      "Play again": () => location.reload(),
    },
    12,
  );
}
function act() {
  if (paused || !ready) return;
  eli.reach();
  tone(310);
  switch (step) {
    case 0:
      panel(
        "Juma’s 10 mm spanner",
        "A worn brush",
        "Inside the cover, a drawing shows the same carbon brush in a bus ventilation motor. The battery will last until dusk.",
        {
          "Keep the spanner": () => {
            step++;
            facts.push("Find a bus motor brush for the fan before dusk.");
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
        "Rehema   “Got room at ours tonight.”\nEli   “Your aerial only gets the harbour.”\nRehema   “I know. I ask you every morning anyway.”\n\nShe knows my route. If I miss the evening call, she’ll send the ferry crew.",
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
      finish();
      break;
    default:
      finish();
  }
}
function changeView() {
  third = !third;
}
$("use").onclick = act;
$("book").onclick = notes;
$("pause").onclick = pause;
$("camera").onclick = changeView;
window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (paused) {
    if ((k === "e" || k === "enter") && !e.repeat) {
      e.preventDefault();
      dialog.querySelector("button").click();
    }
    return;
  }
  if (e.repeat) return;
  keys.add(k);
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
  if (beat % 3 !== 2) blades.rotation.z += dt * 5;
  if (step >= 6)
    shutter.position.y = Math.min(4.6, shutter.position.y + dt * 5);
  yaw += dt * 2 * (held("l") - held("j"));
  pitch = clamp(pitch + dt * 1.6 * (held("i") - held("k")), -1.1, 0.9);
  const f = clamp(held("w", "arrowup") - held("s", "arrowdown") + joyY, -1, 1);
  const h = clamp(
    held("d", "arrowright") - held("a", "arrowleft") + joyX,
    -1,
    1,
  );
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
  const min = step >= 7 ? 168 : step === 6 && mode ? Math.min(0, s) : -3.54;
  const max =
    step < 6 || (step === 6 && !mode) ? -0.4 : step === 6 ? 168 : 181.5;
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
    nx = clamp(nx, -3.55, 3.55);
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
  const { pos, a } = route(s, x),
    riding = !!isRide();
  const section = step < 2 ? step : step < 6 ? 2 : step === 6 ? 3 : 4;
  $("area").textContent = "P0" + (section + 1) + "  /  " + names[section];
  $("goal").textContent = goals[step];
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
        (bz < 0.22 && bz > -0.2 && (step < 6 || Math.abs(bx) > 0.81))
      ) {
        dist = d - 0.08;
        break;
      }
    }
  }
  eli.visible = dist > 0.6;
  camera.position.copy(head).addScaledVector(dir, -dist);
  camera.position.y += dist * 0.32;
  if (riding && third)
    camera.position.addScaledVector(V(Math.cos(yaw), 0, Math.sin(yaw)), 0.75);
  camera.rotation.set(pitch - dist * 0.104, -yaw, 0, "YXZ");
  camera.updateMatrixWorld();
  sun.target.position.copy(pos);
  sun.position.copy(pos).add(V(23, 17, -9));
  const focus = targets[Math.min(step, 7)];
  const v = focus.clone().sub(head);
  const angle = Math.atan2(v.x, -v.z) - yaw;
  const mark = focus.clone().project(camera);
  const visible =
    mark.z < 1 && Math.abs(mark.x) < 0.93 && Math.abs(mark.y) < 0.91;
  const active = step < 6 || (step === 6 && !mode) || step === 7;
  $("pin").hidden = !active || !visible;
  $("pin").style.left = (mark.x + 1) * 50 + "%";
  $("pin").style.top = (1 - mark.y) * 50 + "%";
  ready =
    step >= 8 ||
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
