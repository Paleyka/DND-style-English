import { BufferGeometry, Float32BufferAttribute, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three';

/**
 * Pure maths for the 3D d20. No WebGL here, so it is unit-tested in Node.
 *
 * The die is a regular icosahedron. Faces are numbered so that opposite faces
 * sum to 21, as on a real d20. Each number sits upright on its face: the
 * face's first vertex is the "top" of the number.
 *
 * The RESULT IS DECIDED BY THE ENGINE. `restingQuaternion(value)` turns the
 * die so that face `value` points at the camera (+Z) with its number upright
 * (+Y); the animation only travels towards that orientation.
 */

export const ATLAS_COLS = 5;
export const ATLAS_ROWS = 4;

export interface D20Face {
  number: number;
  normal: Vector3;   // outward unit normal
  up: Vector3;       // unit vector from the face centre towards its top vertex
  centre: Vector3;
  verts: [Vector3, Vector3, Vector3]; // top, bottom-left, bottom-right, seen from outside
}

export interface D20Model {
  geometry: BufferGeometry;
  faces: D20Face[];  // indexed by triangle order in `geometry`
  byNumber: D20Face[]; // byNumber[n] is the face showing n (index 0 unused)
}

/** Where number n is drawn in the texture atlas: its cell, in 0..1 UV units. */
export function atlasCell(n: number) {
  const i = n - 1;
  const col = i % ATLAS_COLS;
  const row = Math.floor(i / ATLAS_COLS);
  return { u0: col / ATLAS_COLS, v0: 1 - (row + 1) / ATLAS_ROWS, w: 1 / ATLAS_COLS, h: 1 / ATLAS_ROWS };
}

/**
 * The triangle inside an atlas cell, as fractions of the cell: top, bottom-left,
 * bottom-right (counter-clockwise, as three.js front faces are). The number is
 * drawn at its centroid, so it lands at the centre of the 3D face.
 */
export const CELL_TRIANGLE: [number, number][] = [[0.5, 0.95], [0.04, 0.17], [0.96, 0.17]];
export const CELL_CENTROID: [number, number] = [
  (CELL_TRIANGLE[0][0] + CELL_TRIANGLE[1][0] + CELL_TRIANGLE[2][0]) / 3,
  (CELL_TRIANGLE[0][1] + CELL_TRIANGLE[1][1] + CELL_TRIANGLE[2][1]) / 3,
];

export function buildD20(radius = 1): D20Model {
  const base = new IcosahedronGeometry(radius, 0).toNonIndexed();
  const pos = base.getAttribute('position');
  const count = pos.count / 3;
  const raw: { a: Vector3; b: Vector3; c: Vector3; normal: Vector3; centre: Vector3 }[] = [];
  for (let f = 0; f < count; f++) {
    const a = new Vector3().fromBufferAttribute(pos, f * 3);
    const b = new Vector3().fromBufferAttribute(pos, f * 3 + 1);
    const c = new Vector3().fromBufferAttribute(pos, f * 3 + 2);
    const centre = new Vector3().add(a).add(b).add(c).divideScalar(3);
    const normal = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a)).normalize();
    // Make sure the winding faces outwards.
    if (normal.dot(centre) < 0) { normal.negate(); raw.push({ a, b: c, c: b, normal, centre }); }
    else raw.push({ a, b, c, normal, centre });
  }

  // Pair opposite faces and number them n / 21-n.
  const numbers = new Array<number>(count).fill(0);
  let next = 1;
  for (let f = 0; f < count; f++) {
    if (numbers[f]) continue;
    let opp = -1;
    let best = Infinity;
    for (let g = 0; g < count; g++) {
      if (g === f || numbers[g]) continue;
      const d = raw[g].normal.dot(raw[f].normal);
      if (d < best) { best = d; opp = g; }
    }
    numbers[f] = next;
    numbers[opp] = 21 - next;
    next++;
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];
  const faces: D20Face[] = [];
  for (let f = 0; f < count; f++) {
    const { a, b, c, normal, centre } = raw[f];
    const n = numbers[f];
    const cell = atlasCell(n);
    for (const [v, [cu, cv]] of [[a, CELL_TRIANGLE[0]], [b, CELL_TRIANGLE[1]], [c, CELL_TRIANGLE[2]]] as const) {
      positions.push(v.x, v.y, v.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(cell.u0 + cu * cell.w, cell.v0 + cv * cell.h);
    }
    // "Up" for the number is towards the first vertex, flattened onto the face.
    const up = new Vector3().subVectors(a, centre);
    up.sub(normal.clone().multiplyScalar(up.dot(normal))).normalize();
    faces.push({ number: n, normal: normal.clone(), up, centre, verts: [a.clone(), b.clone(), c.clone()] });
  }
  base.dispose();

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  const byNumber: D20Face[] = [];
  for (const face of faces) byNumber[face.number] = face;
  return { geometry, faces, byNumber };
}

