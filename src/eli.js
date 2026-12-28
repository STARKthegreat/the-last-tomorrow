import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Local forward is -Z. Bake the segmented outfit into one vertex-coloured skin.
export function createEli() {
  const root = new T.Group(),
    bones = [],
    pieces = [];
  function joint(parent, name, x, y, z = 0) {
    const b = new T.Bone();
    b.name = name;
    b.position.set(x, y, z);
    parent.add(b);
    bones.push(b);
    b.updateWorldMatrix(true, false);
    return b;
  }
  function piece(b, g, color, x, y, z, rx = 0, rz = 0) {
    g = g.index ? g.toNonIndexed() : g;
    g.rotateX(rx).rotateZ(rz).translate(x, y, z).applyMatrix4(b.matrixWorld);
    g.deleteAttribute('uv');
    const count = g.attributes.position.count,
      rgb = new T.Color(color);
    const colors = new Float32Array(count * 3),
      ids = new Uint16Array(count * 4),
      weights = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      rgb.toArray(colors, 3 * i);
      ids[i * 4] = bones.indexOf(b);
      weights[i * 4] = 1;
    }
    g.setAttribute('color', new T.BufferAttribute(colors, 3));
    g.setAttribute('skinIndex', new T.BufferAttribute(ids, 4));
    g.setAttribute('skinWeight', new T.BufferAttribute(weights, 4));
    pieces.push(g);
  }
  const box = (b, c, x, y, z, w, h, d, r = 0.012) =>
    piece(b, new RoundedBoxGeometry(w, h, d, 1, r), c, x, y, z);
  const oval = (b, c, x, y, z, w, h, d) =>
    piece(b, new T.IcosahedronGeometry(1, 1).scale(w, h, d), c, x, y, z);
  const tube = (b, c, x, y, z, a, l, h) =>
    piece(b, new T.CylinderGeometry(a, l, h, 10), c, x, y, z);
  const ink = 0x19232a,
    leather = 0x623629,
    copper = 0xdf6122,
    coat = 0x247174,
    skin = 0x793f29,
    gold = 0xfac264;
  const hips = joint(root, 'Pelvis', 0, 0.87),
    chest = joint(hips, 'Spine', 0, 0.09),
    head = joint(chest, 'Head', 0, 0.59);
  oval(hips, ink, 0, 0.01, 0, 0.227, 0.165, 0.16);
  box(chest, coat, 0, 0.205, 0, 0.448, 0.51, 0.302, 0.11);
  box(chest, leather, 0, -0.012, 0, 0.462, 0.073, 0.305);
  box(chest, gold, 0, -0.012, -0.16, 0.09, 0.056, 0.025);
  tube(chest, skin, 0, 0.48, 0, 0.083, 0.09, 0.18);
  oval(chest, copper, 0, 0.443, 0.015, 0.252, 0.109, 0.216);
  oval(chest, 0xaf3619, 0, 0.49, 0, 0.209, 0.063, 0.188);
  oval(head, skin, 0, 0.003, -0.024, 0.148, 0.187, 0.156);
  oval(head, 0x22191a, 0, 0.082, 0.005, 0.164, 0.15, 0.167);
  for (let i = 0; i < 34; i++) {
    const a = i * 2.4,
      r = 0.146 * Math.sqrt(i / 34);
    oval(
      head,
      i % 3 ? 0x271b1c : 0x392421,
      r * Math.sin(a),
      0.208 - (0.125 * i) / 34,
      r * Math.cos(a),
      0.052,
      0.058,
      0.051,
    );
  }
  box(head, ink, 0, 0.021, -0.15, 0.287, 0.083, 0.077, 0.038);
  box(head, ink, 0, -0.083, -0.143, 0.206, 0.115, 0.122, 0.045);
  // Canvas rucksack, bedroll, brass clasps, oxygen gauge and radio aerial.
  box(chest, leather, 0, 0.206, 0.201, 0.392, 0.45, 0.206, 0.062);
  box(chest, 0xad683b, 0, 0.167, 0.27, 0.353, 0.314, 0.124, 0.044);
  box(chest, 0xc58a4e, 0, 0.298, 0.316, 0.376, 0.116, 0.071, 0.031);
  box(chest, ink, 0, 0.145, 0.343, 0.123, 0.061, 0.016);
  box(chest, 0x77fff2, 0, 0.145, 0.353, 0.091, 0.022, 0.01);
  piece(
    chest,
    new T.CylinderGeometry(0.074, 0.074, 0.48, 12),
    0x979466,
    0,
    0.413,
    0.234,
    0,
    Math.PI / 2,
  );
  tube(chest, ink, -0.187, 0.47, 0.21, 0.006, 0.009, 0.38);
  const sides = [];
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'L' : 'R';
    oval(head, skin, 0.143 * s, 0, 0.006, 0.031, 0.052, 0.032);
    box(head, 0x64b7bc, 0.069 * s, 0.02, -0.191, 0.103, 0.049, 0.018);
    box(chest, leather, 0.17 * s, 0.224, 0, 0.056, 0.464, 0.32);
    box(chest, leather, 0.121 * s, 0.18, 0.351, 0.035, 0.305, 0.018);
    box(chest, gold, 0.121 * s, 0.224, 0.366, 0.049, 0.044, 0.017);
    piece(
      chest,
      new T.CylinderGeometry(0.079, 0.079, 0.044, 12),
      leather,
      0.135 * s,
      0.413,
      0.234,
      0,
      Math.PI / 2,
    );
    const thigh = joint(hips, 'Thigh' + side, 0.112 * s, -0.016),
      shin = joint(thigh, 'Shin' + side, 0, -0.385),
      foot = joint(shin, 'Boot' + side, 0, -0.37);
    tube(thigh, 0x374249, 0, -0.173, 0, 0.119, 0.091, 0.403);
    box(thigh, 0x554738, 0.093 * s, -0.177, 0, 0.092, 0.154, 0.17);
    tube(shin, ink, 0, -0.151, 0, 0.092, 0.066, 0.36);
    box(shin, 0x535853, 0, -0.01, -0.065, 0.15, 0.161, 0.083, 0.032);
    tube(shin, leather, 0, -0.287, 0, 0.092, 0.086, 0.171);
    box(foot, leather, 0, -0.018, -0.048, 0.18, 0.137, 0.297, 0.048);
    box(foot, ink, 0, -0.079, -0.048, 0.19, 0.045, 0.309);
    const arm = joint(chest, 'Shoulder' + side, 0.253 * s, 0.372),
      elbow = joint(arm, 'Elbow' + side, 0, -0.287),
      hand = joint(elbow, 'Hand' + side, 0, -0.253);
    oval(arm, coat, 0, -0.033, 0, 0.109, 0.134, 0.119);
    tube(arm, coat, 0, -0.163, 0, 0.104, 0.083, 0.277);
    tube(arm, copper, 0, -0.152, 0, 0.104, 0.101, 0.056);
    tube(elbow, coat, 0, -0.097, 0, 0.089, 0.065, 0.27);
    tube(elbow, leather, 0, -0.208, 0, 0.077, 0.074, 0.091);
    oval(hand, ink, 0, -0.038, 0, 0.069, 0.101, 0.076);
    sides.push({ s, thigh, shin, foot, arm, elbow });
  }
  const mesh = new T.SkinnedMesh(
    mergeGeometries(pieces),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }),
  );
  mesh.add(hips);
  root.add(mesh);
  mesh.bind(new T.Skeleton(bones));
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  let phase = 0,
    pace = 0,
    duck = 0,
    air = 0,
    pick = 0,
    run = 0;
  root.reach = () => {
    pick = 0.86;
  };
  root.pose = (dt, t, speed, low, grounded, forward) => {
    const blend = (a, b) => T.MathUtils.damp(a, b, 13, dt);
    pace = blend(pace, Math.min(1, speed / 1.5));
    run = blend(run, Math.max(0, (speed - 4) / 3.4));
    duck = blend(duck, +low);
    air = blend(air, +!grounded);
    pick = Math.max(0, pick - dt);
    const reach = Math.sin((Math.PI * pick) / 0.86),
      bend = Math.max(duck, reach),
      stride = pace * (1 - air) * (1 - reach);
    phase += dt * speed * (2.42 - run * 0.65) * (forward < 0 ? -1 : 1);
    hips.position.x = .022 * stride * Math.cos(phase);
    hips.rotation.y = -.085 * stride * Math.sin(phase);
    head.rotation.y = .055 * Math.sin(t * 1.4) - .05 * stride * Math.sin(phase);
    hips.position.y =
      0.87 - 0.255 * bend + 0.043 * stride * Math.abs(Math.sin(phase));
    chest.rotation.x =
      -0.06 -
      0.29 * run -
      0.52 * bend -
      0.47 * reach +
      0.022 * Math.sin(t * 2.5);
    chest.rotation.y = 0.14 * stride * Math.sin(phase);
    head.rotation.x = -chest.rotation.x * 0.77 - 0.38 * reach;
    for (const { s, thigh, shin, foot, arm, elbow } of sides) {
      const wave = s * Math.sin(phase) * stride,
        lift = Math.max(0, -s * Math.cos(phase)) * stride;
      thigh.rotation.x =
        0.81 * bend +
        wave * (0.58 + 0.23 * run) +
        lift * 0.36 +
        air * (s > 0 ? 1 : 0.25);
      shin.rotation.x = -1.57 * bend - lift * (0.71 + 0.57 * run) - 0.69 * air;
      foot.rotation.x = -shin.rotation.x * 0.56 - 0.2 * wave;
      arm.rotation.z = 0.098 * s;
      arm.rotation.x =
        -wave * 0.76 +
        0.24 * bend +
        0.5 * air +
        0.05 * Math.sin(t * 2) +
        reach * (s > 0 ? 1.42 : 0.31);
      elbow.rotation.x = 0.27 + 0.79 * run + 0.45 * duck;
    }
  };
  return root;
}
