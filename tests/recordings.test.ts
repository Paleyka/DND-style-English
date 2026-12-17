import { describe, it, expect } from 'vitest';
import { existsSync } from 'fs';
import { DEFAULT_ADVENTURE } from '../src/content';
import { RECORDED, attachRecordings } from '../src/content/voice/recordings';
import { resolveLevel } from '../src/engine/levels';

describe('recorded voice lines', () => {
  it('every listed recording has its file and lands on its line', () => {
    for (const id of RECORDED) {
      expect(existsSync(`public/assets/voice/${id}.mp3`), id).toBe(true);
      const [ex, lv, n] = id.split('.');
      const level = ({ a1: 'A1-A2', b1: 'B1-B2', c1: 'C1' } as const)[lv as 'a1'];
      const line = resolveLevel(DEFAULT_ADVENTURE.exercises[ex], level).ex.audio!.lines[Number(n) - 1];
      expect(line.src).toBe(`assets/voice/${id}.mp3`); // its own level always uses its own file
    }
  });
  it('a line recorded at one level plays at every level, with the words that are spoken', () => {
    const ex = DEFAULT_ADVENTURE.exercises.pr_prologue;
    const lines = (lv: 'A1-A2' | 'B1-B2' | 'C1') => resolveLevel(ex, lv).ex.audio!.lines;
    // Lysa is recorded only in C1: every level plays that file and shows the C1 words
    for (const lv of ['A1-A2', 'B1-B2', 'C1'] as const) {
      expect(lines(lv)[2].src).toBe('assets/voice/pr_prologue.c1.03.mp3');
      expect(lines(lv)[2].text).toBe(lines('C1')[2].text);
    }
    // with only A1 and B1 recorded, C1 borrows the nearer level (B1) and shows its words
    const [only] = attachRecordings([ex], ['pr_prologue.a1.02', 'pr_prologue.b1.02']);
    const c1 = resolveLevel(only, 'C1').ex.audio!.lines[1];
    expect(c1.src).toBe('assets/voice/pr_prologue.b1.02.mp3');
    expect(c1.text).toBe(resolveLevel(only, 'B1-B2').ex.audio!.lines[1].text);
    expect(resolveLevel(only, 'A1-A2').ex.audio!.lines[1].src).toBe('assets/voice/pr_prologue.a1.02.mp3');
    // nothing recorded: nothing attached
    expect(attachRecordings([ex], []).at(0)!.audio!.lines.every((l) => !l.src)).toBe(true);
  });
});
