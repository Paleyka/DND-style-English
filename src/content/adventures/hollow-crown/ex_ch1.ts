import type { ExerciseDef, RubricCriterion } from '../../../types';

/**
 * Chapter I exercises — B1–B2 by default.
 * Design rules used throughout (see docs/V2_1_REPORT.md):
 *  · correct answers paraphrase the text instead of repeating its words;
 *  · distractors are about as long and as detailed as the key, and each is tempting for a reason
 *    (true but irrelevant, true of another person, half-right, reverses cause and effect…);
 *  · no item can be answered from general knowledge without reading or listening.
 */

export const SPEAKING_RUBRIC: RubricCriterion[] = [
  { name: 'Task completion', descriptors: ['Most required parts are missing.', 'Some required parts are present.', 'Every required part is clearly present.'] },
  { name: 'Reasons and support', descriptors: ['No clear reasons.', 'Reasons given but not explained.', 'Reasons explained with a consequence or example.'] },
  { name: 'Language range and accuracy', descriptors: ['Frequent errors make meaning unclear.', 'Some errors, meaning mostly clear.', 'Mostly accurate, with some varied structures.'] },
  { name: 'Register and persuasion', descriptors: ['Rude or inappropriate for the listener.', 'Polite but not very convincing.', 'Respectful, confident and convincing.'] },
];
export const WRITING_RUBRIC: RubricCriterion[] = [
  { name: 'Content', descriptors: ['Key points are missing or wrong.', 'Some key points are covered.', 'All key points are covered accurately.'] },
  { name: 'Organisation', descriptors: ['Ideas are not connected.', 'Some linking words; order mostly clear.', 'Clear order with linking words (first, however, therefore…).'] },
  { name: 'Grammar', descriptors: ['Frequent errors make meaning unclear.', 'Some errors, meaning clear.', 'Mostly accurate, including more complex sentences.'] },
  { name: 'Vocabulary and tone', descriptors: ['Very limited or wrong tone.', 'Adequate words; tone mostly right.', 'Precise words and a suitable tone.'] },
];

const TFNG = ['True', 'False', 'Not given'];
const X = (e: ExerciseDef) => e;

