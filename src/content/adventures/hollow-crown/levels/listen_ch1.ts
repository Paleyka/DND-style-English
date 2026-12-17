import type { LevelMap } from './ex_ch1';

/** A1–A2 and C1 versions of the Chapter I prologue and "Overhear" checks. */
export const LV_LISTEN_CH1: LevelMap = {
  pr_prologue: {
    'A1-A2': {
      narrativeFrame: "You are on the road to Blackhollow. Listen to the story of the last three nights.",
      instructions: "Listen. Then answer two questions. There is no dice roll. This is practice.",
      audio: { title: "The night the bells stopped", lines: [
      { speaker: "Narrator", text: "Three nights ago, at seventeen minutes past three, every bell in Ashenmoor stopped. In the village of Blackhollow, every clock stopped too.", voiceHint: 'low' },
      { speaker: "Herald", text: "Listen, people of Ashenmoor! At dawn on the fifth day, King Edmund will put on the crown. Then the history of the kingdom will be fixed for ever.", voiceHint: 'low' },
      { speaker: "Lysa", text: "Thomas? Is that you? … No. I am sorry. I thought you were my husband.", voiceHint: 'high' },
      { speaker: "Narrator", text: "Since that night, people are slowly disappearing — not from their homes, but from the books of names. People forget them, a little more every day.", voiceHint: 'low' },
      { speaker: "Hester", text: "This is my son, Willem Crane. He is tall. He has brown hair and good boots. I wrote this notice yesterday. Why is the ink going away?", voiceHint: 'old' },
      { speaker: "Absalom", text: "For twenty-seven years I have carried this note. “Give it to someone the bells do not know.” Look — somebody new is coming.", voiceHint: 'old' },
      { speaker: "Narrator", text: "That somebody is you. In Ashenmoor, English is your skill. The dice decide your fate. Your choices change the story.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "When will the king put on the crown?", options: ["At dawn on the fifth day","Tonight at three o’clock","In twenty-seven years","When the bells ring again"], answer: 0, explanation: "“At dawn on the fifth day, King Edmund will put on the crown.”" },
      { skill: "detail", prompt: "What is the problem with Hester’s notice?", options: ["The ink is going away","Nobody can read it","The name on it is wrong","Someone took it away"], answer: 0, explanation: "“I wrote this notice yesterday. Why is the ink going away?”" },
    ] },
    },
    'C1': {
      narrativeFrame: "On the last mile to Blackhollow the rain eases enough to let you hear the last three nights told in other people’s voices.",
      instructions: "Listen to the prologue and answer two questions. No roll is involved; treat it as a warm-up.",
      audio: { title: "The night the bells stopped", lines: [
      { speaker: "Narrator", text: "Three nights ago, at seventeen minutes past three, every bell in Ashenmoor fell silent at once — and in the village of Blackhollow, every clock stopped dead on the same minute.", voiceHint: 'low' },
      { speaker: "Herald", text: "Hear the word of the Crown! At dawn on the fifth day, His Majesty King Edmund will assume the crown, and the Final Concordance shall be sealed. Whatever stands written then shall stand for ever.", voiceHint: 'low' },
      { speaker: "Lysa", text: "Thomas? Thomas, is that — … No. Forgive me. For a moment I was certain —", voiceHint: 'high' },
      { speaker: "Narrator", text: "Since that night, people have been quietly slipping out of the record. Not abducted, not murdered — merely remembered a little less with every passing day.", voiceHint: 'low' },
      { speaker: "Hester", text: "Willem Crane. My son. Tall, brown-haired, wearing the good boots I saved up for. I pinned this notice only yesterday — so why is the ink already giving up on him?", voiceHint: 'old' },
      { speaker: "Absalom", text: "Twenty-seven years I’ve kept this. “Give it to someone the bells don’t know.” Well, now. There’s a stranger on the road at last.", voiceHint: 'old' },
      { speaker: "Narrator", text: "That stranger is you. In Ashenmoor, English is your skill, the dice determine your fate, and your choices shape the story.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "When is the Final Concordance to be sealed?", options: ["At dawn on the fifth day","At seventeen minutes past three tonight","Twenty-seven years from now","Once the bells ring again"], answer: 0, explanation: "“At dawn on the fifth day… the Final Concordance shall be sealed.”" },
      { skill: "implied meaning", prompt: "What does Hester’s question about her notice imply?", options: ["Willem is fading from the record, not merely from the board","Someone has been tearing her notices down","She wrote the wrong name on the notice","The rain has washed the notice away"], answer: 0, explanation: "The ink “giving up on him” only a day later echoes the narrator: people are slipping out of the record." },
    ] },
    },
  },
  ov_wick_lane: {
    'A1-A2': {
      narrativeFrame: "Two men are arguing in the rain next to a garden fence. They do not see you.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "Two men on Wick Lane", lines: [
      { speaker: "Tobin", text: "There is no house there, Wat. Look! Grass, a fence — nothing.", voiceHint: 'low' },
      { speaker: "Wat", text: "Nothing? I ate dinner in that house last winter! A woman lived there. She had books — hundreds of books.", voiceHint: 'old' },
      { speaker: "Tobin", text: "Then what was her name?", voiceHint: 'low' },
      { speaker: "Wat", text: "Her name was… M-something. I cannot remember.", voiceHint: 'old' },
      { speaker: "Tobin", text: "You see? You cannot remember her because she was never there.", voiceHint: 'low' },
      { speaker: "Wat", text: "Or because someone wants us to forget her. Go on — walk through that gate, if there is no house!", voiceHint: 'old' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What does Wat remember about the woman?", options: ["She had a lot of books","She was his sister","She sold bread","She left last winter"], answer: 0, explanation: "“She had books — hundreds of books.”" },
      { skill: "inference", prompt: "Why does Wat think they cannot remember her name?", options: ["Someone wants them to forget her","He is very old","She never told him her name","He was ill last winter"], answer: 0, explanation: "“Or because someone wants us to forget her.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Two neighbours are arguing by a garden fence, far too absorbed to notice you.",
      instructions: "Listen to the exchange, then answer the questions.",
      audio: { title: "Two men on Wick Lane", lines: [
      { speaker: "Tobin", text: "There is no house, Wat. Look at it — a patch of grass, a fence, and a great deal of nothing.", voiceHint: 'low' },
      { speaker: "Wat", text: "Nothing? I had my supper in that house last winter! There was a woman — kept books, hundreds of them, floor to ceiling.", voiceHint: 'old' },
      { speaker: "Tobin", text: "Fine. Name her, then.", voiceHint: 'low' },
      { speaker: "Wat", text: "She was… M-something. It’s right there, on the tip of my tongue.", voiceHint: 'old' },
      { speaker: "Tobin", text: "There you are. You can’t name her because there was never anyone to name.", voiceHint: 'low' },
      { speaker: "Wat", text: "Or because someone would very much like us to stop trying. Go on — stroll through that gate, since it apparently isn’t there.", voiceHint: 'old' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What detail does Wat give to prove the woman existed?", options: ["Her house was full of books","She was a relative of his","She ran a bakery on the lane","She moved away last winter"], answer: 0, explanation: "“Kept books, hundreds of them, floor to ceiling.”" },
      { skill: "implied meaning", prompt: "What is Wat implying at the end?", options: ["Their forgetting is being caused deliberately","His memory is simply failing with age","The woman never told anyone her name","Tobin has been lying to him all along"], answer: 0, explanation: "“Someone would very much like us to stop trying.”" },
    ] },
    },
  },
  ov_inn_gossip: {
    'A1-A2': {
      narrativeFrame: "Two people at the next table are talking about Elara. They think they are speaking quietly.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "The next table", lines: [
      { speaker: "Mag", text: "Elara bought two loaves of bread this morning. She lives alone. Who eats the second one?", voiceHint: 'old' },
      { speaker: "Jory", text: "A guest. It is an inn, Mag.", voiceHint: 'low' },
      { speaker: "Mag", text: "The guest book is empty this week. I looked.", voiceHint: 'old' },
      { speaker: "Jory", text: "You looked in her book? That is not nice.", voiceHint: 'low' },
      { speaker: "Mag", text: "And the soldier with the list asked about Room Seven. Two times.", voiceHint: 'old' },
      { speaker: "Jory", text: "Then speak quietly. If Elara is hiding someone, she has a good reason. I do not want to know.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "inference", prompt: "Why does Mag think someone is in the inn?", options: ["Elara bought two loaves, but the guest book is empty","Elara locked the front door","Elara talked to the soldier","Elara stopped cooking"], answer: 0, explanation: "“She lives alone. Who eats the second one?” and “The guest book is empty this week.”" },
      { skill: "speaker attitude", prompt: "What does Jory want?", options: ["He does not want to know the secret","He wants to tell the soldier","He wants to see Room Seven","He wants Mag to look again"], answer: 0, explanation: "“I do not want to know.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Two regulars at the neighbouring table are discussing Elara in what they evidently imagine is a whisper.",
      instructions: "Listen to the exchange, then answer the questions.",
      audio: { title: "The next table", lines: [
      { speaker: "Mag", text: "Two loaves, Elara bought this morning. Woman lives on her own. So who, I ask you, is getting through the second?", voiceHint: 'old' },
      { speaker: "Jory", text: "A guest, presumably. It is an inn, Mag.", voiceHint: 'low' },
      { speaker: "Mag", text: "Not a single name in the guest book all week. I checked.", voiceHint: 'old' },
      { speaker: "Jory", text: "You went through her book? You ought to be ashamed of yourself.", voiceHint: 'low' },
      { speaker: "Mag", text: "And that soldier — the one with the spotless boots and the list — has asked after Room Seven twice now.", voiceHint: 'old' },
      { speaker: "Jory", text: "Then lower your voice. If Elara’s keeping someone out of sight, she’ll have her reasons, and I’d just as soon not hear them.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "inference", prompt: "On what does Mag base her suspicion?", options: ["Extra bread bought, yet no guest registered","Elara’s sudden refusal to serve soldiers","A light seen in Room Seven at night","Elara’s unexplained absences from the bar"], answer: 0, explanation: "Two loaves for a woman who lives alone — and “not a single name in the guest book all week”." },
      { skill: "speaker attitude", prompt: "What best describes Jory’s attitude?", options: ["Disapproving of the snooping and deliberately incurious","Eager to report the matter to the soldier","Convinced that Mag has invented the story","Personally offended by Elara’s secrecy"], answer: 0, explanation: "“You ought to be ashamed of yourself… I’d just as soon not hear them.”" },
    ] },
    },
  },
  ov_market: {
    'A1-A2': {
      narrativeFrame: "Two women at the market are talking about Beatrice’s problem.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "Two stallholders", lines: [
      { speaker: "Nell", text: "Osric Mott has a paper. It says Beatrice’s husband took forty crowns from him.", voiceHint: 'high' },
      { speaker: "Bessa", text: "Forty crowns? Her husband paid that money back. I saw it! Many years ago.", voiceHint: 'old' },
      { speaker: "Nell", text: "The paper says he did not pay. The paper came back three weeks ago.", voiceHint: 'high' },
      { speaker: "Bessa", text: "Came back? From where?", voiceHint: 'old' },
      { speaker: "Nell", text: "From the place where forgotten things go. Now the paper remembers the debt — and Beatrice has no receipt.", voiceHint: 'high' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "How much money is on the paper?", options: ["Forty crowns","Fourteen crowns","Four hundred crowns","Four crowns"], answer: 0, explanation: "“Beatrice’s husband took forty crowns from him.”" },
      { skill: "detail", prompt: "What is Beatrice’s problem?", options: ["She has no receipt","She cannot read","She lost her key","She does not know Osric"], answer: 0, explanation: "“Beatrice has no receipt.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Two stallholders are boxing apples and picking over Beatrice’s misfortune.",
      instructions: "Listen closely for the specifics, then answer the questions.",
      audio: { title: "Two stallholders", lines: [
      { speaker: "Nell", text: "Osric Mott’s been parading about with some contract — claims Beatrice’s late husband had forty crowns off him.", voiceHint: 'high' },
      { speaker: "Bessa", text: "Forty crowns? That was settled years back. I stood there and watched him count it out, coin by coin.", voiceHint: 'old' },
      { speaker: "Nell", text: "Not according to the paper, it wasn’t. Turned up three weeks ago — the very week the bell-ringer started hearing voices in the tower.", voiceHint: 'high' },
      { speaker: "Bessa", text: "Turned up from where, exactly?", voiceHint: 'old' },
      { speaker: "Nell", text: "Wherever forgotten things end up. And now the paper remembers the debt perfectly well, while poor Beatrice can’t lay her hands on a receipt.", voiceHint: 'high' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What sum does the contract name?", options: ["Forty crowns","Fourteen crowns","Four hundred crowns","Forty silver pennies"], answer: 0, explanation: "“Had forty crowns off him.”" },
      { skill: "inference", prompt: "Why is Beatrice’s position weak, according to Nell?", options: ["The contract has returned, but her proof of payment has not","She has openly admitted that the debt is real","She signed the contract herself last year","Osric’s cousin will be judging the case"], answer: 0, explanation: "“The paper remembers the debt perfectly well, while poor Beatrice can’t lay her hands on a receipt.”" },
    ] },
    },
  },
  ov_agnes: {
    'A1-A2': {
      narrativeFrame: "Sister Agnes is writing in a big book again. She is talking quietly to herself.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "The keeper of names, alone", lines: [
      { speaker: "Agnes", text: "Birth: Martin Dobbs… No. I wrote it wrong. Again. For thirty years my hand was steady. Not today.", voiceHint: 'old' },
      { speaker: "Agnes", text: "Every name I copy today is lighter than yesterday. The ink is going pale.", voiceHint: 'old' },
      { speaker: "Agnes", text: "And this small note on the side of the page: “Do not write this name. Someone asked.” Who asked? Only two letters.", voiceHint: 'old' },
      { speaker: "Agnes", text: "I know these two letters. I wish I did not.", voiceHint: 'old' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What is happening to the names?", options: ["The ink is going pale","Someone crosses them out","They change into new names","Agnes puts them in a new book"], answer: 0, explanation: "“Every name I copy today is lighter than yesterday. The ink is going pale.”" },
      { skill: "inference", prompt: "How does Agnes feel about the two letters?", options: ["She knows the person, and she is unhappy","She is happy to see them","She does not know the person","She thinks a child wrote them"], answer: 0, explanation: "“I know these two letters. I wish I did not.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Sister Agnes has returned to her copying as though you had left, murmuring to herself.",
      instructions: "Listen to her murmuring, then answer the questions.",
      audio: { title: "The keeper of names, alone", lines: [
      { speaker: "Agnes", text: "Birth: Martin Dobbs… no. Wrong again. Thirty years at this desk, and never once has my hand betrayed me like this.", voiceHint: 'old' },
      { speaker: "Agnes", text: "Every name I copy out today is fainter than it was yesterday — as though the page were letting out a long, slow breath.", voiceHint: 'old' },
      { speaker: "Agnes", text: "And then this, tucked into the margin: “Withhold, by request.” At whose request, pray? Two initials, and not a word more.", voiceHint: 'old' },
      { speaker: "Agnes", text: "I know those initials. Heaven help me, I know them far too well.", voiceHint: 'old' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "How does Agnes describe what is happening to the entries?", options: ["They are fading, as if the page were breathing out","They are being crossed out by another hand","They are rewriting themselves as other names","They are being moved into a new register"], answer: 0, explanation: "“Fainter than it was yesterday — as though the page were letting out a long, slow breath.”" },
      { skill: "inference", prompt: "What can be inferred from her final remark?", options: ["She recognises the person behind the initials and dreads what that means","She suspects the initials are her own","She believes nobody in Blackhollow could have written them","She thinks the note was added as a joke"], answer: 0, explanation: "“Heaven help me, I know them far too well.”" },
    ] },
    },
  },
  ov_well: {
    'A1-A2': {
      narrativeFrame: "Pip and Moll are next to the old well. They are whispering. They do not see you.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "Pip and Moll", lines: [
      { speaker: "Pip", text: "Shh! Listen. It is humming again.", voiceHint: 'young' },
      { speaker: "Moll", text: "It always hums when nobody talks. So be quiet.", voiceHint: 'young' },
      { speaker: "Pip", text: "Yesterday it hummed a name. Grandad says it is an old name, from before the war.", voiceHint: 'young' },
      { speaker: "Moll", text: "I put my ear on the stone. It said “Graven”.", voiceHint: 'young' },
      { speaker: "Pip", text: "What is Graven?", voiceHint: 'young' },
      { speaker: "Moll", text: "I do not know. I asked Sister Agnes, and she dropped her pen.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "When does the well make a sound?", options: ["When nobody talks","Every night at three","When it rains","When you drop a stone"], answer: 0, explanation: "“It always hums when nobody talks.”" },
      { skill: "detail", prompt: "What did Sister Agnes do when she heard “Graven”?", options: ["She dropped her pen","She laughed","She explained the word","She sent the children home"], answer: 0, explanation: "“I asked Sister Agnes, and she dropped her pen.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Pip and Moll are crouched at the lip of the old well, whispering, quite oblivious to you.",
      instructions: "Listen to the children, then answer the questions.",
      audio: { title: "Pip and Moll", lines: [
      { speaker: "Pip", text: "Shh! Listen — it’s doing it again.", voiceHint: 'young' },
      { speaker: "Moll", text: "It only ever hums when nobody’s talking, stupid. That’s the whole point of being quiet.", voiceHint: 'young' },
      { speaker: "Pip", text: "Yesterday it hummed a name. Grandad reckons it’s a name from before the war.", voiceHint: 'young' },
      { speaker: "Moll", text: "Grandad reckons all sorts. But I pressed my ear right against the stone, and it said “Graven”.", voiceHint: 'young' },
      { speaker: "Pip", text: "What’s a Graven?", voiceHint: 'young' },
      { speaker: "Moll", text: "Dunno. I asked Sister Agnes, and she dropped her pen and didn’t pick it up again.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "Under what condition does the well hum?", options: ["Only in silence","At seventeen past three each night","Whenever it rains","When a stone is dropped into it"], answer: 0, explanation: "“It only ever hums when nobody’s talking.”" },
      { skill: "inference", prompt: "What does Agnes’s reaction suggest about the word “Graven”?", options: ["It means something serious to her that she would rather not discuss","She has never heard the word before","She thinks the children are making it up","It is simply the name of a local game"], answer: 0, explanation: "She dropped her pen “and didn’t pick it up again” — shock, and silence." },
    ] },
    },
  },
  ov_road: {
    'A1-A2': {
      narrativeFrame: "Sergeant Brask is talking to a man with a cart at the barrier. Listen before you go closer.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "A carter and the sergeant", lines: [
      { speaker: "Carter", text: "I take this road every Tuesday. For twelve years, Sergeant!", voiceHint: 'low' },
      { speaker: "Brask", text: "And today you need papers. A pass from the magistrate, with his name and the date on it. No pass — no road.", voiceHint: 'low' },
      { speaker: "Carter", text: "My name is in the chapel book, like everybody’s!", voiceHint: 'low' },
      { speaker: "Brask", text: "The chapel book is not helping anybody this week. Come back with a pass.", voiceHint: 'low' },
      { speaker: "Carter", text: "And if I go across the fields?", voiceHint: 'low' },
      { speaker: "Brask", text: "Then I do not see you. But the soldiers on the King’s Road will.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What does the man need for the road?", options: ["A pass from the magistrate","His name in the chapel book","Twelve crowns","A letter from a soldier"], answer: 0, explanation: "“A pass from the magistrate, with his name and the date on it.”" },
      { skill: "implied meaning", prompt: "What does Brask say about the fields?", options: ["He will not see him, but the soldiers on the King’s Road will","There is water in the fields","He will arrest him","It is the best way to the capital"], answer: 0, explanation: "“Then I do not see you. But the soldiers on the King’s Road will.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "Before you reach the barrier, Sergeant Brask is already busy sending a carter back the way he came.",
      instructions: "Listen to the exchange, then answer the questions.",
      audio: { title: "A carter and the sergeant", lines: [
      { speaker: "Carter", text: "Twelve years I’ve driven this road, Sergeant — every Tuesday, regular as the bells used to be!", voiceHint: 'low' },
      { speaker: "Brask", text: "And as of today you need papers. A pass from the magistrate, signed and dated. No pass, no road. I don’t make the rules.", voiceHint: 'low' },
      { speaker: "Carter", text: "My name’s in the chapel register, same as every other soul in this village!", voiceHint: 'low' },
      { speaker: "Brask", text: "The register isn’t vouching for anybody this week. Come back with a pass.", voiceHint: 'low' },
      { speaker: "Carter", text: "And suppose I were to cut round by the fields?", voiceHint: 'low' },
      { speaker: "Brask", text: "Then I can’t say I saw you. The soldiers on the King’s Road, mind, have rather sharper eyes than mine.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "detail", prompt: "What document does Brask require?", options: ["A magistrate’s pass, signed and dated","An entry in the chapel register","A toll receipt for twelve crowns","A letter from Corporal Lisle"], answer: 0, explanation: "“A pass from the magistrate, signed and dated.”" },
      { skill: "implied meaning", prompt: "What is Brask quietly conceding about the fields?", options: ["He will turn a blind eye, though others further on may not","The route is impassable at this time of year","Anyone caught there will be arrested on the spot","It is the officially recommended route"], answer: 0, explanation: "“I can’t say I saw you. The soldiers on the King’s Road… have rather sharper eyes than mine.”" },
    ] },
    },
  },
};
