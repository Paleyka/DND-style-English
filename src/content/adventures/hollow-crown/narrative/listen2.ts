import type { NarrativeOverlay } from '../../../../engine/narrative';
import { at } from './util';

/** Chapter I: the four TOEFL-style listening scenes (announcement, tale, lecture, conversation). [A1–A2, C1]. */
export const N_LISTEN2: NarrativeOverlay = at('adventure/nodes', {
  'bh_square/choices/notice/label': ['Go to the crowd: Magistrate Hale is reading new rules', 'Join the crowd: Magistrate Hale is reading out new rules'],
  'bh_square/choices/notice/intent': ['Listening check — Hale speaks to the whole village', 'Listening check — an address to the whole village'],
  'bh_ov_notice/title': ['The Magistrate’s Notice', 'The Magistrate’s Notice'],
  'bh_ov_notice/text/0': ['You walk into the crowd, near the steps of the well-house.', 'You ease your way into the crowd by the well-house steps.'],
  'bh_ov_notice/check/label': ['Listening check — the rules, and what Hale really means', 'Listening check — the rules, and what lies behind them'],
  'bh_ov_notice/success/text/0': ['Nobody goes out after the lamplighter finishes his round. Everybody checks their name in the chapel book before noon. The soldiers cannot look in a house without Hale’s permission. And people who help Hale get a pass.', 'A curfew from the end of the lamplighter’s round; every name confirmed in the chapel register by noon; no searches without Hale’s say-so — and a pass for anyone who makes himself useful to his office.'],
  'bh_ov_notice/success/effects/journal': ['Hale’s rules: stay at home after the lamplighter’s round; check your name with Sister Agnes before noon tomorrow; the soldiers cannot look in a house without his permission; people who help him get a pass for the north road.', 'Hale’s notice: curfew from the end of the lamplighter’s round; names confirmed with Sister Agnes by noon tomorrow; no searches without his permission; a north-road pass for anyone who assists his office.'],
  'bh_ov_notice/failure/text/0': ['You hear “curfew”, “register” and “pass”. Then everybody in the crowd starts talking at the same time.', 'You catch “curfew”, “register” and “pass” before the whole crowd erupts at once.'],
  'bh_hale_challenge/check/situational/3/label': ['You heard Hale speak to the village', 'You heard Hale address the village'],

  'bh_inn/choices/ballad/label': ['Listen to Sorrel’s story next to the fire', 'Listen to Sorrel’s tale by the fire'],
  'bh_inn/choices/ballad/intent': ['Listening check — a story with a lesson', 'Listening check — a tale with a moral'],
  'bh_ov_ballad/title': ['The Bell That Kept Two Names', 'The Bell That Kept Two Names'],
  'bh_ov_ballad/text/0': ['You find a seat near the fire. Sorrel lifts a hand: “Quiet, please!”', 'You claim a stool by the fire just as Sorrel lifts a hand for quiet.'],
  'bh_ov_ballad/check/label': ['Listening check — follow the story to the end', 'Listening check — follow the tale to its point'],
  'bh_ov_ballad/success/text/0': ['One bell, two names, and a long argument. It stops only when the woman chooses a name herself. People clap, and Sorrel looks at you — as if the story was for you.', 'One bell, two names, and a quarrel that ends only when the woman decides for herself. Amid the applause, Sorrel catches your eye, as though the tale had been told for your benefit.'],
  'bh_ov_ballad/success/effects/journal': ['Sorrel’s story: a bell had two names for one girl. It broke, and the town argued for forty years — until she chose a name herself. The bell rang once, and the arguing stopped.', 'Sorrel’s tale: a bell charged with two names for one girl cracked, and the town quarrelled for forty years — until she chose a name of her own. The bell rang once, and the quarrel was over.'],
  'bh_ov_ballad/failure/text/0': ['You understand the storm, the two families and the broken bell. But you miss the end: the people at the dice table laugh too loudly.', 'You follow the storm, the rival families and the cracked bell, but the ending drowns in a gale of laughter from the dice table.'],

  'bh_alch/choices/lecture/label': ['Stay and listen: Fenn explains how bells are made', 'Stay for Fenn’s talk on how bells are made'],
  'bh_alch/choices/lecture/intent': ['Listening check — a short talk', 'Listening check — a short lecture'],
  'bh_ov_lecture/title': ['How a Bell Learns to Sing', 'How a Bell Learns to Sing'],
  'bh_ov_lecture/text/0': ['Two young workers from the smithy and a farmer come in. Fenn sighs and puts down his tools.', 'A pair of smithy apprentices and a curious farmer have drifted in. Fenn sets down his tongs with a sigh.'],
  'bh_ov_lecture/check/label': ['Listening check — a talk, step by step', 'Listening check — a lecture, stage by stage'],
  'bh_ov_lecture/success/text/0': ['A clay mould; four parts copper to one of tin; a week to get cold; the sound is made right from the inside. The hum note is the last sound. And the Concord bells have a grey metal in them — nobody will say what it is.', 'A clay mould; four parts copper to one of tin; a week to cool; tuning from the inside. The hum note outlasts the rest. And the Concord bells contain a grey metal no one will name.'],
  'bh_ov_lecture/success/effects/journal': ['Fenn’s talk: a bell is made in clay, with four parts copper to one of tin. It gets cold for a week, and the sound is made right from the inside. The hum note is the longest. The Concord bells have a grey metal that the guild will not name.', 'Fenn’s lecture: bells are cast in clay at four parts copper to one of tin, cooled for a week and tuned from within; the hum note lasts longest. The Concord bells contain a grey metal the guild refuses to name.'],
  'bh_ov_lecture/failure/text/0': ['You understand the clay mould and the copper. The fire is very loud, and you do not hear the rest.', 'You catch the clay mould and the copper; the rest is lost beneath the roar of the furnace.'],
  'bh_brew/check/situational/0/label': ['You listened to Fenn’s talk', 'You followed Fenn’s lecture'],

  'bh_alley/choices/lanterns/label': ['Listen to Pell and Rowan next to the stable door', 'Listen to Pell and Rowan by the stable door'],
  'bh_alley/choices/lanterns/intent': ['Listening check — they are talking about a way out of the village', 'Listening check — they are discussing a way out'],
  'bh_ov_lantern/text/0': ['You stand in the dark behind the animal skins. You can hear them.', 'You keep to the shadow of the hides, within earshot.'],
  'bh_ov_lantern/check/label': ['Listening check — quiet directions', 'Listening check — directions, given in an undertone'],
  'bh_ov_lantern/success/text/0': ['A lantern drawn in chalk on a back gate means the house is safe. After the lamplighter’s round, go from gate to gate to the woods — and carry nothing with your name on it.', 'A lantern chalked on a back gate marks a safe house. After the lamplighter’s round, work from gate to gate to the edge of the woods — and carry nothing that bears your name.'],
  'bh_ov_lantern/success/effects/journal': ['The lantern path: after the lamplighter’s round, follow the chalk lanterns on back gates to the woods. Somebody finds you there. Carry nothing with your name on it.', 'The lantern path: after the lamplighter’s round, follow the lanterns chalked on back gates to the edge of the woods, where someone will find you. Carry nothing bearing your name.'],
  'bh_ov_lantern/failure/text/0': ['You hear “gate” and “woods”. Then the stable door closes loudly, and they go.', 'You catch “gate” and “woods”. Then the stable door bangs, and they are gone.'],
});
