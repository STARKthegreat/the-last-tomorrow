import * as T from "three";
import { createEli } from "./eli.js";

// x is lateral, d is metres from the inner airlock.
export const stations = [
  ["micheal", 1.6, 2.8, "MICHEAL"],
  ["archive", -3.2, 5, "DISPATCH"],
  ["ledger", 3.2, 5, "LEDGER"],
  ["radio", -3.2, 8.2, "REPEATER"],
  ["cutoff", 3.2, 8.2, "CUTOFF"],
  ["generator", -3.2, 11.4, "GENERATOR"],
  ["observation", 3.2, 11.4, "OBSERVATION"],
  ["core", 0, 12.6, "CORE"],
];
export function labWorld() {
  const scene = new T.Scene(),
    eli = createEli();
  scene.add(eli);
  scene.background = new T.Color(0x10232a);
  scene.fog = new T.FogExp2(0x122c34, 0.026);
  scene.add(new T.HemisphereLight(0xe2f6ff, 0x554133, 1.18));
  const teal = 0x30616a,
    metal = 0x24363b,
    black = 0x101f24,
    cream = 0xe8dbb4,
    brass = 0xb6723e,
    yellow = 0xffb84d;
  const glow = (c) => new T.MeshBasicMaterial({ color: c });
  const mint = glow(0x8ff6de),
    amber = glow(0xffbb5c),
    white = glow(0xfff3cb);
  const boxGeo = new T.BoxGeometry(),
    mats = new Map();
  function mesh(geo, c, x, y, d, parent = scene) {
    if (!mats.has(c))
      mats.set(
        c,
        c.isMaterial
          ? c
          : new T.MeshStandardMaterial({ color: c, roughness: 0.62 }),
      );
    const m = new T.Mesh(geo, mats.get(c));
    m.position.set(x, y, -d);
    parent.add(m);
    return m;
  }
  function box(x, y, d, w, h, l, c, parent) {
    const m = mesh(boxGeo, c, x, y, d, parent);
    m.scale.set(w, h, l);
    return m;
  }
  function light(x, y, d, c, p, r) {
    const l = new T.PointLight(c, p, r);
    scene.add(l);
    l.position.set(x, y, -d);
    return l;
  }
  function label(text, x, y, d, w, color = "#f0e7c9", bg = "#10272a") {
    const el = document.createElement("canvas");
    el.width = 512;
    el.height = 100;
    const ctx = el.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 100);
    ctx.fillStyle = color;
    ctx.font = "bold 68px monospace";
    ctx.textAlign = "center";
    ctx.fillText(text, 256, 74, 480);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    return mesh(
      new T.PlaneGeometry(w, w / 5),
      new T.MeshBasicMaterial({ map }),
      x,
      y,
      d,
    );
  }
  // Pump hall, raised metal walkway, service tunnel and pressure doors.
  box(0, -0.19, 6.5, 15, 0.36, 23, metal);
  box(0, 7.1, 7, 15, 0.2, 23, black);
  box(0, 3.5, 18, 15, 7, 0.3, teal);
  box(0, 3, -4, 15, 6, 0.2, metal);
  for (let i = -3; i < 18; i += 2) {
    box(0, -0.01, i, 4, 0.03, 1.96, 0x53666a);
    for (const side of [-1, 1])
      box(side * 1.9, 0.016, i, 0.072, 0.02, 1.87, yellow);
  }
  for (const side of [-1, 1]) {
    box(side * 7.5, 3.5, 7, 0.28, 7, 23, teal);
    box(side * 4.65, 3.2, 0.8, 5.7, 6.5, 0.28, metal);
    box(side * 1.85, 1.65, 0.8, 0.13, 3.3, 0.35, amber);
    box(side * 4.74, 2.3, 6, 0.11, 4.6, 11.7, black);
    for (let j = 2; j <= 16; j += 3.5) {
      box(side * 6.65, 3.5, j, 0.54, 7, 0.53, metal);
      box(side * 5.25, 4.95, j, 4, 0.35, 0.33, brass).rotation.z = side * 0.63;
      box(side * 5.66, 3.92, j, 0.18, 1.84, 0.18, white);
      box(side * 2.75, 6.52, j, 0.34, 0.12, 2.74, mint);
      box(0, 6.86, j, 14, 0.26, 0.32, metal);
    }
    for (let j = 0; j < 3; j++) {
      const pipe = mesh(
        new T.CylinderGeometry(0.13, 0.13, 19, 12),
        j === 1 ? teal : brass,
        side * (5 + j * 0.47),
        5.87,
        8,
      );
      pipe.rotation.x = Math.PI / 2;
    }
    for (let j = 0; j < 7; j++) {
      box(
        side * 4.62,
        1.2,
        1.9 + j * 1.62,
        0.25,
        2.4,
        1.51,
        j % 2 ? teal : metal,
      );
      box(
        side * 4.47,
        2.12,
        1.9 + j * 1.62,
        0.05,
        0.06,
        0.94,
        j % 3 ? amber : mint,
      );
    }
  }
  box(0, 5.1, 0.8, 4.1, 3.7, 0.28, metal);
  label("P-3   /   PUMP RESEARCH", 0, 3.87, 0.61, 4.3);
  for (let d of [2, 8, 13]) light(0, 4, d, 0xffe1b0, 40, 9);
  light(-4, 2.4, 6, 0x47ffd9, 16, 7);
  light(4, 2.7, 9, 0xff9447, 22, 7);
  const doors = [-1, 1].map((k) =>
    box(k * 0.9, 1.65, 0.82, 1.8, 3.3, 0.15, teal),
  );
  // Repaired containment ring and its two independent shutters.
  const rotor = new T.Group();
  scene.add(rotor);
  rotor.position.set(0, 3.23, -15.9);
  const loop = (r, t, c, z) =>
    mesh(new T.TorusGeometry(r, t, 10, 72), c, 0, 0, z, rotor);
  loop(3.04, 0.29, metal, 0);
  loop(2.73, 0.11, brass, -0.1);
  loop(3.3, 0.06, brass, 0);
  const energy = loop(2.54, 0.055, mint, 0);
  for (let i = 0; i < 32; i++) {
    const a = (Math.PI * i) / 16;
    box(
      3.02 * Math.cos(a),
      3.02 * Math.sin(a),
      -0.18,
      0.67,
      0.18,
      0.41,
      i % 4 === 0 ? amber : teal,
      rotor,
    ).rotation.z = a;
  }
  const shutters = [-1, 1].map((k) => {
    const g = new T.Group();
    scene.add(g);
    g.position.set(k * 1.93, 0, -14.7);
    box(0, 3.4, 0, 3.86, 6.8, 0.27, metal, g);
    for (let i = 0; i < 10; i++)
      box(0, 0.34 + i * 0.64, -0.15, 3.77, 0.55, 0.12, teal, g);
    box(-k * 1.83, 3.4, -0.25, 0.07, 6.6, 0.1, amber, g);
    return g;
  });
  const year = label("2026", 0, 3.42, 15.25, 3.25, "#b5fff5");
  const coreLight = light(0, 3, 14, 0x2fffee, 0, 8);
  const cable = box(0, 0.026, 11.4, 6.4, 0.028, 0.075, mint);
  const lights = {};
  for (const [key, x, d, text] of stations.slice(1)) {
    box(x, 0.05, d, 2.04, 0.09, 1.23, black);
    box(x, 0.53, d, 1.66, 1, 0.82, teal);
    box(x, 1.04, d, 1.92, 0.13, 1.04, metal);
    box(x, 1.25, d + 0.28, 1.76, 0.55, 0.13, black);
    label(text, x, 1.32, d + 0.19, 1.64);
    lights[key] = box(x, 1.01, d - 0.53, 1.5, 0.055, 0.06, amber);
    const pulses = ["generator", "observation", "core"].indexOf(key) + 1;
    for (let j = 0; j < pulses; j++)
      box(
        x - 0.22 * (pulses - 1) + j * 0.44,
        1.14,
        d - 0.21,
        0.21,
        0.06,
        0.23,
        white,
      );
    if (key === "ledger")
      for (let j = 0; j < 2; j++)
        box(
          x - 0.34 + j * 0.66,
          1.13,
          d - 0.13,
          0.49,
          0.025,
          0.56,
          cream,
        ).rotation.y = 0.1 - j * 0.23;
    if (key === "radio")
      for (let i = 0; i < 2; i++)
        box(x - 0.8 + i * 1.6, 1.78, d, 0.026, 1.38, 0.026, brass);
  }
  const lever = box(3.2, 1.28, 7.89, 0.66, 0.13, 0.12, 0xce4e22);
  // Micheal's proxy uses a patched coat, grey beard and scorched cuff.
  const man = new T.Group();
  scene.add(man);
  man.position.set(1.6, 0, -2.8);
  const skin = 0x78482e;
  for (const k of [-1, 1]) {
    box(k * 0.135, 0.39, 0, 0.2, 0.76, 0.23, metal, man);
    box(k * 0.135, 0.09, -0.05, 0.22, 0.18, 0.36, black, man);
    box(k * 0.345, 1.14, 0, 0.175, 0.65, 0.24, cream, man).rotation.z = k * 0.1;
    box(k * 0.37, 0.86, 0, 0.18, 0.12, 0.25, k > 0 ? black : teal, man);
    box(k * 0.37, 0.74, 0, 0.14, 0.18, 0.2, skin, man);
  }
  box(0, 1.02, 0, 0.54, 0.91, 0.39, cream, man);
  box(0, 1.12, -0.203, 0.18, 0.73, 0.02, teal, man);
  box(0.17, 1.31, -0.218, 0.13, 0.1, 0.016, brass, man);
  mesh(new T.SphereGeometry(0.214, 16, 12), skin, 0, 1.69, 0, man).scale.y =
    1.17;
  box(0, 1.86, 0.027, 0.36, 0.13, 0.35, 0x706e60, man);
  box(0, 1.56, -0.135, 0.29, 0.17, 0.14, 0x8d8979, man);
  for (const k of [-1, 1])
    box(k * 0.079, 1.72, -0.198, 0.072, 0.022, 0.02, black, man);
  const dot = mesh(new T.OctahedronGeometry(0.106), amber, 0, 2, 0);
  function animate(state, t, x, d, target) {
    man.rotation.y = Math.atan2(x - 1.6, 2.8 - d);
    for (let i = 0; i < 2; i++) {
      doors[i].position.x = (2 * i - 1) * (state.open ? 2.82 : 0.9);
      shutters[i].position.x =
        (2 * i - 1) * (state.progress >= 2 ? 5.94 : 1.93);
    }
    rotor.rotation.z = state.loan ? t * 0.24 : 0;
    energy.visible = state.loan || (state.success && !state.warned);
    coreLight.intensity = energy.visible ? 64 : 0;
    year.visible = state.success;
    cable.visible = state.progress >= 1;
    lever.rotation.z = state.loan ? 0.5 : -0.5;
    for (const [key, m] of Object.entries(lights))
      m.material = state[key] ? mint : amber;
    dot.visible = !!target;
    if (target) {
      dot.position.set(
        target[1],
        (target[0] === "micheal" ? 2.31 : 1.89) + Math.sin(t * 3) * 0.064,
        -target[2],
      );
      dot.rotation.y = t;
    }
  }
  return { scene, eli, animate };
}