export interface FrameOptions { rim: number; floor: number; depth: number }
export const FRAME_GROUPS = { rim: 0, wall: 1, floor: 2 } as const;

/**
 * The metal-framed d20: each face keeps a flat rim along the die's edges,
 * then slopes down into a recessed floor that carries the number. Geometry
 * groups: 0 = rim, 1 = inner walls, 2 = number floors (UV-mapped to the atlas).
 */
export function buildFramedD20(model: D20Model, { rim = 0.8, floor = 0.7, depth = 0.05 }: Partial<FrameOptions> = {}): BufferGeometry {
  const rims: number[] = [], walls: number[] = [], floors: number[] = [], floorUv: number[] = [];
  const push = (arr: number[], ...vs: Vector3[]) => { for (const v of vs) arr.push(v.x, v.y, v.z); };
  for (const f of model.faces) {
    const O = f.verts;
    const R = O.map((v) => f.centre.clone().add(v.clone().sub(f.centre).multiplyScalar(rim)));
    const F = O.map((v) => f.centre.clone().add(v.clone().sub(f.centre).multiplyScalar(floor)).addScaledVector(f.normal, -depth));
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      push(rims, O[i], O[j], R[j], O[i], R[j], R[i]);
      push(walls, R[i], R[j], F[j], R[i], F[j], F[i]);
    }
    push(floors, F[0], F[1], F[2]);
    const cell = atlasCell(f.number);
    for (const [cu, cv] of CELL_TRIANGLE) floorUv.push(cell.u0 + cu * cell.w, cell.v0 + cv * cell.h);
  }
  const positions = [...rims, ...walls, ...floors];
  const uvs = [...new Array((rims.length + walls.length) / 3 * 2).fill(0), ...floorUv];
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  g.computeVertexNormals(); // non-indexed, so every triangle stays flat
  g.addGroup(0, rims.length / 3, FRAME_GROUPS.rim);
  g.addGroup(rims.length / 3, walls.length / 3, FRAME_GROUPS.wall);
  g.addGroup((rims.length + walls.length) / 3, floors.length / 3, FRAME_GROUPS.floor);
  return g;
}

/** The orientation that shows `value` to the camera, number upright. */
export function restingQuaternion(model: D20Model, value: number): Quaternion {
  const face = model.byNumber[value];
  if (!face) throw new Error(`d20 has no face ${value}`);
  const z = face.normal;
  const y = face.up;
  const x = new Vector3().crossVectors(y, z);
  // Rows of the rotation are the face's own basis: it maps (x, y, z) to the world axes.
  const m = new Matrix4().makeBasis(x, y, z).transpose();
  return new Quaternion().setFromRotationMatrix(m);
}

/** A small deterministic hash, so the tumble differs per roll without a second random roll. */
export function hashKey(key: string | number): number {
  const s = String(key);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export interface TumblePlan { start: Quaternion; axis: Vector3; turns: number }

/** Where the throw starts and how it spins. Derived only from the roll key and the engine's value. */
export function tumblePlan(key: string | number, value: number): TumblePlan {
  const h = hashKey(`${key}|${value}`);
  const r = (k: number) => ((h >>> (k * 5)) % 997) / 997;
  const start = new Quaternion().setFromAxisAngle(new Vector3(r(0) - 0.5, r(1) - 0.5, r(2) - 0.5).normalize(), Math.PI * (0.6 + r(3)));
  const axis = new Vector3(1, (r(4) - 0.5) * 1.2, (r(5) - 0.5) * 0.6).normalize();
  return { start, axis, turns: 2 + (h % 2) };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The die's state at time t (0..1) of the throw. At t = 1 the orientation is
 * exactly `end`, so the face the engine chose is the face the player sees.
 */
export function tumbleAt(plan: TumblePlan, end: Quaternion, t: number): { q: Quaternion; lift: number; squash: number } {
  const tt = Math.min(1, Math.max(0, t));
  const e = easeOut(tt);
  const q = plan.start.clone().slerp(end, e);
  const spin = new Quaternion().setFromAxisAngle(plan.axis, (1 - e) * plan.turns * Math.PI * 2);
  q.premultiply(spin);
  // Two bounces that die away; the die lands for good at t ≈ 0.8.
  const bounce = tt < 0.8 ? Math.abs(Math.cos(tt * Math.PI * 2.5)) * Math.pow(1 - tt / 0.8, 1.6) : 0;
  const squash = tt > 0.78 && tt < 0.9 ? Math.sin(((tt - 0.78) / 0.12) * Math.PI) * 0.06 : 0;
  return { q, lift: bounce, squash };
}

/** Which number faces the camera (+Z) for an orientation. */
export function visibleNumber(model: D20Model, q: Quaternion): number {
  let best = -Infinity;
  let n = 0;
  for (const f of model.faces) {
    const z = f.normal.clone().applyQuaternion(q).z;
    if (z > best) { best = z; n = f.number; }
  }
  return n;
}
