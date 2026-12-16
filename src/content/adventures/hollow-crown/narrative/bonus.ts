import type { NarrativeOverlay } from '../../../../engine/narrative';
import { at } from './util';

/** Chapter I bonus rolls (chapters/ch1_bonus.ts). [A1–A2, C1]. */
export const N_BONUS: NarrativeOverlay = at('adventure/nodes', {
  'bh_thomas/bonus/label': ['Bonus roll — hear what Thomas says when you leave', 'Bonus roll — catch what Thomas murmurs as you go'],
  'bh_thomas/bonus/reward/text/0': ['When you leave, Thomas speaks quietly to the bell rope. He says where he hid his old army money. “Take some,” he says. He does not turn round. “I will not need it.”', 'On your way out, Thomas murmurs to the bell rope where his old army pay is hidden. “Take some,” he says without turning. “I shan’t be needing it.”'],

  'bh_duel/bonus/label': ['Bonus roll — make Sorrel respect you', 'Bonus roll — earn Sorrel’s grudging respect'],
  'bh_duel/bonus/reward/text/0': ['Sorrel likes the way you play. Sorrel writes three rare words on a beer mat. “Learn these. You will need them on the road.”', 'Sorrel admires your style and jots three uncommon words on the back of a beer mat. “Learn these. The road will demand them.”'],

  'bh_terms/bonus/label': ['Bonus roll — read the small words to the end', 'Bonus roll — read the small print to the very end'],
  'bh_terms/bonus/reward/text/0': ['There is a paper inside the contract. It says somebody should get money back, but nobody took it. The clerk shrugs and gives the money to you.', 'Tucked inside the contract is a receipt for a refund nobody ever claimed. The clerk shrugs and hands it over to you.'],

  'bh_debt_words/bonus/label': ['Bonus roll — make the people like you', 'Bonus roll — win the crowd over'],
  'bh_debt_words/bonus/reward/text/0': ['A baker in the crowd liked your clear words. She gives you a parcel of food for the road.', 'A baker in the crowd appreciated the clarity of your explanation and presses a parcel of travelling food into your hands.'],

  'bh_debt_timeline/bonus/label': ['Bonus roll — see what is between the papers', 'Bonus roll — notice what has slipped between the papers'],
  'bh_debt_timeline/bonus/reward/text/0': ['You put the papers in order. A coin falls out of an old letter. It fell in there many years ago.', 'As you put the papers in order, a coin drops from the fold of an old letter, where it must have lodged years ago.'],

  'bh_labels/bonus/label': ['Bonus roll — look at the last box carefully', 'Bonus roll — inspect the final crate properly'],
  'bh_labels/bonus/reward/text/0': ['Under the last box there is a small bottle. Nobody owns it. Beatrice says: “You found it. It is yours.”', 'Beneath the final crate lies a small, unclaimed bottle. Beatrice waves it away: “Finders keepers.”'],

  'bh_apprentice/bonus/label': ['Bonus roll — make Beatrice very happy', 'Bonus roll — genuinely impress Beatrice'],
  'bh_apprentice/bonus/reward/text/0': ['Beatrice is very happy with your work. She pays you, like she pays a real clerk.', 'Beatrice is delighted enough to pay you for the work — properly, as she would a clerk.'],

  'bh_gareth/bonus/label': ['Bonus roll — look at Gareth’s face, not only his words', 'Bonus roll — read Gareth’s expression as well as his words'],
  'bh_gareth/bonus/reward/text/0': ['Gareth is thankful because you listened and did not judge him. He pays for your supper. He tells you which stew in the village is safe to eat.', 'Grateful that you heard him out without judgement, Gareth buys your supper and tells you which of the village’s stews is safe to eat.'],

  'bh_beneath/bonus/label': ['Bonus roll — believe in your reading', 'Bonus roll — trust your own reading'],
  'bh_beneath/bonus/reward/text/0': ['You found the hidden letter. Now you feel clever and sure. You are ready for the next thing.', 'Unravelling the hidden letter leaves you sharp and certain, ready for whatever comes next.'],

  'bh_chest/bonus/label': ['Bonus roll — look for a second bottom in the box', 'Bonus roll — search for a false bottom'],
  'bh_chest/bonus/reward/text/0': ['The chest has a false bottom. Under it is one more thing the archivist packed for her journey.', 'Beneath a false bottom in the chest lies one further item the archivist had packed for her journey.'],

  'bh_kinds/bonus/label': ['Bonus roll — make Agnes pleased with you', 'Bonus roll — earn Agnes’s approval'],
  'bh_kinds/bonus/reward/text/0': ['Agnes gives you a small notebook “for the new words on the road”. Inside, she has put a coin “for the ink”.', 'Agnes presents you with a pocket notebook “for the words you will meet on the road”, a coin tucked inside the cover “for the ink”.'],

  'bh_records2/bonus/label': ['Bonus roll — read one more page before Agnes closes the book', 'Bonus roll — read one more page before Agnes shuts the book'],
  'bh_records2/bonus/reward/text/0': ['You read one more page when Agnes is not looking. It is boring. But you read it carefully, and you learn how the old clerks wrote.', 'You read one more page while Agnes’s back is turned. It is dull — yet reading it closely teaches you how the old clerks wrote.'],

  'bh_tower/bonus/label': ['Bonus roll — look behind the diary', 'Bonus roll — search behind the diary'],
  'bh_tower/bonus/reward/text/0': ['Behind the diary there is a cloth package. It is the bell-ringer’s old box for emergencies.', 'Behind the diary, wrapped in oilcloth, lies the bell-ringer’s old emergency kit.'],

  'bh_assistant/bonus/label': ['Bonus roll — find one more wrong label', 'Bonus roll — spot one last mislabelled bottle'],
  'bh_assistant/bonus/reward/text/0': ['You find one more bottle with the wrong label. Fenn throws it to you. “That one is your problem now.”', 'You catch one more mislabelled bottle. Fenn tosses it to you. “That one’s your problem now.”'],

  'bh_recipe/bonus/label': ['Bonus roll — do the last step perfectly', 'Bonus roll — execute the final step with precision'],
  'bh_recipe/bonus/reward/text/0': ['There is a little more in the pot — enough for a second, smaller drink. Fenn puts it in a clean bottle for you.', 'The pot holds enough for a second, smaller dose, which Fenn decants into a clean bottle for you.'],

  'bh_schools/bonus/label': ['Bonus roll — finish the sorting before Fenn', 'Bonus roll — finish sorting before Fenn does'],
  'bh_schools/bonus/reward/text/0': ['Fenn pays you for an afternoon of sorting. He is not very happy about it. “Do not tell anyone I pay helpers.”', 'Fenn pays you, with little grace, for an afternoon’s sorting. “Don’t tell anyone I pay helpers.”'],

  'bh_alloy/bonus/label': ['Bonus roll — ask Fenn the question he wants', 'Bonus roll — ask Fenn the question he was hoping for'],
  'bh_alloy/bonus/reward/text/0': ['Fenn is impressed, and you can see it. He talks for one more hour about metals and agreement. You remember most of it.', 'Fenn is visibly impressed and holds forth for another hour on metals and agreement; you retain most of it.'],

  'bh_eaves/bonus/label': ['Bonus roll — listen after the voices stop', 'Bonus roll — keep listening once the voices fade'],
  'bh_eaves/bonus/reward/text/0': ['The voices stop. Then you hear a boy crying. He lost his father’s money bag in the mud. You find it and give it back. His father gives you a reward.', 'Once the voices fade, you hear a boy sobbing that he has lost his father’s purse in the mud. You find it and return it, and his father insists on rewarding you.'],

  'bh_chalk/bonus/label': ['Bonus roll — look at the bottom of the wall', 'Bonus roll — examine the foot of the wall'],
  'bh_chalk/bonus/reward/text/0': ['Low on the wall there is one more sign. It is almost gone. It is a word that means “friend”. Under it, there is a small secret place for travellers.', 'Low on the wall, almost worn away, is one further sign — a word meaning “friend” — and beneath it, a small cache left for travellers.'],

  'bh_notice/bonus/label': ['Bonus roll — make the notice very easy to see', 'Bonus roll — make the notice impossible to overlook'],
  'bh_notice/bonus/reward/text/0': ['Hester wants to thank you. She gives you a parcel of food. She made it for Willem.', 'Hester insists you take something for your trouble: a parcel of food she had packed for Willem.'],

  'bh_riddles/bonus/label': ['Bonus roll — answer Sorrel’s last riddle', 'Bonus roll — crack the riddle Sorrel saves for last'],
  'bh_riddles/bonus/reward/text/0': ['Sorrel puts one more riddle on the board, only for you. You answer it at once, and Sorrel pays you.', 'Sorrel pins up one more riddle just for you, and pays out when you solve it on the spot.'],

  'bh_stones/bonus/label': ['Bonus roll — play one more game with Moll', 'Bonus roll — play one more round with Moll'],
  'bh_stones/bonus/reward/text/0': ['Moll’s mother watched from the door. She gives you a hot pie in a cloth.', 'Moll’s mother, who has been watching from the doorway, sends you off with a hot pie wrapped in cloth.'],

  'bh_levers/bonus/label': ['Bonus roll — look at the shelf behind the wall', 'Bonus roll — check the ledge behind the wall'],
  'bh_levers/bonus/reward/text/0': ['Before you go in, your lamp shows something on a shelf in the stone: a small bag. Someone left it there a long time ago.', 'Before you step through, your lantern picks out a pouch on a ledge, left there long ago.'],

  'bh_report/bonus/label': ['Bonus roll — write notes that are good to copy', 'Bonus roll — make your notes worth copying'],
  'bh_report/bonus/reward/text/0': ['Your notes are very clear. The clerk wants to copy them, and he pays you for it.', 'Your notes are so lucid that the clerk asks to copy them, and pays you a copying fee.'],

  'bh_statement/bonus/label': ['Bonus roll — watch the witness’s hands', 'Bonus roll — observe the witness’s hands'],
  'bh_statement/bonus/reward/text/0': ['The witness’s hands shake when someone says “Room Seven”. You see this clearly, and you feel calm and strong.', 'The witness’s hands tremble at the mention of Room Seven. Seeing it so plainly steadies your own nerves.'],
});