export const EX_CH1: ExerciseDef[] = [
  // ── 1. Mysterious letter — MCQ on purpose and inference (≈150 words) ──
  X({ id: 'ex_note', title: 'The Warning Note', setting: 'parchment', ability: 'READ', skillTags: ['writer’s purpose', 'inference', 'reference'],
    narrativeFrame: 'Old Absalom presses the note into your hand and refuses to say who gave it to him. The paper is old, but the handwriting is steady and educated.',
    instructions: 'Read the note. Choose the answer that is best supported by the text. More than one option may sound possible — look for the one the text actually supports.',
    documents: ['doc_note'], vocabulary: ['watermark'],
    body: { type: 'mcq', questions: [
      { prompt: 'What is the writer’s main purpose?', options: [
        'To explain why the record was changed during the war and ask the reader to accept it',
        'To warn a future reader against a step that would make the changes impossible to undo',
        'To persuade the reader to find the people who were removed and restore them at once',
        'To confess a crime and ask the reader to deliver the confession to the magistrate'],
        answer: 1, explanation: 'The writer warns about a future “Final Concordance” that would mean “nothing taken out can ever come back”, and asks the reader to stop it. Restoring people (C) and confessing (D) are not asked for.' },
      { prompt: 'Why does the writer say “I do not trust the man I will be by then”?', options: [
        'He expects that he will forget the details of what happened that winter',
        'He fears that he will one day support the very thing he is warning against',
        'He believes that the courier will betray him before the note is delivered',
        'He suspects that the reader will be someone who works for his enemies'],
        answer: 1, explanation: 'He worries that, in twenty years, he may no longer believe the changes were temporary — and may want to make them permanent.' },
      { prompt: 'How does the writer expect the Final Concordance to be described when it is proposed?', options: [
        'As a dangerous experiment that only a few scholars really understand',
        'As a way of finally ending a long and painful disagreement',
        'As a punishment for the people who started the war',
        'As a temporary measure that can be changed later'],
        answer: 1, explanation: '“It will sound like peace. It will be presented as the end of the argument.”' },
      { prompt: 'Why might the writer have chosen a reader “the bells do not know”?', options: [
        'Such a reader cannot be identified, so the writer’s name will stay secret',
        'Such a reader has no record to lose and may be freer to refuse',
        'Such a reader will not be able to understand the old court handwriting',
        'Such a reader is likely to be a soldier who can protect the courier'],
        answer: 1, explanation: 'Someone outside the record is not bound or threatened by it — the note asks them to say no. (A is tempting, but the writer’s secrecy is explained by “I cannot sign this”, not by the reader.)' },
    ] } }),

  // ── 2. Tavern guest register — matching information (≈160 words) ──
  X({ id: 'ex_register', title: 'The Guest Register', setting: 'book', ability: 'READ', skillTags: ['matching information', 'paraphrase', 'scanning'],
    narrativeFrame: 'Elara has gone to the cellar. The register lies open on the bar, and nobody is watching it.',
    instructions: 'Match each description to the correct room. The descriptions use different words from the register, so read for meaning.',
    documents: ['doc_register'], vocabulary: ['register', 'ledger'],
    body: { type: 'matching', pairs: [
      { left: 'A guest who has not yet paid, and whose landlady has doubts', right: 'Room 4' },
      { left: 'A guest who asked for information and did not receive it', right: 'Room 5' },
      { left: 'A room that cannot be let because of damage', right: 'Room 6' },
      { left: 'A room someone is clearly using although no guest is recorded', right: 'Room 7' },
      { left: 'A guest who has paid ahead for a stay with no fixed end', right: 'Room 9' },
      { left: 'A guest who was not satisfied with part of the building', right: 'Room 2' },
    ] } }),

  // ── 3. Listening at the stairs ──
  X({ id: 'ex_r7_listen', title: 'Voices Behind Room Seven', setting: 'book', ability: 'LIST', skillTags: ['listening for implication', 'speaker attitude', 'reference'],
    narrativeFrame: 'You sit on the dark stairs with a cup of something you did not order. Through the door of Room Seven, two people are trying to whisper.',
    instructions: 'Listen to the conversation. You may replay it. Answer the questions — they ask about what the speakers mean, not only what they say.',
    audio: { title: 'Through the door of Room Seven', lines: [
      { speaker: 'Elara', text: 'You ate nothing again. If you are going to hide in my inn, at least do it with a full stomach.', voiceHint: 'low' },
      { speaker: 'Man', text: 'I tried the chapel bell last night, Elara. I said my name to it, the way we used to swear in court. It didn’t answer.', voiceHint: 'low' },
      { speaker: 'Elara', text: 'Of course it didn’t. Nothing has rung for three days.', voiceHint: 'low' },
      { speaker: 'Man', text: 'No — it hummed for Agnes. It hummed for the baker. It stopped for me. As if I’d said something it had already decided was false.', voiceHint: 'low' },
      { speaker: 'Elara', text: 'Lysa was at the chapel steps again this morning.', voiceHint: 'low' },
      { speaker: 'Man', text: 'Did she… did she say anything about me?', voiceHint: 'low' },
      { speaker: 'Elara', text: 'She said your name. She just couldn’t say anything after it.', voiceHint: 'low' },
      { speaker: 'Man', text: 'Then the soldier can’t find me yet. If my wife can’t picture me, neither can his list.', voiceHint: 'low' },
    ] },
    body: { type: 'mcq', questions: [
      { prompt: 'What does the man believe happened when he spoke to the bell?', options: [
        'The bell was broken and could not respond to anyone',
        'The bell treated his statement as something already judged untrue',
        'The bell answered him, but too quietly for anyone to hear',
        'The bell recognised his voice and refused to help him escape'],
        answer: 1, explanation: '“It stopped for me. As if I’d said something it had already decided was false.” It hummed for other people, so it was not simply broken (A).' },
      { prompt: 'How does Elara feel about the man, judging by her first line?', options: [
        'Irritated by the risk, but concerned for his health',
        'Angry that he has eaten all of her food again',
        'Afraid of him and eager for him to leave the inn',
        'Indifferent, because she is only doing her job'],
        answer: 0, explanation: 'She complains (“if you are going to hide in my inn…”), but the complaint is about him not eating — she cares.' },
      { prompt: '“She just couldn’t say anything after it” suggests that Lysa…', options: [
        'was too angry with her husband to talk about him',
        'remembers his name but cannot recall anything else about him',
        'has agreed with Elara not to mention him in public',
        'did not want the soldiers to hear what she was saying'],
        answer: 1, explanation: 'She can say the name, but nothing more — her memory of him has faded.' },
      { prompt: 'Why does the man think the soldier cannot find him yet?', options: [
        'Because Elara has hidden his name in a second register',
        'Because the soldier’s list depends on the same fading record',
        'Because the soldier has been told he died during the war',
        'Because he has changed his appearance since the bells stopped'],
        answer: 1, explanation: '“If my wife can’t picture me, neither can his list” — the list is drawn from the same failing record.' },
    ] } }),

  // ── 4. Persuading Elara (speaking, self-assessed — typed text is never scored as speech) ──
  X({ id: 'ex_r7_speak', title: 'Asking Elara Directly', setting: 'book', ability: 'SPK', skillTags: ['persuasion', 'reassurance', 'conditional sentences'],
    narrativeFrame: 'Elara is polishing a cup that is already clean. She knows what you are going to ask. She is waiting to see how you ask it.',
    instructions: 'Say (aloud, or type your notes) what you would say to Elara. Then assess yourself honestly with the rubric.',
    body: { type: 'open', mode: 'speaking', minWords: 45, rubric: SPEAKING_RUBRIC,
      requirements: [
        'Show that you know Room Seven is in use, without accusing her.',
        'Say why you want to know (and why it is not to report anyone).',
        'Offer something: a promise, a condition or help.',
        'Use at least one conditional sentence (If…, I will / would…).',
      ],
      outline: ['Opening: show respect for her position.', 'What you have noticed.', 'Why you are asking.', 'What you offer in return.'],
      model: 'I’m not here to make trouble for you or for anyone you are protecting. I have noticed that Room Seven is paid for and that food goes up twice a day, so I think someone is staying there. I was sent to find Thomas Reed, and his wife cannot even picture his face any more. If he is in that room, I would like to speak to him — on his terms. If you want me to keep his location secret, I will promise that.' } }),

  // ── 5. The word-lock on Room Seven (vocabulary in context: collocations) ──
  X({ id: 'ex_r7_lock', title: 'The Word-Lock', setting: 'mechanism', ability: 'VOC', skillTags: ['collocations', 'vocabulary in context'],
    narrativeFrame: 'Room Seven has no keyhole. Instead, four brass rings are set into the door, each engraved with a sentence missing a word. Elara’s grandmother built it. Only someone who reads carefully gets in.',
    instructions: 'Choose the word that completes each sentence most naturally. All the options are real words with similar meanings — only one forms the right collocation.',
    body: { type: 'gapfill', items: [
      { before: 'Those who stay here have every reason to', after: 'a low profile.', answers: ['keep'], options: ['keep', 'hold', 'stay', 'make'], explanation: '“Keep a low profile” = avoid attracting attention. “Hold” and “stay” do not collocate with profile.' },
      { before: 'A guest who wishes to remain unnamed may', after: 'his rights under the old law.', answers: ['exercise'], options: ['exercise', 'practise', 'perform', 'apply'], explanation: 'You “exercise a right”. You practise a skill and perform a task.' },
      { before: 'Nobody who enters may', after: 'a promise made at this door.', answers: ['break'], options: ['break', 'tear', 'crack', 'split'], explanation: 'We “break a promise”. The other verbs describe physical damage.' },
      { before: 'Speak softly; the walls have ears, and the corporal', after: 'a keen interest in this floor.', answers: ['takes'], options: ['takes', 'makes', 'does', 'gives'], explanation: '“Take an interest in” something.' },
    ] } }),

  // ── 6. Elara's written statement — True / False / Not Given (≈190 words) ──
  X({ id: 'ex_statement', title: 'Elara’s Written Statement', setting: 'parchment', ability: 'INF', skillTags: ['true / false / not given', 'detecting inconsistencies', 'hedging'],
    narrativeFrame: 'Magistrate Hale lets you read the statement Elara gave him. He thinks it is dull. You are not so sure.',
    instructions: 'For each statement choose TRUE (the text says this), FALSE (the text says the opposite) or NOT GIVEN (the text does not say). Then compare it with what you already know.',
    documents: ['doc_statement'],
    body: { type: 'mcq', questions: [
      { prompt: 'Elara was already asleep when the bells stopped.', options: TFNG, answer: 0, explanation: 'She went to bed at about one and was “woken by the silence” — she was asleep before it happened (03:17).' },
      { prompt: 'Fewer customers than normal came to the inn that night.', options: TFNG, answer: 0, explanation: '“The inn was quieter than usual because the rain had kept the carters away.”' },
      { prompt: 'Thomas Reed used to drink at the inn every evening.', options: TFNG, answer: 1, explanation: 'He came “sometimes”, not every evening.' },
      { prompt: 'Thomas had told Elara that the chapel clock needed repair.', options: TFNG, answer: 2, explanation: 'She “assumed” he was busy with the clock; she does not say he told her anything.' },
      { prompt: 'Pell personally confirmed to the magistrate that he saw nothing.', options: TFNG, answer: 1, explanation: 'Elara reports what Pell “tells me” — the magistrate did not hear it from Pell himself.' },
      { prompt: 'According to the statement, nobody has used Room Seven recently.', options: TFNG, answer: 0, explanation: 'That is what the statement says (“stood empty since the spring”) — whether it is honest is another question. Compare it with the register.' },
    ] } }),

  // ── 7. Merchant's contract — sentence completion (≈200 words) ──
  X({ id: 'ex_contract_complete', title: 'Reading the Contract', setting: 'parchment', ability: 'READ', skillTags: ['sentence completion', 'legal vocabulary', 'reading for detail'],
    narrativeFrame: 'Osric hands you his copy of the contract with the air of a man who has never lost an argument on paper.',
    instructions: 'Complete each sentence with ONE or TWO words from the contract.',
    documents: ['doc_contract'], vocabulary: ['collateral', 'waive', 'inherit', 'seize'],
    body: { type: 'gapfill', items: [
      { before: 'The money was originally lent so that Edwin could buy', after: '.', answers: ['wool'], explanation: '“…for the purchase of wool.”' },
      { before: 'If the debt is not paid, Osric may take the stall, but only up to the', after: 'of the debt.', answers: ['value'], explanation: '“…to the value of the debt, and no more.”' },
      { before: 'If Edwin dies, the person who', after: 'the stall becomes responsible for the debt.', answers: ['inherits'], explanation: '“…the debt shall pass to whoever inherits the stall.”' },
      { before: 'Instead of repaying, an heir may choose to', after: 'the stall.', answers: ['give up'], explanation: '“…or give up the stall.”' },
      { before: 'A waiver needs the signatures of', after: 'and must be registered.', answers: ['both parties', 'both'], explanation: '“A waiver must be signed by both parties and registered.”' },
      { before: 'Once a waiver is registered, it cannot be', after: '.', answers: ['withdrawn'], explanation: '“…it cannot be withdrawn once registered.” This matters: Beatrice says the debt was waived.' },
    ] } }),

  // ── 8. Debt vocabulary in context (not definitions: situations) ──
  X({ id: 'ex_debt_vocab', title: 'Words of the Dispute', setting: 'board', ability: 'VOC', skillTags: ['legal vocabulary', 'meaning in context'],
    narrativeFrame: 'Half the market is listening, and both sides keep using words the crowd does not quite understand. Explain them — with examples from this case.',
    instructions: 'Match each word to the situation from the dispute that shows its meaning.',
    vocabulary: ['collateral', 'waive', 'inherit', 'seize', 'claim', 'compensation'],
    body: { type: 'matching', pairs: [
      { left: 'owe', right: 'Osric says Beatrice still has forty crowns to pay him.' },
      { left: 'repay', right: 'Beatrice says Edwin returned the money in his last good year.' },
      { left: 'inherit', right: 'When Edwin died, the stall became Beatrice’s.' },
      { left: 'waive', right: 'Beatrice says Osric once agreed he would not ask for the money.' },
      { left: 'claim', right: 'Osric says the stall is legally his, but has not proved it yet.' },
      { left: 'seize', right: 'Osric could take the stall by law if the debt stands.' },
      { left: 'collateral', right: 'The stall was promised to Osric in case the loan was never paid.' },
      { left: 'compensation', right: 'Beatrice wants money for the days her stall was closed.' },
    ] } }),

  // ── 9. Debt timeline — logic sequence ──
  X({ id: 'ex_debt_timeline', title: 'What Happened, and When', setting: 'board', ability: 'UND', skillTags: ['sequencing', 'time expressions', 'logical order'],
    narrativeFrame: 'You ask both of them to stop talking and tell you only what happened, in order. They manage it — almost.',
    instructions: 'Put the events in the order they happened. Use the time expressions in each sentence.',
    body: { type: 'ordering', items: [
      'Edwin borrowed forty crowns to buy wool, pledging the stall.',
      'The war ended and the Winter of Silence removed many records.',
      'Osric signed a paper saying he would not ask for the money — or so Beatrice says.',
      'Edwin died, and Beatrice inherited the stall.',
      'Three weeks ago the excluded records came back, including the contract.',
      'Osric arrived at the market with his copy and a demand for payment.',
    ] } }),

  // ── 10. Mediating the dispute (speaking, self-assessed) ──
  X({ id: 'ex_debt_speak', title: 'A Fair Proposal', setting: 'board', ability: 'SPK', skillTags: ['negotiation', 'suggesting a compromise', 'modal verbs'],
    narrativeFrame: 'The crowd has gone quiet. Beatrice and Osric both look at you, the stranger with no record and no reason to take sides.',
    instructions: 'Propose a solution aloud (or type notes). Then assess yourself with the rubric.',
    body: { type: 'open', mode: 'speaking', minWords: 50, rubric: SPEAKING_RUBRIC,
      requirements: ['Summarise each side fairly in one sentence.', 'Propose a solution (one side, or a compromise).', 'Give a reason based on the contract.', 'Use modal verbs (could, should, might, would).'],
      model: 'Osric believes the contract is valid and that the debt passed to Beatrice when she inherited the stall. Beatrice believes the debt was waived years ago. The contract itself says a waiver cannot be withdrawn once registered, so if a waiver existed, the debt is gone. I suggest that you should both wait until the chapel register can be checked. Until then, Beatrice could keep trading, and Osric might hold a written promise instead of the stall.' } }),

  // ── 11. Merchant's apprentice — collocations ──
  X({ id: 'ex_apprentice', title: 'The Merchant’s Apprentice', setting: 'workbench', ability: 'VOC', skillTags: ['business collocations', 'make / do / take / give'],
    narrativeFrame: 'Beatrice needs help writing price cards and sales letters. “Proper English,” she says. “The capital buyers laugh at mine.”',
    instructions: 'Choose the word that completes each business phrase naturally.',
    body: { type: 'gapfill', items: [
      { before: 'We are happy to', after: 'a discount on orders of ten bolts or more.', answers: ['offer'], options: ['offer', 'make', 'put', 'do'], explanation: '“Offer a discount.” (“Give a discount” is also natural, but it is not an option.)' },
      { before: 'Please', after: 'an order before the end of the month.', answers: ['place'], options: ['place', 'take', 'set', 'do'], explanation: 'A customer “places an order”; a shop “takes” it.' },
      { before: 'Our wool is so popular that it is in short', after: '.', answers: ['supply'], options: ['supply', 'stock', 'demand', 'offer'], explanation: '“In short supply” = there is not much available. (“High demand” would need a different verb.)' },
      { before: 'If you are not satisfied, we will', after: 'your money in full.', answers: ['refund'], options: ['refund', 'return', 'repay', 'replace'], explanation: 'Shops “refund” money. You repay a loan; you return or replace goods.' },
      { before: 'I would like to', after: 'a complaint about the last delivery.', answers: ['make'], options: ['make', 'do', 'say', 'put'], explanation: '“Make a complaint.”' },
      { before: 'Prices may rise, so it is worth buying while stocks', after: '.', answers: ['last'], options: ['last', 'stay', 'keep', 'remain'], explanation: '“While stocks last” = until there are none left.' },
    ] } }),

  // ── 12. Abandoned house letters — comparing texts (2 × ≈130 words) ──
  X({ id: 'ex_house_letters', title: 'Two Letters to M.', setting: 'parchment', ability: 'INF', skillTags: ['comparing texts', 'inference', 'writer’s attitude'],
    narrativeFrame: 'One letter lies on the kitchen table, as if someone wanted it found. The other is half burned in the hearth, as if someone did not.',
    instructions: 'Read both letters. Answer the questions; several of them ask you to compare the letters.',
    documents: ['doc_house_a', 'doc_house_b'],
    body: { type: 'mcq', questions: [
      { prompt: 'What changed between the first letter and the second?', options: [
        'The writer had decided to sell the house and move to the capital',
        'Officials had started to treat the family’s ownership as invalid',
        'M. had written to say that she would not be returning home',
        'The soldiers had come back to the village and taken the garden'],
        answer: 1, explanation: 'In B, officials say the house has “no registered owner” and the deed is “not in the record”. In A, “nobody will take it”.' },
      { prompt: 'In letter B, why did the writer sign the papers?', options: [
        'She was persuaded that M. had already agreed to them',
        'She was afraid of what would happen to other people',
        'She had been offered money for the house and garden',
        'She no longer believed that the deed was genuine'],
        answer: 1, explanation: '“…because they made it clear what would happen to the others if I did not.” She did not believe the claim about M. (A).' },
      { prompt: 'The phrase “Come home when you can — but only when you can” (letter A) suggests the writer…', options: [
        'is annoyed that M. has not visited the village recently',
        'wants M. to return, but not at the cost of her safety or work',
        'believes M. will never be allowed to leave the capital',
        'is giving M. a deadline for returning to the house'],
        answer: 1, explanation: 'Warm, but careful: “only when you can” removes pressure.' },
      { prompt: 'What links the two letters most clearly to the present day?', options: [
        'The blue flowers by the step, which someone still replaces',
        'The soldiers, who have returned to Blackhollow this week',
        'The deed, which you found in the hearth with the letter',
        'The aunt, who is still living in the house on Wick Lane'],
        answer: 0, explanation: 'Both letters mention the flowers (“I planted…”, “I have left the flowers”), and fresh flowers are on the step today. Nothing says the aunt still lives there.' },
    ] } }),

  // ── 13. Chapel records — matching headings ──
  X({ id: 'ex_records_headings', title: 'The Registers of Blackhollow', setting: 'book', ability: 'READ', skillTags: ['matching headings', 'skimming for main idea'],
    narrativeFrame: 'Sister Agnes opens five registers at the marked pages. “Tell me what each of these entries is really about,” she says. “Not what it says. What it is about.”',
    instructions: 'Match each entry (A–E) to the heading that best describes its main point. Use each heading once.',
    documents: ['doc_records'],
    body: { type: 'matching', pairs: [
      { left: 'Entry A', right: 'An identity hidden on purpose by an official' },
      { left: 'Entry B', right: 'A record that is disappearing from the page' },
      { left: 'Entry C', right: 'Deaths acknowledged, but the dead left unnamed' },
      { left: 'Entry D', right: 'Property removed from the record with permission' },
      { left: 'Entry E', right: 'An early warning that went unnoticed' },
    ] } }),

  // ── 14. Chapel records — short answers ──
  X({ id: 'ex_records_short', title: 'Agnes’s Questions', setting: 'book', ability: 'READ', skillTags: ['short answers', 'scanning', 'reading for detail'],
    narrativeFrame: '“Now the details,” says Agnes, “because details are where people hide.”',
    instructions: 'Answer each question with NO MORE THAN THREE words from the registers.',
    documents: ['doc_records'],
    body: { type: 'gapfill', items: [
      { before: 'Who witnessed Thomas Reed’s marriage?', after: '', answers: ['e. fenwick', 'e fenwick', 'fenwick', 'elara fenwick'], explanation: 'Entry B: “Witnessed by E. Fenwick.”' },
      { before: 'What was Thomas Reed’s job before his marriage?', after: '', answers: ['soldier', 'soldier retired', 'retired soldier', 'a soldier'], explanation: 'Entry B: “soldier retired”.' },
      { before: 'Whose decision kept the names of the dead of Graven out of the register?', after: '', answers: ['royal decree', 'the king', 'the king’s', 'king', 'by royal decree'], explanation: 'Entry C: “names withheld by royal decree”.' },
      { before: 'What did Thomas say was causing the clock to run slow?', after: '', answers: ['the bell', 'bell'], explanation: 'Entry E: “he says it is the bell, not the clock.”' },
    ] } }),

  // ── 15. Gareth's two versions — questioning a witness ──
  X({ id: 'ex_gareth', title: 'Gareth’s Two Stories', setting: 'board', ability: 'INF', skillTags: ['comparing accounts', 'inference', 'reliability of witnesses'],
    narrativeFrame: 'Gareth Moss told the magistrate one story. When you buy him a cup of cider and ask him to start from the beginning, he tells another.',
    instructions: 'Listen to Gareth, then answer the questions.',
    audio: { title: 'Gareth, starting from the beginning', lines: [
      { speaker: 'Gareth', text: 'I told the magistrate the soldiers took him. That’s what he asked me, see — “Did you see soldiers?” And I did.', voiceHint: 'low' },
      { speaker: 'Gareth', text: 'There was a cart on the north road, with two of them sitting on it, eating. Willem walked up to them. I thought — that’s it, they’ve got him.', voiceHint: 'low' },
      { speaker: 'Gareth', text: 'But he talked to them for a bit. Showed them a paper. One of them laughed and waved him on.', voiceHint: 'low' },
      { speaker: 'Gareth', text: 'And then he walked past the cart. Not on the road — off it, into the trees. On his own. Carrying his good boots, the ones his mother bought him.', voiceHint: 'low' },
      { speaker: 'Gareth', text: 'I didn’t say all that to Hale. He seemed so sure already. And Hester was standing right there.', voiceHint: 'low' },
    ] },
    body: { type: 'mcq', questions: [
      { prompt: 'Why did Gareth give the magistrate an incomplete account?', options: [
        'The magistrate’s question led him towards one answer, and he felt pressure',
        'He had been paid by the soldiers to say that they had taken Willem',
        'He did not see the end of the event because it was too dark',
        'He wanted to protect Willem from being followed into the woods'],
        answer: 0, explanation: '“That’s what he asked me… He seemed so sure already. And Hester was standing right there.”' },
      { prompt: 'Which detail most strongly suggests that Willem planned to leave?', options: [
        'He spoke to the soldiers for some time',
        'He took his best boots with him',
        'He walked along the north road at night',
        'One of the soldiers laughed at him'],
        answer: 1, explanation: 'Carrying his good boots suggests preparation for a long walk — a plan, not an abduction.' },
      { prompt: 'What is the most likely purpose of the paper Willem showed?', options: [
        'It allowed him to pass the soldiers without being detained',
        'It proved that he was an officer in the Concord army',
        'It was a letter that he wanted the soldiers to deliver',
        'It was a list of the Uncounted living in the woods'],
        answer: 0, explanation: 'After seeing it, the soldier “waved him on”. The other options are not supported.' },
      { prompt: 'Which statement about Gareth is fairest?', options: [
        'He lied deliberately to the magistrate to protect himself',
        'He told the truth, but not the whole truth, to the magistrate',
        'He invented the second version to please a stranger',
        'He has no reliable memory of the night in question'],
        answer: 1, explanation: 'He did see soldiers — that part was true — but he left out the rest.' },
    ] } }),

  // ── 16. A missing-person notice for Hester (writing, self-assessed) ──
  X({ id: 'ex_hester_notice', title: 'Hester’s Notice', setting: 'parchment', ability: 'WRT', skillTags: ['notices', 'description', 'relative clauses'],
    narrativeFrame: 'Hester’s notices keep fading. “Write it better than I can,” she says. “Write it so the ink wants to stay.”',
    instructions: 'Write a short missing-person notice (60+ words). Then assess it with the rubric.',
    body: { type: 'open', mode: 'writing', minWords: 60, rubric: WRITING_RUBRIC,
      requirements: ['Say who is missing and when he was last seen.', 'Describe him (appearance, clothes or habits).', 'Explain what people should do if they see him.', 'Use at least one relative clause (who / which / where).'],
      model: 'MISSING: WILLEM CRANE. Willem, who is twenty-six, was last seen on the north road on the night of the new month. He is tall, with dark hair, and he was carrying a pair of good leather boots. If you have seen him, or if you know someone who has, please speak to Hester Crane at the Old Lantern Inn. You do not need to give your name.' } }),

  // ── 17. Thomas's story ──
  X({ id: 'ex_thomas', title: 'Thomas Reed’s Story', setting: 'book', ability: 'LIST', skillTags: ['listening for detail', 'cause and effect', 'implied meaning'],
    narrativeFrame: 'Thomas sits on the edge of the bed in Room Seven and tells you the story he has told nobody — not even Elara — in full.',
    instructions: 'Listen and answer. Some questions ask why something happened.',
    audio: { title: 'Thomas Reed, in Room Seven', lines: [
      { speaker: 'Thomas', text: 'Twenty-seven years ago I gave evidence about Graven. I said there were people in the village when we attacked. I said nobody had ordered us to go in.', voiceHint: 'low' },
      { speaker: 'Thomas', text: 'At the end of the war they came and told me my evidence had been “withdrawn for the peace”. I let them. I was tired, and they gave me a pension.', voiceHint: 'low' },
      { speaker: 'Thomas', text: 'Three weeks ago I was ringing the evening bell, and suddenly I could hear my own voice in it — the old testimony, word for word. It had come back.', voiceHint: 'low' },
      { speaker: 'Thomas', text: 'The official record still says Graven was empty. So now there were two records, and they could not both be true.', voiceHint: 'low' },
      { speaker: 'Thomas', text: 'Three nights ago the bell made a choice. It kept the official record and dropped mine — and me with it. The clock stopped at that minute. Seventeen past three.', voiceHint: 'low' },
      { speaker: 'Thomas', text: 'I came here because Elara’s family has always known what to do with people the bells don’t want.', voiceHint: 'low' },
    ] },
    body: { type: 'mcq', questions: [
      { prompt: 'Why did Thomas accept the removal of his evidence twenty-seven years ago?', options: [
        'He was exhausted, and he was given something in return',
        'He no longer believed that his evidence was accurate',
        'He was threatened with prison if he refused to cooperate',
        'He wanted to protect his commander from punishment'],
        answer: 0, explanation: '“I was tired, and they gave me a pension.”' },
      { prompt: 'What caused the conflict in the record three weeks ago?', options: [
        'Thomas gave new evidence about Graven at the chapel',
        'His old evidence returned and contradicted the official account',
        'The official record about Graven was changed again by decree',
        'Thomas’s pension was stopped and his name was struck out'],
        answer: 1, explanation: 'The returned testimony said Graven was inhabited; the official record said it was empty.' },
      { prompt: 'According to Thomas, what happened three nights ago?', options: [
        'Soldiers came to arrest him and he escaped to the inn',
        'The bell resolved the contradiction by removing his version',
        'He decided to withdraw his evidence for a second time',
        'The clock broke and stopped the bells from ringing'],
        answer: 1, explanation: '“It kept the official record and dropped mine — and me with it.” The clock stopping was a result, not a cause.' },
      { prompt: 'What does Thomas imply about Elara’s family?', options: [
        'They have helped people in his situation before',
        'They work secretly for the Royal Concord',
        'They were responsible for what happened at Graven',
        'They are the only people the bells still recognise'],
        answer: 0, explanation: '“…always known what to do with people the bells don’t want.”' },
    ] } }),

  // ── 18. Brewing with Fenn ──
  X({ id: 'ex_brew', title: 'Fenn’s Instructions', setting: 'workbench', ability: 'UND', skillTags: ['following instructions', 'sequence words', 'imperatives'],
    narrativeFrame: 'Garrick Fenn dictates his recipe for a focusing tincture very fast and refuses to repeat it. You wrote it down in the wrong order.',
    instructions: 'Put the steps of the recipe in the correct order. Look for words like “first”, “once”, “meanwhile” and “only then”.',
    body: { type: 'ordering', items: [
      'First, rinse the yarrow in cold water and pat it dry.',
      'Grind it with a pinch of alchemical dust until it turns pale green.',
      'Meanwhile, warm the water — but never let it boil.',
      'Once the water is warm, stir in the green paste slowly.',
      'Let the mixture rest until the colour clears completely.',
      'Only then add the honey, or the tincture will turn cloudy.',
    ] } }),

  // ── 19. Fenn's notes on the alloy ──
  X({ id: 'ex_alloy', title: 'Notes on the Bell-Alloy', setting: 'book', ability: 'INF', skillTags: ['scientific reasoning', 'cause and effect', 'drawing conclusions'],
    narrativeFrame: 'Fenn hands you a notebook stained with three kinds of acid. “Tell me what you think I found,” he says. “Then I’ll tell you if you’re right.”',
    instructions: 'Read Fenn’s notes in the questions and choose the best conclusion.',
    body: { type: 'mcq', questions: [
      { prompt: 'Note 1: “I said a false sentence to the fragment while ten neighbours agreed with me aloud. It hummed. I said a true one alone. Nothing.” What does this suggest?', options: [
        'The alloy can tell true statements from false ones',
        'The alloy responds to how many people agree, not to accuracy',
        'The alloy only works when it is part of a whole bell',
        'The alloy reacts to loud voices rather than quiet ones'],
        answer: 1, explanation: 'A false sentence with agreement made it hum; a true one without agreement did not.' },
      { prompt: 'Note 2: “Two groups said opposite things at once. The fragment went cold for an hour.” What would explain the stopped bells?', options: [
        'The bells were damaged by being struck too often',
        'The bells were overloaded by records that contradicted each other',
        'The bells were silenced on the King’s orders three nights ago',
        'The bells stopped because nobody was willing to ring them'],
        answer: 1, explanation: 'Opposite statements made the metal go silent — just as the restored records contradicted the official ones.' },
      { prompt: 'Note 3: “If this is right, a large enough crowd could make anything ‘true’ to the bells.” Which risk is Fenn describing?', options: [
        'That the bells will stop working completely after the ceremony',
        'That a powerful group could fix a false history permanently',
        'That ordinary people will lose interest in the Concordance',
        'That the crown will start choosing which records to keep'],
        answer: 1, explanation: 'Agreement, not truth, decides what the bells accept — so whoever controls agreement controls the record.' },
    ] } }),

  // ── 20. Corporal Lisle's orders (complication branch) ──
  X({ id: 'ex_lisle', title: 'The Corporal’s Orders', setting: 'parchment', ability: 'READ', skillTags: ['official language', 'euphemism', 'inference'],
    narrativeFrame: 'Corporal Lisle shows you his orders, proudly. He seems to think they explain everything.',
    instructions: 'Read the extracts in each question and choose what they really mean.',
    body: { type: 'mcq', questions: [
      { prompt: '“Restored witnesses are to be offered protective accommodation in the capital.” In practice this most likely means that witnesses…', options: [
        'may choose to travel to the capital if they feel unsafe',
        'will be taken to the capital and held there by soldiers',
        'will receive money to find a safer place to live',
        'must report to the capital once the ceremony is over'],
        answer: 1, explanation: 'Combined with the next line (“Refusal is not anticipated”), “offered” is a polite word for a command.' },
      { prompt: '“Refusal is not anticipated.” The writer means that…', options: [
        'nobody is expected to want to refuse',
        'refusing will not be accepted',
        'refusals must be written down',
        'soldiers should not ask for permission'],
        answer: 1, explanation: 'Official understatement: refusal is not an option.' },
      { prompt: '“Persons assisting the unregistered will be noted.” Who should be most worried by this sentence?', options: [
        'Travellers who have lost their papers on the road',
        'People like Elara who shelter those without records',
        'Soldiers who fail to complete their lists on time',
        'Magistrates who disagree with the Corporal’s orders'],
        answer: 1, explanation: '“Assisting the unregistered” describes exactly what Elara does.' },
    ] } }),

  // ── 21. Negotiating with Sergeant Brask (speaking) ──
  X({ id: 'ex_brask', title: 'Talking Past the Sergeant', setting: 'board', ability: 'SPK', skillTags: ['polite requests', 'giving reasons', 'concession'],
    narrativeFrame: 'Sergeant Brask leans on the barrier. “No papers, no road. Convince me you’re the exception.”',
    instructions: 'Make your case aloud (or type notes), then assess yourself.',
    body: { type: 'open', mode: 'speaking', minWords: 40, rubric: SPEAKING_RUBRIC,
      requirements: ['Acknowledge his orders (concession: “I understand that…, but…”).', 'Give a clear reason why you must travel.', 'Offer a guarantee or alternative.', 'Make a polite request (Would you…? Could I…?).'],
      model: 'I understand that your orders are to stop anyone without papers, and I respect that. But I have never had papers — the bells have never known me — so I am not breaking a rule I could have obeyed. I need to reach the capital before the ceremony, because a man’s testimony depends on it. Could you write my name in your own book, so that someone is responsible for me?' } }),
];
