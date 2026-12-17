import type { AudioLine, ExerciseDef } from '../../types';

/**
 * Recorded voice lines. Each id is <exercise>.<level>.<line>, level a1 = A1–A2, b1 = B1–B2, c1 = C1,
 * and its file is public/assets/voice/<id>.mp3. Add an id here when its file is in place.
 */
export const RECORDED: string[] = [
  'pr_prologue.a1.01', 'pr_prologue.a1.04', // Narrator, chunk 1
  'pr_prologue.c1.01', 'pr_prologue.c1.04', 'pr_prologue.c1.07', // Narrator, C1
  'pr_prologue.a1.02', 'pr_prologue.b1.02', 'pr_prologue.c1.02', // Herald
  'pr_prologue.c1.03', // Lysa
  'pr_prologue.a1.05', 'pr_prologue.c1.05', // Hester
  'pr_prologue.b1.06', 'pr_prologue.c1.06', // Absalom
];

type Level = 'A1-A2' | 'B1-B2' | 'C1';
const CODE: Record<Level, string> = { 'A1-A2': 'a1', 'B1-B2': 'b1', C1: 'c1' };
/** Where to borrow a recording from when a level has none for a line: the nearest level first. */
const NEAREST: Record<Level, Level[]> = { 'A1-A2': ['B1-B2', 'C1'], 'B1-B2': ['A1-A2', 'C1'], C1: ['B1-B2', 'A1-A2'] };
export const voiceFile = (id: string) => `assets/voice/${id}.mp3`;
const lineId = (ex: string, lv: Level, i: number) => `${ex}.${CODE[lv]}.${String(i + 1).padStart(2, '0')}`;

/**
 * Puts each recorded file on its line. A line with no recording at its own level borrows the same
 * line from the nearest level that has one (same speaker, same place in the scene), and then shows
 * the words that are actually spoken, so the text and the voice always match.
 */
export function attachRecordings(list: ExerciseDef[], recorded: string[] = RECORDED): ExerciseDef[] {
  const have = new Set(recorded);
  return list.map((e) => {
    if (!e.audio) return e;
    const byLevel: Partial<Record<Level, AudioLine[]>> = { 'B1-B2': e.audio.lines };
    for (const lv of ['A1-A2', 'C1'] as Level[]) { const a = e.variants?.[lv]?.audio; if (a) byLevel[lv] = a.lines; }
    const fill = (lv: Level): AudioLine[] => byLevel[lv]!.map((l, i) => {
      const { src: _old, ...line } = l;
      if (have.has(lineId(e.id, lv, i))) return { ...line, src: voiceFile(lineId(e.id, lv, i)) };
      for (const from of NEAREST[lv]) {
        const other = byLevel[from]; const id = lineId(e.id, from, i);
        if (other && other.length === byLevel[lv]!.length && other[i]?.speaker === l.speaker && have.has(id)) return { ...line, text: other[i].text, src: voiceFile(id) };
      }
      return line;
    });
    const variants = e.variants && Object.fromEntries(Object.entries(e.variants).map(([lv, v]) =>
      [lv, v?.audio && byLevel[lv as Level] ? { ...v, audio: { ...v.audio, lines: fill(lv as Level) } } : v]));
    return { ...e, audio: { ...e.audio, lines: fill('B1-B2') }, ...(variants ? { variants } : {}) } as ExerciseDef;
  });
}
