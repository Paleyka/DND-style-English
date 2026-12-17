import { describe, it, expect } from 'vitest';
import { DEFAULT_ADVENTURE } from '../src/content';
import { resolveLevel } from '../src/engine/levels';

const adv = DEFAULT_ADVENTURE;
const OVERHEAR = ['bh_ov_wick', 'bh_ov_inn', 'bh_ov_market', 'bh_ov_agnes', 'bh_ov_well', 'bh_ov_road', 'bh_ov_notice', 'bh_ov_ballad', 'bh_ov_lecture', 'bh_ov_lantern'];
const TOEFL = ['bh_ov_notice', 'bh_ov_ballad', 'bh_ov_lecture', 'bh_ov_lantern'];

describe('chapter I listening scenes', () => {
  it('the game opens on the audio prologue, which always leads to the arrival', () => {
    expect(adv.start).toBe('bh_prologue');
    const n = adv.nodes.bh_prologue;
    expect(n.check).toBeUndefined();
    expect(n.success?.next).toBe('bh_arrival');
    expect(n.failure?.next).toBe('bh_arrival');
  });

  it('every overhear scene is a one-time Listening check, reachable from a choice, returning to the scene', () => {
    for (const id of OVERHEAR) {
      const n = adv.nodes[id];
      expect(n.check?.ability, id).toBe('LIST');
      const from = Object.values(adv.nodes).filter((m) => m.choices?.some((c) => c.next === id));
      expect(from.length, id).toBe(1);
      const choice = from[0].choices!.find((c) => c.next === id)!;
      expect(JSON.stringify(choice.when)).toContain(n.onEnter!.setFlags![0]);
      const back = id === 'bh_ov_wick' ? 'bh_square' : from[0].id; // the arrival walk-through goes on to the square
      expect(n.success?.next).toBe(back);
      expect(n.failure?.next).toBe(back);
    }
  });

  it('each recording has audio and four-option questions at every level (four TOEFL-style ones for the newer tasks)', () => {
    for (const id of ['bh_prologue', ...OVERHEAR]) {
      const ex = adv.exercises[adv.nodes[id].exercise!];
      for (const lv of ['A1-A2', 'B1-B2', 'C1'] as const) {
        const r = resolveLevel(ex, lv).ex;
        expect(r.audio?.lines.length, `${id} ${lv}`).toBeGreaterThanOrEqual(4);
        expect(r.body.type).toBe('listening');
        if (r.body.type !== 'listening') continue;
        expect(r.body.questions).toHaveLength(TOEFL.includes(id) ? 4 : 2);
        for (const q of r.body.questions) expect(new Set(q.options).size).toBe(4);
      }
    }
  });
});
