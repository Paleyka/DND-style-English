import type { Adventure, SceneNode } from '../../../types';
import { CHAPTERS, LOCATIONS, QUESTS, CLUES, DOCUMENTS, ENDINGS, GLOSSARY, NPCS, FACTIONS, REVELATIONS, MYSTERIES, RUMOURS, SHOPS, ENCOUNTERS, EPILOGUES } from './world';
import { EX_CH1 } from './ex_ch1';
import { EX_LATER } from './ex_later';
import { MINIGAMES } from './minigames';
import { ITEMS } from '../../items';
import { CH1 } from './chapters/ch1';
import { LATER_STUB } from './chapters/later_stub';

const nodes: Record<string, SceneNode> = {};
for (const n of [...CH1, ...LATER_STUB]) {
  if (nodes[n.id]) throw new Error(`Duplicate node id ${n.id}`);
  nodes[n.id] = n;
}

export const HOLLOW_CROWN: Adventure = {
  id: 'hollow-crown',
  title: 'The Curse of the Hollow Crown',
  subtitle: 'An English Language Adventure',
  defaultLevel: 'B1-B2',
  start: 'bh_arrival',
  chapters: CHAPTERS,
  nodes,
  exercises: Object.fromEntries([...EX_CH1, ...EX_LATER, ...MINIGAMES].map((e) => [e.id, e])),
  documents: DOCUMENTS,
  npcs: NPCS,
  locations: LOCATIONS,
  quests: QUESTS,
  clues: { ...CLUES, ...RUMOURS },
  endings: {
    ...ENDINGS,
    preview_end: { id: 'preview_end', title: 'End of Chapter I (preview)', scene: 'dawn', tone: 'ambiguous',
      text: ['You leave Blackhollow with what you found there — and without what you missed.', 'This preview ends here. Chapters II–V are being rewritten; your choices in Blackhollow are already recorded and will matter on the road.'] },
  },
  glossary: GLOSSARY,
  items: ITEMS,
  factions: FACTIONS,
  revelations: REVELATIONS,
  encounters: ENCOUNTERS,
  shops: SHOPS,
  epilogues: EPILOGUES,
  rumours: RUMOURS,
  mysteries: MYSTERIES,
  startTime: 18,
  deadline: { hour: 102, label: 'The Final Concordance: dawn of Day 5' },
  timedEvents: [
    { id: 'lisle_search', at: 34, when: { allOf: [{ flag: 'soldier_suspicious' }, { flag: 'thomas_found' }, { notFlag: 'elara_warned' }, { notFlag: 'thomas_taken' }] },
      effects: { setFlags: ['thomas_custody', 'thomas_taken'], trust: [{ npc: 'elara', delta: -1 }] }, message: 'Corporal Lisle searched the Old Lantern this morning. Thomas Reed has been taken to the capital “for his protection”.' },
    { id: 'stall_seized', at: 40, when: { notFlag: 'debt_done' }, effects: { setFlags: ['stall_seized'] }, message: 'Afternoon: Osric Mott has seized Beatrice’s stall. The debt is still unresolved.' },
    { id: 'rowan_leaves', at: 42, when: { allOf: [{ notFlag: 'margin_respected' }, { notFlag: 'rowan_stays' }, { flag: 'margin_read' }] }, effects: { setFlags: ['rowan_gone'] }, message: 'Rowan Ashford has closed his bindery and left Blackhollow. Nobody saw which road he took.' },
  ],
};
