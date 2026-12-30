import * as T from "three";
import { createEli } from "./eli.js";
const clamp = T.MathUtils.clamp;
const height = (d, x) =>
  d < 11 || d > 33
    ? 0
    : Math.sign(-x) * Math.min(1, (d - 11) / 4, (33 - d) / 4);
const hazards = [8, 18, 40];
const floorAt = (d, x) => new T.Vector3(x, height(d, x), -d);

export function buildYard() {
  const scene = new T.Scene();
  scene.background = new T.Color(0xf0c998);
  scene.fog = new T.FogExp2(0xe7bb95, 0.019);
  scene.add(new T.HemisphereLight(0xfff4df, 0x988888, 1.55));
  const sun = new T.DirectionalLight(0xffdbab, 2.3);
  sun.position.set(12, 19, -9);
  sun.target.position.z = -24;
  scene.add(sun, sun.target);
  const eli = createEli();
  scene.add(eli);
  const steel = 0x263b42,
    gold = 0xeeb14e,
    teal = 0x427c7d,
    cream = 0xffecc2,
    red = 0xb34929;
  const cube = new T.BoxGeometry();
  const mats = new Map();
  function box(x, y, d, w, h, l, color, parent = scene) {
    if (!mats.has(color))
      mats.set(color, new T.MeshStandardMaterial({ color }));
    const mesh = new T.Mesh(cube, mats.get(color));
    mesh.scale.set(w, h, l);
    mesh.position.set(x, y, -d);
    parent.add(mesh);
    return mesh;
  }
  function sign(text, x, y, d, width, color = "#173437") {
    const el = document.createElement("canvas");
    el.width = 512;
    el.height = 100;
    const c = el.getContext("2d");
    c.fillStyle = color;
    c.fillRect(0, 0, 512, 100);
    c.font = "bold 58px monospace";
    c.fillStyle = "#fff2c9";
    c.textAlign = "center";
    c.fillText(text, 256, 70, 493);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(width, width / 5),
      new T.MeshBasicMaterial({ map }),
    );
    m.position.set(x, y, -d);
    scene.add(m);
    return m;
  }
  box(0, -2, 26, 240, 0.15, 220, teal);
  for (let i = 0; i < 30; i++) {
    const h = 4 + ((i * 7) % 17),
      x = (i % 2 ? 1 : -1) * (15 + ((i * 9) % 23)),
      d = i * 2.6;
    box(x, h / 2 - 2, d, 7, h, 6, i % 3 ? 0xa27a5b : 0x577476);
    for (let j = 1; j < h - 2; j += 3) box(x, j, d, 7.1, 1, 6.1, steel);
  }
  box(0, -0.18, 4, 12, 0.36, 14, 0x94897a);
  box(0, -0.18, 41, 12, 0.36, 16, 0x94897a);
  for (const side of [-1, 1]) {
    for (const [d, len, angle] of [
      [13, 4, -side],
      [22, 14, 0],
      [31, 4, side],
    ]) {
      const g = new T.Group();
      scene.add(g);
      g.position.copy(floorAt(d, side * 3));
      g.rotation.x = Math.atan(angle / 4);
      const length = Math.hypot(len, angle);
      box(0, -0.16, 0, 6, 0.32, length, side < 0 ? 0x9f927a : 0x557479, g);
      box(0, 0.014, 0, 0.115, 0.018, length, cream, g);
      box(side * 2.92, 0.44, 0, 0.13, 0.89, length, steel, g);
      box(side * 2.92, 0.92, 0, 0.17, 0.09, length, gold, g);
    }
    box(side * 3, 0.03, 5, 0.11, 0.03, 12, cream);
    box(side * 3, 0.03, 39, 0.11, 0.03, 12, cream);
    box(side * 5.93, 0.48, 4, 0.13, 0.96, 14, steel);
    box(side * 5.93, 0.48, 41, 0.13, 0.96, 16, steel);
  }
  // The bus side faces the service walk. Station prompts use the same coordinates.
  box(-4.1, 1.7, 1.5, 2.5, 2.72, 7, 0xe37930);
  for (let j = -1; j <= 3; j++) box(-2.82, 2, j * 1.22, 0.1, 1.25, 1.07, steel);
  box(-2.61, 0.83, 1, 0.6, 0.26, 0.8, teal);
  box(1.8, 0.62, 1, 0.85, 1.24, 0.65, steel);
  box(1.8, 1.38, 1, 0.79, 0.3, 0.56, gold);
  box(1.82, 2, 1, 0.038, 1.32, 0.04, steel);
  sign("AERIAL", 1.8, 1.85, 0.62, 1.48);
  sign("SEAT 07", -2.44, 1.64, 0.54, 1.68);
  const mirror = box(-1.7, 2.05, 5.4, 0.59, 0.66, 0.12, cream);
  sign("P-3   /   PUMPS", 0, 3.82, 11, 5);
  sign("UPPER WALK", -3, 2.66, 11, 4.1);
  sign("PUMP CHANNEL", 3, 2.66, 11, 4.1);
  for (const x of [-5.22, 5.22]) box(x, 2, 11, 0.2, 4, 0.2, steel);
  box(0, 3.32, 11, 10.6, 0.18, 0.2, steel);
  box(0, 0.07, 22, 0.13, 1.93, 14, steel);
  for (let j = 0; j < 7; j++)
    box(0, -0.86 + j * 0.31, 23, 0.94, 0.08, 0.22, gold);
  sign("LADDER", 0, 2, 23, 2.6);
  const caches = [-1, 1].map((side) => {
    const x = side * 3,
      y = -side;
    box(x, y + 0.46, 27, 1.8, 0.92, 1, teal);
    sign(side < 0 ? "LOCKER" : "CABINET", x, y + 1.64, 27, 2.55);
    return box(x, y + 0.99, 27, 1.84, 0.14, 1.04, gold);
  });
  box(2.99, -0.982, 18, 5.8, 0.022, 7, 0xb89c4e);
  sign("ASH   /   7 m", 3, 0.74, 14.5, 3.3, "#824328");
  const patrols = hazards.map((d, i) => {
    const x = i === 1 ? -3 : 0,
      y = height(d, x),
      side = i === 1 ? -1 : 1;
    for (const edge of [-1, 1]) {
      const sx = x + edge * 2.27;
      box(sx, y + 1.18, d - 3, 1.3, 2.36, 0.57, teal);
      box(sx, y + 1.72, d - 3, 1.32, 0.16, 0.6, gold);
    }
    box(x - 1, y + 0.16, d - 4, 0.58, 0.32, 0.58, 0x655e50);
    sign(
      i === 2 ? "DRAIN" : "METAL",
      x + side * 2.36,
      y + 1.9,
      d + 1,
      1.85,
      "#973e20",
    );
    box(x + side * 2.36, y + 0.9, d + 1, 0.09, 1.8, 0.09, steel);
    const body = new T.Group();
    scene.add(body);
    box(0, 0, 0, 1.3, 0.44, 0.65, steel, body);
    box(0, 0, -0.34, 0.42, 0.17, 0.06, red, body);
    for (const j of [-1, 1])
      box(j * 0.78, 0.11, 0, 0.64, 0.14, 0.86, gold, body);
    const beam = new T.Mesh(
      new T.ConeGeometry(2.52, 3.2, 24, 1, true),
      new T.MeshBasicMaterial({
        color: 0xffcc44,
        transparent: true,
        opacity: 0.25,
        side: T.DoubleSide,
        depthWrite: false,
      }),
    );
    scene.add(beam);
    return { body, beam, d, x, y, side };
  });
  const gate = box(0, 1.8, 46, 11.8, 3.6, 0.4, teal);
  sign("P-3    /    RESEARCH", 0, 4.23, 46, 6);
  box(0, 0.9, 44, 1.28, 1.8, 0.55, steel);
  const light = box(0, 1.36, 43.69, 0.88, 0.39, 0.1, gold);
  sign("RELAY", 0, 2.13, 44, 2);
  const pebble = box(0, 0, 0, 0.15, 0.15, 0.15, cream);
  const tracer = new T.Line(
    new T.BufferGeometry().setFromPoints([new T.Vector3(), mirror.position]),
    new T.LineBasicMaterial({ color: 0xff4625 }),
  );
  tracer.visible = false;
  scene.add(tracer);
  return { scene, eli, tracer, mirror, gate, light, patrols, pebble, caches };
}

