import { describe, it, expect, afterEach } from 'vitest';
import { CHARACTERS, DEFAULT_ADVENTURE, ITEMS } from '../src/content';
import { useGame, bonusKey } from '../src/stores/game';
import { setRandomSource, sequenceSource } from '../src/engine/dice';
import type { ChallengeResult } from '../src/types';

const adv = DEFAULT_ADVENTURE;
const bonusNodes = Object.values(adv.nodes).filter((n) => n.bonus);

function atFeedback(nodeId: string, accuracy: number) {
  const st = useGame.getState();
  st.startAdventure(CHARACTERS[0]);
  st.enterNode(nodeId);
  const g = useGame.getState().game!;
  const node = adv.nodes[nodeId];
  const result: ChallengeResult = { exerciseId: node.exercise!, ability: node.bonus!.ability, score: accuracy * 10, total: 10, accuracy,
    bonus: accuracy >= 0.9 ? 4 : accuracy >= 0.6 ? 2 : 0, items: [], skillTags: [], at: Date.now(), chapter: 1 };
  useGame.setState({ game: { ...g, stage: { nodeId, step: 'feedback', kind: 'check', exerciseId: node.exercise, result, usedItems: [] } } });
}
const game = () => useGame.getState().game!;

afterEach(() => setRandomSource(null));

describe('bonus rolls', () => {
  it('chapter I has 25, only on scenes an exercise decides alone', () => {
    expect(bonusNodes).toHaveLength(25);
    for (const n of bonusNodes) {
      expect(n.exercise, n.id).toBeTruthy();
      expect(n.check, n.id).toBeUndefined();
      expect(n.combat, n.id).toBeUndefined();
      expect(n.bonus!.dc).toBeGreaterThanOrEqual(10);
      expect(n.bonus!.dc).toBeLessThanOrEqual(15);
      expect(n.bonus!.reward.text.length).toBeGreaterThan(0);
      for (const it of n.bonus!.reward.effects.addItems ?? []) expect(ITEMS[it.id], `${n.id}: ${it.id}`).toBeTruthy();
      // a low roll costs nothing: rewards never take anything away
      const e = n.bonus!.reward.effects;
      expect(e.removeItems ?? e.addConditions ?? e.clearFlags, n.id).toBeUndefined();
      expect(typeof e.hp === 'number' ? e.hp : 0).toBeGreaterThanOrEqual(0);
      expect(e.gold ?? 0).toBeGreaterThanOrEqual(0);
    }
  });

  it('is offered after the exercise outcome, which is already applied', () => {
    atFeedback('bh_labels', 1);
    const rationsBefore = game().inventory.rations ?? 0;
    useGame.getState().afterFeedback();
    const s = game().stage!;
    expect(s.kind).toBe('bonus');
    expect(s.step).toBe('preview');
    expect(s.outcomeKey).toBe('success');
    expect(game().flags).toContain('labels_done');                 // the exercise outcome happened
    expect(game().inventory.rations).toBe(rationsBefore + 2);
    expect(s.messages?.join(' ')).toContain('Crate by crate');
  });

  it('a high roll adds the reward once; good answers raise the roll', () => {
    atFeedback('bh_labels', 1);
    useGame.getState().afterFeedback();
    setRandomSource(sequenceSource([11]));
    useGame.getState().rollCheck();
    const r = game().stage!.check!;
    expect(r.natural).toBe(11);
    expect(r.breakdown.performance).toBe(4);
    expect(r.success).toBe(true);
    const potions = game().inventory.minor_healing_potion ?? 0;
    useGame.getState().acceptRoll();
    expect(game().inventory.minor_healing_potion).toBe(potions + 1);
    expect(game().stage!.step).toBe('outcome');
    expect(game().stage!.messages!.at(-1)).toContain('Finders keepers');
    expect(game().appliedEffects).toContain(bonusKey('bh_labels'));
    // the scene then leaves by its normal exit
    useGame.getState().continueOutcome();
    expect(game().nodeId).toBe('bh_market');
  });

  it('a low roll changes nothing but the roll history', () => {
    atFeedback('bh_apprentice', 0.3);
    useGame.getState().afterFeedback();
    expect(game().stage!.outcomeKey).toBe('failure');
    const gold = game().gold; const hp = game().hp; const inv = JSON.stringify(game().inventory); const cond = JSON.stringify(game().conditions);
    setRandomSource(sequenceSource([1]));
    useGame.getState().rollCheck();
    expect(game().stage!.check!.success).toBe(false);
    useGame.getState().acceptRoll();
    expect(game().gold).toBe(gold);
    expect(game().hp).toBe(hp);
    expect(JSON.stringify(game().inventory)).toBe(inv);
    expect(JSON.stringify(game().conditions)).toBe(cond);           // a natural 1 brings no penalty here
    expect(game().stage!.messages!.at(-1)).toMatch(/nothing lost/);
  });

  it('cannot be rerolled, rolled twice, or offered again on a revisit', () => {
    atFeedback('bh_apprentice', 1);
    useGame.getState().afterFeedback();
    setRandomSource(sequenceSource([2]));
    useGame.getState().rollCheck();
    const first = game().stage!.check;
    useGame.getState().rollCheck();                                // ignored: no longer in preview
    useGame.getState().reroll('inspiration');                       // ignored for bonus rolls
    expect(game().stage!.check).toBe(first);
    useGame.getState().acceptRoll();
    // replay the scene: the outcome runs again, but no second bonus roll
    const g = game();
    const node = adv.nodes.bh_apprentice;
    useGame.setState({ game: { ...g, stage: { nodeId: node.id, step: 'feedback', kind: 'check', exerciseId: node.exercise, result: g.stage!.result, usedItems: [] } } });
    useGame.getState().afterFeedback();
    expect(game().stage!.step).toBe('outcome');
    expect(game().stage!.kind).toBe('check');
  });

  it('can be skipped, and is then gone for good', () => {
    atFeedback('bh_chalk', 0.8);
    useGame.getState().afterFeedback();
    const checks = game().checks.length;
    useGame.getState().skipBonus();
    expect(game().stage!.step).toBe('outcome');
    expect(game().checks.length).toBe(checks);
    expect(game().appliedEffects).toContain(bonusKey('bh_chalk'));
  });
});

describe('bonus rolls in records', () => {
  it('are marked, so reports and check totals keep them apart', async () => {
    const { deriveEvents, makeCtx } = await import('../src/engine/achievementEvents');
    atFeedback('bh_kinds', 0.9);
    useGame.getState().afterFeedback();
    const before = game();
    setRandomSource(sequenceSource([20]));
    useGame.getState().rollCheck();
    const after = game();
    const r = after.checks.at(-1)!;
    expect(r.bonus).toBe(true);
    const ev = deriveEvents(before, after, makeCtx(adv, ITEMS)).find((e) => e.type === 'ABILITY_CHECK_RESOLVED');
    expect(ev?.bonus).toBe(true);
    expect(ev?.natural).toBe(20);   // a real natural 20 still counts for dice achievements
  });
});
