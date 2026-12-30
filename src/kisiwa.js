import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createEli } from "./eli.js";

export const clamp = T.MathUtils.clamp;
export const V = (...args) => new T.Vector3(...args);
export function route(s, x = 0) {
  const a = clamp((s - 48) / 50, 0, 0.8),
    tail = Math.max(0, s - 88);
  const pos = V(
    50 * (1 - Math.cos(a)) + tail * Math.sin(a) + x * Math.cos(a),
    -9 * clamp(s / 168, 0, 1),
    -Math.min(s, 48) - 50 * Math.sin(a) - tail * Math.cos(a) + x * Math.sin(a),
  );
  return { a, pos };
}
export function build(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const camera = new T.PerspectiveCamera(66, 1, 0.04, 420),
    scene = new T.Scene();
  scene.background = new T.Color(0xf9dfb3);
  scene.fog = new T.FogExp2(0xf8d6ad, 0.009);
  scene.add(new T.HemisphereLight(0xfff5e0, 0xab9690, 1.36));
  const sun = new T.DirectionalLight(0xffddae, 2.45);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -13,
    right: 13,
    top: 13,
    bottom: -13,
    near: 1,
    far: 100,
  });
  sun.shadow.normalBias = 0.022;
  scene.add(sun, sun.target);
  const iron = 0x25363a,
    green = 0x437573,
    stone = 0xb5a48c,
    rust = 0xa34827,
    ochre = 0xf5ad30,
    white = 0xfff2cd;
  const fixed = new T.Group();
  scene.add(fixed);
  const mats = new Map();
  function mesh(g, c, x, y, z, p = fixed) {
    if (!mats.has(c)) mats.set(c, new T.MeshStandardMaterial({ color: c }));
    const m = new T.Mesh(g, mats.get(c));
    m.position.set(x, y, z);
    m.receiveShadow = m.castShadow = true;
    p.add(m);
    return m;
  }
  function box(x, y, z, w, h, d, c, p) {
    return mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
  }
  function cyl(x, y, z, r, h, c, p, n = 16) {
    return mesh(new T.CylinderGeometry(r, r, h, n), c, x, y, z, p);
  }
  function group(parent, x, y, z) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function sign(str, x, y, z, width, angle = 0) {
    const can = document.createElement("canvas");
    can.width = 512;
    can.height = 128;
    const ctx = can.getContext("2d");
    ctx.fillStyle = "#193733";
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = "#ffedba";
    ctx.font = "bold 78px monospace";
    ctx.textAlign = "center";
    ctx.fillText(str, 256, 90, 490);
    const map = new T.CanvasTexture(can);
    map.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(width, width / 4),
      new T.MeshBasicMaterial({ map }),
    );
    m.position.set(x, y, z);
    m.rotation.y = angle;
    scene.add(m);
  }
  // Repair room and hatch
  box(0, -0.12, 2.5, 6, 0.24, 5, stone);
  box(0, 3.12, 2.5, 6.2, 0.24, 5.2, iron);
  box(0, 1.5, 5, 6, 3, 0.14, green);
  box(-3, 1.5, 2.5, 0.14, 3, 5, 0x897e6c);
  for (const side of [-1, 1]) box(2 * side, 1.5, 0, 2, 3, 0.15, 0xc5af90);
  const shutter = box(0, 1.5, 0, 2, 3, 0.12, green, scene);
  for (let i = 0; i < 14; i++)
    box(0, i * 0.2 - 1.35, 0.07, 2, 0.025, 0.03, iron, shutter);
  box(0, -0.65, 0.13, 0.65, 0.055, 0.07, ochre, shutter);
  for (let i = 0; i <= 5; i++) box(3, 1.5, i, 0.14, 3, 0.09, iron);
  box(3, 0.47, 2.5, 0.13, 0.94, 5, green);
  box(3, 2.78, 2.5, 0.12, 0.46, 5, stone);
  for (let i = 0; i < 6; i++) box(0, 2.88, i, 6, 0.18, 0.14, 0x674534);
  for (let i = 0; i < 3; i++)
    box(0, 0.28 + i * 0.025, 4.35, 3.6, 0.38, 0.86, [iron, white, green][i]);
  box(-1.4, 0.6, 4.35, 0.6, 0.16, 0.58, white);
  box(-2.47, 0.84, 2, 1, 0.12, 2.5, 0x815234);
  for (const x of [-2.85, -2.08])
    for (const z of [1, 3.05]) box(x, 0.4, z, 0.08, 0.8, 0.08, iron);
  // Fan cage and motor
  const fan = group(fixed, -2.38, 1.48, 2);
  fan.rotation.y = Math.PI / 2;
  box(0, -0.54, 0, 0.45, 0.08, 0.36, iron, fan);
  box(0, -0.31, 0, 0.095, 0.48, 0.09, iron, fan);
  cyl(0, 0, 0, 0.115, 0.34, ochre, fan).rotation.x = Math.PI / 2;
  for (const r of [0.19, 0.3, 0.4])
    mesh(new T.TorusGeometry(r, 0.012, 6, 36), iron, 0, 0, 0.18, fan);
  for (let i = 0; i < 8; i++)
    box(0, 0, 0.18, 0.013, 0.8, 0.013, iron, fan).rotation.z =
      (i * Math.PI) / 8;
  const blades = group(scene, -2.27, 1.48, 2);
  blades.rotation.y = Math.PI / 2;
  for (let i = 0; i < 3; i++) {
    const g = group(blades, 0, 0, 0);
    g.rotation.z = i * 2.094;
    box(0, 0.22, 0, 0.145, 0.3, 0.035, green, g).rotation.z = 0.16;
  }
  box(-2.2, 0.93, 2.62, 0.09, 0.05, 0.49, stone);
  for (let i of [-1, 1])
    box(-2.2 + i * 0.064, 0.93, 2.88, 0.04, 0.05, 0.14, stone);
  sign("10 mm", -2.9, 1.6, 2.95, 0.62, Math.PI / 2);
  for (let i = 0; i < 5; i++)
    cyl(-2.5, 0.99, 1.05 + i * 0.134, 0.063, 0.18, i % 2 ? rust : iron);
  box(2.72, 0.92, 2.5, 0.58, 0.1, 2, 0x704838);
  const bread = group(scene, 2.64, 1, 2.47);
  cyl(0, 0.05, 0, 0.24, 0.12, iron, bread);
  cyl(0, 0.14, 0, 0.205, 0.07, 0xe5aa51, bread);
  box(6, 2.1, 2.5, 6, 0.026, 0.026, iron);
  box(9, -5, 2.5, 4, 12, 6, stone);
  box(9, 2.6, 2.5, 4.7, 0.14, 6.7, rust);
  for (let z of [0, 2, 4]) box(7.2, 1.8, z, 0.12, 1.7, 0.12, iron);
  sign("REHEMA", 6.93, 0.72, 2.5, 1.45, -Math.PI / 2);
  for (let i = 0; i < 4; i++)
    box(7.45 + i * 0.32, 1.54, 2.5, 0.32, 1.12, 0.46, i % 2 ? ochre : green);
  box(1.8, 0.45, 0.27, 0.75, 0.9, 0.5, iron);
  box(1.8, 1, 0.24, 0.44, 0.21, 0.26, ochre);
  box(1.92, 1.25, 0.24, 0.02, 0.38, 0.02, iron);
  sign("FILTERS", 1.8, 0.6, 0.53, 0.68);
  const board = group(scene, -1.38, 0.52, 0.28);
  board.rotation.x = 1.35;
  box(0, 0, 0, 0.26, 0.055, 0.89, 0x99482e, board);
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      cyl(
        0.12 * i,
        -0.063,
        0.32 * j,
        0.059,
        0.067,
        i + j === 2 ? ochre : iron,
        board,
      ).rotation.z = Math.PI / 2;
  const eli = createEli();
  scene.add(eli);
  const carried = board.clone();
  carried.position.set(0, 1, 0.35);
  carried.rotation.x = -Math.PI / 2;
  eli.add(carried);
  // Shoreline, repeating piers and building silhouettes
  box(0, -12.5, -65, 590, 0.25, 570, 0x497d80);
  let seed = 37;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 170; i++) {
    const x = rand() * 260 - 110,
      z = rand() * -250 + 25;
    if (x > -10 && x < 98 && z > -180) continue;
    const h = 5 + rand() * 29,
      w = 6 + rand() * 9;
    box(x, h / 2 - 13, z, w, h, 9, [0x667577, 0x948a7c, 0x56676a][i % 3]);
    for (let j = 2; j < h; j += 3) box(x, j - 13, z, w + 0.08, 1.25, 9.1, iron);
    if (i % 3 === 0) cyl(x, h - 12, z, 1.7, 2.6, iron);
  }
  for (let i = 0; i < 42; i++) {
    const s = i * 4,
      side = i % 2 ? -1 : 1,
      p = route(s, side * (11 + rand() * 22)).pos;
    if (s < 12 || s > 147) continue;
    const h = rand() * 12 + 4;
    box(p.x, h / 2 - 13, p.z, 7, h, 6, stone);
    box(p.x, h - 13, p.z, 7.4, 0.24, 6.4, i % 3 ? rust : green);
    for (let j = 0; j < 3; j++)
      box(p.x - 2 + j * 2, h - 14.55, p.z + 3.01, 1.1, 1.65, 0.1, iron);
  }
  for (let i = 0; i < 5; i++) {
    const x = 18 + i * 23,
      z = -74 - i * 21;
    box(x, 2, z, 1.55, 30, 1.6, rust);
    box(x, 16, z, 33, 0.9, 1, rust);
    box(x + 9, 11, z, 0.07, 10, 0.07, iron);
    box(x + 9, 6, z, 4, 2, 2, green);
    box(x, 14, z, 3, 3, 3, ochre);
  }
  for (let i = 0; i < 12; i++)
    cyl(0, i * 3 - 11, -119, 1.1 - i * 0.065, 3, i % 2 ? white : rust);
  // Ferry ramp, 168 m measured along centre line
  for (let s = 0; s < 168; s += 2) {
    const { pos, a } = route(s + 1),
      g = group(fixed, ...pos.toArray());
    g.rotation.order = "YXZ";
    g.rotation.y = -a;
    g.rotation.x = -Math.atan(9 / 168);
    box(0, -0.16, 0, 4, 0.32, 2.1, 0x92897d, g);
    box(0.01, 0.012, 0, 0.125, 0.02, 2.05, white, g);
    for (const side of [-1, 1]) {
      box(1.96 * side, 0.43, 0, 0.09, 0.86, 0.1, iron, g);
      box(1.96 * side, 0.85, 0, 0.095, 0.085, 2.1, s % 8 ? iron : ochre, g);
      box(1.91 * side, 0.08, 0, 0.16, 0.16, 2.1, stone, g);
    }
    if (s % 8 === 0) {
      box(0, -6, 0, 0.7, 12, 0.7, stone, g);
      box(0, 0.012, 0, 3.8, 0.019, 0.044, iron, g);
    }
  }
  sign("NIA  0:38", -1.54, 1.18, -3, 1.3);
  box(-1.54, 0.58, -3.06, 0.09, 1.4, 0.09, iron);
  const end = group(fixed, ...route(168).pos.toArray());
  end.rotation.y = -0.8;
  box(0, -0.16, -7, 8, 0.32, 14, stone, end);
  box(0, 0.018, -0.18, 6, 0.03, 0.35, white, end);
  box(0, 0.5, -13.9, 8, 1, 0.15, green, end);
  for (const x of [-4, 4]) box(x, 0.5, -7, 0.15, 1, 14, green, end);
  for (let i = 0; i < 6; i++)
    box(0.6, 0.09 + i * 0.134, -6, 1.1, 0.12, 0.85, 0x884525, end);
  for (const x of [0.16, 1.04])
    box(x, 0.41, -5.56, 0.09, 0.83, 0.06, iron, end);
  box(-1.5, 1.52, -6, 0.12, 3, 0.12, iron, end);
  box(-1, 3, -6, 1.1, 0.12, 0.12, iron, end);
  mesh(new T.CylinderGeometry(0.16, 0.33, 0.46), ochre, -0.62, 2.72, -6, end);
  const ep = route(178).pos;
  sign("BELL LANDING", ep.x, -7, ep.z, 4, -0.8);
  // Batch static geometry by material.
  fixed.updateMatrixWorld(true);
  for (const mat of mats.values()) {
    const parts = [];
    fixed.traverse((o) => {
      if (o.material === mat)
        parts.push(o.geometry.applyMatrix4(o.matrixWorld));
    });
    if (!parts.length) continue;
    const m = new T.Mesh(mergeGeometries(parts), mat);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    parts.forEach((g) => g.dispose());
  }
  scene.remove(fixed);
  return {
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
  };
}