export function createDepot({ panel, caption, tone, facts, clear, enterLab }) {
  const world = buildYard();
  let x = 0,
    d = 0,
    age = 0,
    lock = 0,
    immune = 0,
    air = 100,
    stones = 3,
    flight = null,
    shot = 0,
    warning = false;
  let tuned = false,
    loom = false,
    cache = 0,
    refilled = false,
    save = 0,
    repaired = false,
    side = 0,
    action = null;
  const lure = [0, 0, 0];
  const passed = () => save >= 1;
  const near = (a, b) => Math.hypot(x - a, d - b) < 2.05;
  const index = () =>
    hazards.findIndex((n, i) => Math.abs(n - d) < 5.8 && (i !== 1 || x < 0));
  const note = (t) => {
    facts.push(t);
    caption(t);
  };
  function recover() {
    d = save === 2 ? 34 : save === 1 ? 2 : 0;
    x = 0;
    side = 0;
    air = 100;
    lock = immune = 0;
    flight = null;
    lure.fill(0);
    if (shot > 0) shot = 0;
    clear();
    caption("Safe cover · Filter restored");
  }
  function busCheck() {
    if (tuned && loom && !passed()) {
      save = 1;
      note("P-3 lies beyond the mast. Radio and copper loom packed.");
    }
  }
  function use() {
    const current = action;
    action = null;
    if (current) current();
  }
  function throwStone() {
    const i = index();
    if (i < 0 || flight || shot !== -1 || repaired || !stones) return;
    const p = world.patrols[i];
    stones--;
    flight = {
      i,
      from: floorAt(d, x).add(new T.Vector3(0, 1.3, 0)),
      to: new T.Vector3(p.x + p.side * 2.36, p.y + 1.9, -p.d - 1),
      t: 0,
    };
  }
  function tick(dt, { f, h, yaw, sprint }) {
    age += dt;
    immune = Math.max(0, immune - dt);
    const v = ((sprint ? 5.2 : 3.2) * dt) / Math.max(1, Math.hypot(f, h));
    let nx = clamp(
      x + (Math.sin(yaw) * f + Math.cos(yaw) * h) * v,
      -5.55,
      5.55,
    );
    let nd = clamp(
      d + (Math.cos(yaw) * f - Math.sin(yaw) * h) * v,
      -1,
      !passed() ? 3.8 : shot !== -1 ? 5.6 : !cache ? 29 : 43.4,
    );
    if (nd < 5.45) nx = Math.max(nx, -2.1);
    if (nd > 11 && nd < 33) {
      if (!side) side = nx < 0 ? -1 : 1;
      nx = side * Math.max(0.54, nx * side);
    } else side = 0;
    if (Math.abs(nd - 27) < 0.86 && Math.abs(Math.abs(nx) - 3) < 1.19) {
      if (Math.abs(d - 27) >= 0.86) nd = d;
      else nx = x;
    }
    for (const p of world.patrols) {
      if (
        Math.abs(nd - p.d + 3) < 0.64 &&
        Math.abs(Math.abs(nx - p.x) - 2.27) < 0.98
      ) {
        if (Math.abs(d - p.d + 3) >= 0.64) nd = d;
        else nx = x;
      }
    }
    const moving = Math.hypot(d - nd, x - nx) / dt;
    x = nx;
    d = nd;
    world.eli.pose(dt, age, moving, false, true, f);
    if (passed() && shot === 0 && d >= 4) {
      shot = 2;
      tone(720, 0.5);
      caption("Drone targeting you · Get behind the barrier!", 2);
    }
    if (shot > 0 && (shot -= dt) <= 0) {
      shot = -1;
      world.mirror.visible = false;
      tone(110, 0.4);
      tone(920, 0.35, 0.18);
      lure[0] = 5;
      caption(
        "Glass breaks. A shard hits metal. The drone turns toward the sound.",
        5,
      );
    }
    if (flight) {
      flight.t += dt * 1.8;
      world.pebble.position.lerpVectors(
        flight.from,
        flight.to,
        Math.min(1, flight.t),
      );
      world.pebble.position.y += 2 * Math.sin(Math.PI * flight.t);
      if (flight.t >= 1) {
        tone(900, 0.3);
        if (!lock) {
          lure[flight.i] = 5;
          caption("Metal clang · Drone investigating for 5 seconds");
        } else caption("Break line of sight first.");
        flight = null;
      }
    }
    world.pebble.visible = !!flight;
    const ash = d > 14.5 && d < 21.5 && x > 0;
    if (ash) air -= 4 * dt;
    if (cache && d >= 33 && save < 2) {
      save = 2;
      note("Relay ahead. The cell must stay with me.");
    }
    if (d >= 33 && d <= 35) air = Math.min(100, air + 10 * dt);
    let seen = false;
    for (const [i, p] of world.patrols.entries()) {
      if (lure[i] > 0 && (lure[i] -= dt) <= 0)
        caption("Drone returning to patrol");
      const cx =
        p.x +
        (lure[i] > 0 ? p.side * 2.36 : Math.sin((age * Math.PI) / 4) * 2.35);
      p.body.position.set(cx, p.y + 3.25 + 0.09 * Math.sin(age * 4), -p.d);
      p.beam.position.set(cx, p.y + 1.64, -p.d);
      p.beam.visible = !(repaired && i === 2) && lure[i] <= 0;
      p.body.visible = !(repaired && i === 2);
      const exposed =
        p.beam.visible &&
        shot === -1 &&
        immune === 0 &&
        (i !== 1 || x < 0) &&
        Math.hypot(x - cx, d - p.d) < 2.52;
      p.beam.material.color.setHex(exposed ? 0xff3726 : 0xffcc44);
      if (exposed) seen = true;
    }
    world.tracer.visible = shot > 0 && shot < 0.55;
    if (world.tracer.visible) {
      const start = world.patrols[0].body.position,
        points = world.tracer.geometry.attributes.position;
      points.setXYZ(0, start.x, start.y, start.z);
      points.needsUpdate = true;
    }
    lock = seen ? lock + dt : 0;
    if (lock >= 2) {
      air -= 35;
      lock = 0;
      immune = 3;
      tone(95, 0.36);
      caption("Seal hit · Move clear of the beam!");
    }
    if (air <= 0) recover();
    if (air <= 40 && !warning) {
      warning = true;
      tone(170);
      caption("Low filter · Reach clean air.");
    }
    if (air > 40) warning = false;
    return { air, ash, lock };
  }
  function draw({ camera, renderer, third, yaw, pitch }) {
    const pos = floorAt(d, x);
    world.eli.position.copy(pos);
    world.eli.rotation.y = -yaw;
    world.eli.visible = third;
    camera.position.copy(pos);
    camera.position.y += 1.5;
    if (third) {
      camera.position.add(
        new T.Vector3(-Math.sin(yaw) * 2.5, 0.82, Math.cos(yaw) * 2.5),
      );
    }
    camera.rotation.set(pitch - (third ? 0.17 : 0), -yaw, 0, "YXZ");
    let goal = !passed()
      ? !tuned
        ? "Tune the yellow aerial on the right"
        : "Pull copper from the seat on the left"
      : !cache
        ? d < 11
          ? "Left · Upper walk     Right · Pump channel"
          : "Reach either yellow kit past the ladder"
        : !repaired
          ? "Cross the last sweep to the relay"
          : "Take the lift at the relay";
    let label = "";
    action = null;
    const offer = (text, fn) => {
      label = text;
      action = fn;
    };
    if (!tuned && near(1.8, 1))
      offer("Tune radio", () =>
        panel(
          "Bus aerial · Maintenance channel",
          "An unfamiliar voice",
          "Micheal   “P-3 to the pump crew. I’m on backup power. Anyone still out there?”\nEli   “Did a girl come through? Yellow jacket. Her name’s Nia.”\nMicheal   “Who gave you this frequency?”\nEli   “Mum set it up.”",
          {
            "Fit dispatch strip to map": () => {
              tuned = true;
              note(
                "The blue line runs from Depot 7 through the red mast to P-3 · Pump Research.",
              );
              busCheck();
            },
          },
        ),
      );
    if (!loom && !repaired && near(-2.4, 1))
      offer("Pull copper loom", () => {
        loom = true;
        note("Copper loom taken from under seat 07.");
        busCheck();
      });
    if (Math.abs(d - 23) < 1.7 && Math.abs(x) < 2)
      offer("Switch via ladder", () => {
        x = -side * 1.2;
        side = -side;
        lock = 0;
        caption(side < 0 ? "Upper walk" : "Pump channel");
      });
    if (near(Math.sign(x) * 3, 27)) {
      const here = Math.sign(x);
      if (!cache)
        offer("Take fuse and cell", () => {
          cache = here;
          world.caches[here < 0 ? 0 : 1].visible = false;
          note("Kit opened · Fuse and one power cell.");
        });
      else if (cache !== here && !refilled && air < 100)
        offer("Refill filter", () => {
          air = 100;
          refilled = true;
          world.caches[here < 0 ? 0 : 1].visible = false;
          caption("Spare filter used.");
        });
    }
    if (near(0, 44) && cache && loom && tuned && !repaired)
      offer("Repair relay", () => {
        repaired = true;
        loom = false;
        world.gate.position.y = 6;
        world.light.material = new T.MeshBasicMaterial({ color: 0x60eca5 });
        note(
          "Checkpoint open. The loom and fuse are installed. I kept the power cell.",
        );
        panel(
          "Checkpoint terminal · P-3",
          "Research grant suspended",
          "The guard powers down. The lift below the red mast is still running.\n\nEli   “Rehema, I’ve got a name for the place. Pump Research.”\n\nThe service lift is ready.",
          { "Inspect the gate": () => {} },
        );
      });
    if (repaired && near(0, 44)) offer("Take lift to P-3", enterLab);
    const i = index();
    if (i >= 0 && near(world.patrols[i].x - 1, hazards[i] - 4) && stones < 3)
      offer("Refill stones", () => {
        stones = 3;
        caption("Three stones ready");
      });
    const threat =
      shot > 0
        ? "TARGETED"
        : lock > 0
          ? "LOCK " + (2 - lock).toFixed(1) + " s"
          : immune > 0
            ? "Protected"
            : i >= 0 && lure[i] > 0
              ? "Distracted"
              : d > 14.5 && d < 21.5 && x > 0
                ? "ASH"
                : d >= 33 && d <= 35
                  ? "Recharging"
                  : "";
    renderer.render(world.scene, camera);
    return {
      goal,
      label,
      threat,
      air: Math.ceil(air),
      stones,
      canThrow: shot === -1 && i >= 0 && !flight && stones && !repaired,
      save,
      inventory: [
        loom && "Loom",
        cache && !repaired && "Fuse",
        cache && "Cell",
        repaired && "Gate open",
      ]
        .filter(Boolean)
        .join(" · "),
    };
  }
  return { tick, draw, use, recover, throwStone };
}
