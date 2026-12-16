import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { buildD20, restingQuaternion, tumblePlan, tumbleAt, visibleNumber, atlasCell } from '../src/components/dice/d20geometry';

const model = buildD20(1);

describe('3D d20 geometry', () => {
  it('has 20 faces numbered 1..20 exactly once', () => {
    expect(model.faces).toHaveLength(20);
    expect(model.faces.map((f) => f.number).sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  it('puts opposite faces on numbers that sum to 21', () => {
    for (const f of model.faces) {
      const opp = model.byNumber[21 - f.number];
      expect(f.normal.dot(opp.normal)).toBeCloseTo(-1, 5);
    }
  });

  it('winds every face outwards', () => {
    const pos = model.geometry.getAttribute('position');
    for (let f = 0; f < 20; f++) {
      const a = new Vector3().fromBufferAttribute(pos, f * 3);
      const b = new Vector3().fromBufferAttribute(pos, f * 3 + 1);
      const c = new Vector3().fromBufferAttribute(pos, f * 3 + 2);
      const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a));
      expect(n.dot(a.clone().add(b).add(c))).toBeGreaterThan(0);
    }
  });

  it('gives each number its own atlas cell', () => {
    const cells = new Set(Array.from({ length: 20 }, (_, i) => JSON.stringify(atlasCell(i + 1))));
    expect(cells.size).toBe(20);
  });

  it('rests with the engine value facing the camera, number upright', () => {
    for (let v = 1; v <= 20; v++) {
      const q = restingQuaternion(model, v);
      const face = model.byNumber[v];
      const n = face.normal.clone().applyQuaternion(q);
      const up = face.up.clone().applyQuaternion(q);
      expect(n.z).toBeCloseTo(1, 5);
      expect(up.y).toBeCloseTo(1, 5);
      expect(visibleNumber(model, q)).toBe(v);
    }
  });

  it('ends every throw exactly on the value, whatever the roll key', () => {
    for (let v = 1; v <= 20; v++) {
      for (const key of ['a', 'roll-7-0', 12345]) {
        const end = restingQuaternion(model, v);
        const s = tumbleAt(tumblePlan(key, v), end, 1);
        expect(s.q.angleTo(end)).toBeLessThan(1e-6);
        expect(s.lift).toBe(0);
        expect(visibleNumber(model, s.q)).toBe(v);
      }
    }
  });

  it('is deterministic: the same key gives the same throw', () => {
    const a = tumbleAt(tumblePlan('k', 7), restingQuaternion(model, 7), 0.3);
    const b = tumbleAt(tumblePlan('k', 7), restingQuaternion(model, 7), 0.3);
    expect(a.q.equals(b.q)).toBe(true);
  });

  it('actually tumbles before landing', () => {
    const end = restingQuaternion(model, 20);
    const s = tumbleAt(tumblePlan('k', 20), end, 0.2);
    expect(s.q.angleTo(end)).toBeGreaterThan(0.3);
  });
});

describe('metal-framed d20', () => {
  it('builds rim, wall and recessed number floor for every face', async () => {
    const { buildFramedD20 } = await import('../src/components/dice/d20geometry');
    const g = buildFramedD20(model, { rim: 0.8, floor: 0.7, depth: 0.05 });
    expect(g.groups.map((x) => x.count)).toEqual([20 * 18, 20 * 18, 20 * 3]);
    const pos = g.getAttribute('position'); const nrm = g.getAttribute('normal'); const uv = g.getAttribute('uv');
    const floorStart = g.groups[2].start;
    for (let f = 0; f < 20; f++) {
      const face = model.faces[f];
      for (let k = 0; k < 3; k++) {
        const i = floorStart + f * 3 + k;
        const n = new Vector3().fromBufferAttribute(nrm, i);
        expect(n.dot(face.normal)).toBeCloseTo(1, 5);                 // floor faces outwards
        const p = new Vector3().fromBufferAttribute(pos, i);
        expect(p.clone().sub(face.centre).dot(face.normal)).toBeCloseTo(-0.05, 5); // and is recessed
        const cell = atlasCell(face.number);
        expect(uv.getX(i)).toBeGreaterThanOrEqual(cell.u0); expect(uv.getX(i)).toBeLessThanOrEqual(cell.u0 + cell.w);
        expect(uv.getY(i)).toBeGreaterThanOrEqual(cell.v0); expect(uv.getY(i)).toBeLessThanOrEqual(cell.v0 + cell.h);
      }
    }
    // every rim triangle faces outwards too
    for (let t = 0; t < g.groups[0].count / 3; t++) {
      const n = new Vector3().fromBufferAttribute(nrm, t * 3);
      const p = new Vector3().fromBufferAttribute(pos, t * 3);
      expect(n.dot(p)).toBeGreaterThan(0);
    }
  });
});
