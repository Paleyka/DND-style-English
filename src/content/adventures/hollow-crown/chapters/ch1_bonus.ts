import type { BonusRoll } from '../../../../types';

/**
 * Chapter I bonus rolls. Each is attached to a scene whose outcome is decided
 * by an exercise alone. After the outcome, the player may roll a d20 (with the
 * language bonus from their answers) for a small extra reward; a low roll
 * costs nothing. Rewards are small kindnesses and finds — they never add
 * story facts, so no route depends on luck.
 *
 * A1–A2 and C1 versions live in narrative/bonus.ts.
 */
export const BONUS_CH1: Record<string, BonusRoll> = {
  bh_thomas: { ability: 'LIST', dc: 12, label: 'Bonus roll — catch what Thomas mutters as you leave',
    reward: { text: ['As you leave, Thomas mutters to the bell rope where he hid his old army pay. “Take some,” he says, without turning round. “I won’t need it.”'], effects: { gold: 4 } } },
  bh_duel: { ability: 'VOC', dc: 12, label: 'Bonus roll — earn Sorrel’s respect',
    reward: { text: ['Sorrel likes your style and writes three rare words on the back of a beer mat. “Learn these. You’ll need them on the road.”'], effects: { xp: 10 } } },
  bh_terms: { ability: 'READ', dc: 12, label: 'Bonus roll — read the small print to the end',
    reward: { text: ['Folded inside the contract is a receipt for a refund that nobody ever collected. The clerk shrugs and pays it to you.'], effects: { gold: 3 } } },
  bh_debt_words: { ability: 'VOC', dc: 12, label: 'Bonus roll — win the crowd over',
    reward: { text: ['A baker in the crowd liked how clearly you explained it. She presses a parcel of travelling food into your hands.'], effects: { addItems: [{ id: 'rations' }] } } },
  bh_debt_timeline: { ability: 'UND', dc: 12, label: 'Bonus roll — notice what is stuck between the papers',
    reward: { text: ['While you put the papers in order, a coin falls out of the fold of an old letter. It must have slipped in there years ago.'], effects: { gold: 2 } } },
  bh_labels: { ability: 'VOC', dc: 12, label: 'Bonus roll — check the last crate properly',
    reward: { text: ['Under the last crate you find a small bottle that nobody has claimed. Beatrice waves it away: “Finders keepers.”'], effects: { addItems: [{ id: 'minor_healing_potion' }] } } },
  bh_apprentice: { ability: 'VOC', dc: 12, label: 'Bonus roll — impress Beatrice',
    reward: { text: ['Beatrice is so pleased that she pays you for the work — properly, as she would pay a clerk.'], effects: { gold: 4 } } },
  bh_gareth: { ability: 'INF', dc: 13, label: 'Bonus roll — read Gareth’s face as well as his words',
    reward: { text: ['Gareth is grateful that you listened without judging him. He pays for your supper and tells you which stew in the village is safe to eat.'], effects: { gold: 2, xp: 5 } } },
  bh_beneath: { ability: 'INF', dc: 14, label: 'Bonus roll — trust your reading',
    reward: { text: ['Solving the hidden letter leaves you sharp and certain. You feel ready for whatever comes next.'], effects: { inspiration: 1 } } },
  bh_chest: { ability: 'VOC', dc: 12, label: 'Bonus roll — look for a false bottom',
    reward: { text: ['Under a false bottom in the chest there is one more thing the archivist packed for her journey.'], effects: { loot: { source: 'hidden', count: 1 } } } },
  bh_kinds: { ability: 'VOC', dc: 12, label: 'Bonus roll — earn Agnes’s approval',
    reward: { text: ['Agnes gives you a small notebook “for the words you will meet on the road”. Inside the cover she has put a coin “for the ink”.'], effects: { gold: 2, xp: 5 } } },
  bh_records2: { ability: 'READ', dc: 12, label: 'Bonus roll — read one more page before Agnes closes the book',
    reward: { text: ['You read one more page while Agnes is not looking. It is dull — but reading it carefully teaches you how the old clerks wrote.'], effects: { xp: 10 } } },
  bh_tower: { ability: 'UND', dc: 13, label: 'Bonus roll — search behind the diary',
    reward: { text: ['Behind the diary, wrapped in oilcloth, is the bell-ringer’s old emergency kit.'], effects: { loot: { source: 'ordinary', tags: ['healing'], count: 1 } } } },
  bh_assistant: { ability: 'VOC', dc: 12, label: 'Bonus roll — spot one more wrong label',
    reward: { text: ['You find one more bottle with the wrong label. Fenn throws it to you. “That one’s your problem now.”'], effects: { loot: { source: 'ordinary', tags: ['mana'], count: 1 } } } },
  bh_recipe: { ability: 'GRM', dc: 14, label: 'Bonus roll — get the last step exactly right',
    reward: { text: ['There is enough left in the pot for a second, smaller dose. Fenn pours it into a clean bottle for you.'], effects: { addItems: [{ id: 'potion_of_precision' }] } } },
  bh_schools: { ability: 'VOC', dc: 12, label: 'Bonus roll — finish the sorting before Fenn does',
    reward: { text: ['Fenn pays you for an afternoon’s sorting, without much grace. “Don’t tell anyone I pay helpers.”'], effects: { gold: 3 } } },
  bh_alloy: { ability: 'INF', dc: 13, label: 'Bonus roll — ask Fenn the question he hoped for',
    reward: { text: ['Fenn is impressed, and it shows. He talks for another hour about metals and agreement, and you remember most of it.'], effects: { xp: 15 } } },
  bh_eaves: { ability: 'LIST', dc: 13, label: 'Bonus roll — keep listening after the voices fade',
    reward: { text: ['When the voices fade, you hear a boy crying that he has lost his father’s purse in the mud. You find it and give it back, and his father insists on rewarding you.'], effects: { gold: 3 } } },
  bh_chalk: { ability: 'READ', dc: 12, label: 'Bonus roll — look low on the wall',
    reward: { text: ['Low on the wall, almost rubbed away, is one more sign: a word that means “friend”. Under it, someone has left a small hiding place for travellers.'], effects: { loot: { source: 'ordinary', count: 1 } } } },
  bh_notice: { ability: 'WRT', dc: 12, label: 'Bonus roll — make the notice impossible to ignore',
    reward: { text: ['Hester wants you to take something for your trouble: a parcel of food she had packed for Willem.'], effects: { addItems: [{ id: 'rations', qty: 2 }] } } },
  bh_riddles: { ability: 'INF', dc: 13, label: 'Bonus roll — solve the riddle Sorrel keeps for last',
    reward: { text: ['Sorrel pins one more riddle on the board just for you, and pays out when you solve it on the spot.'], effects: { gold: 3 } } },
  bh_stones: { ability: 'VOC', dc: 12, label: 'Bonus roll — play one more round with Moll',
    reward: { text: ['Moll’s mother has been watching from the doorway. She sends you away with a hot pie wrapped in a cloth.'], effects: { addItems: [{ id: 'rations' }] } } },
  bh_levers: { ability: 'UND', dc: 13, label: 'Bonus roll — check the ledge behind the wall',
    reward: { text: ['Before you step through, your lantern lights up something on a ledge: a pouch that someone left there a long time ago.'], effects: { loot: { source: 'hidden', count: 1 } } } },
  bh_report: { ability: 'INF', dc: 13, label: 'Bonus roll — make your notes worth copying',
    reward: { text: ['Your notes are so clear that the clerk asks to copy them, and pays you a copying fee.'], effects: { gold: 3 } } },
  bh_statement: { ability: 'INF', dc: 14, label: 'Bonus roll — watch the witness’s hands',
    reward: { text: ['The witness’s hands shake when Room Seven is mentioned. Seeing it so clearly steadies your own nerves.'], effects: { inspiration: 1 } } },
};
