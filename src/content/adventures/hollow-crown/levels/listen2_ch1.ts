import type { LevelMap } from './ex_ch1';

/** A1–A2 and C1 versions of the four TOEFL-style Chapter I listening tasks. */
export const LV_LISTEN2_CH1: LevelMap = {
  ls_notice: {
    'A1-A2': {
      narrativeFrame: "Many people are in the square. Magistrate Hale stands on some steps. He reads from a paper.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "The Magistrate’s Notice", lines: [
      { speaker: "Hale", text: "People of Blackhollow, please listen. I have new rules. They start tonight. They stop after the Final Concordance.", voiceHint: 'low' },
      { speaker: "Hale", text: "Rule one: nobody goes out at night. The chapel clock is broken, so the night starts when the lamplighter finishes his work. After that, stay at home.", voiceHint: 'low' },
      { speaker: "Beatrice", text: "But my stall is open in the evening, Magistrate! What do I do?", voiceHint: 'high' },
      { speaker: "Hale", text: "Close it early, Mistress Molle. Rule two: everybody goes to the chapel before twelve o’clock tomorrow. Sister Agnes checks your name in the book.", voiceHint: 'low' },
      { speaker: "Gareth", text: "And if our name is not in the book, sir?", voiceHint: 'low' },
      { speaker: "Hale", text: "Then Sister Agnes writes it again, and I sign it. Rule three: the soldiers from the capital are our guests. Be polite to them. They cannot look in your house without my permission.", voiceHint: 'low' },
      { speaker: "Hale", text: "The last rule is for travellers. To leave by the north road, you need a pass from me. If you help me, I give you a pass. That is all.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "main purpose", prompt: "Why does Hale speak to the people?", options: ["To tell them the new rules","To tell them a story","To say hello to the soldiers","To find a lost child"], answer: 0, explanation: "“I have new rules. They start tonight.”" },
      { skill: "detail", prompt: "When does the night rule start?", options: ["When the lamplighter finishes his work","At nine o’clock","When the sun goes down","When the bell rings"], answer: 0, explanation: "“The night starts when the lamplighter finishes his work.”" },
      { skill: "detail", prompt: "What can the soldiers NOT do?", options: ["Look in houses without Hale’s permission","Talk to people in the village","Stay in the village","Walk in the streets"], answer: 0, explanation: "“They cannot look in your house without my permission.”" },
      { skill: "vocabulary", prompt: "Hale says, “Close it early.” What does “early” mean here?", options: ["Before the usual time","After the usual time","Very quickly","For ever"], answer: 0, explanation: "Beatrice’s stall is open in the evening; Hale wants it closed before then." },
    ] },
    },
    'C1': {
      narrativeFrame: "A crowd has gathered in the square. Magistrate Hale has taken up position on the well-house steps, paper in hand, and is reading it aloud.",
      instructions: "Listen to the announcement, then answer the questions.",
      audio: { title: "The Magistrate’s Notice", lines: [
      { speaker: "Hale", text: "People of Blackhollow — your attention, if you please. By order of this office, the following measures take effect tonight and will remain in force until the Final Concordance is sealed.", voiceHint: 'low' },
      { speaker: "Hale", text: "First, a curfew. Since the chapel clock can no longer be relied upon, it will begin once the lamplighter has completed his round. Thereafter, no one is to be abroad without good cause.", voiceHint: 'low' },
      { speaker: "Beatrice", text: "And what, pray, am I to do with a stall that only turns a profit after dark, Magistrate?", voiceHint: 'high' },
      { speaker: "Hale", text: "You will learn to turn it earlier, Mistress Molle. Second, every resident is to confirm their entry in the chapel register with Sister Agnes no later than noon tomorrow.", voiceHint: 'low' },
      { speaker: "Gareth", text: "And if the register’s forgotten us, sir?", voiceHint: 'low' },
      { speaker: "Hale", text: "Then Sister Agnes will enter you afresh, and I shall countersign it. Third, the soldiers from the capital are guests of this village. They will be treated with courtesy — and they will search no house without my express permission.", voiceHint: 'low' },
      { speaker: "Hale", text: "Lastly, travellers. No one is to leave by the north road without a pass issued by this office. Those who assist the office in restoring order will be issued one. That will be all.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "main purpose", prompt: "What is the primary purpose of the address?", options: ["To impose temporary regulations until the Concordance is sealed","To reassure villagers that nothing has changed","To justify the arrival of the soldiers","To announce the results of the register check"], answer: 0, explanation: "“The following measures take effect tonight and will remain in force until the Final Concordance is sealed.”" },
      { skill: "detail", prompt: "According to Hale, what determines the start of the curfew?", options: ["The lamplighter completing his round","The chapel clock striking nine","Sunset","A signal from the soldiers"], answer: 0, explanation: "“It will begin once the lamplighter has completed his round.”" },
      { skill: "inference", prompt: "What does Hale’s stipulation about searches imply?", options: ["He means to keep authority over the village in his own hands","He trusts the villagers less than the soldiers","He has already allowed the soldiers to search","He expects the soldiers to leave shortly"], answer: 0, explanation: "“They will search no house without my express permission.”" },
      { skill: "vocabulary in context", prompt: "In “no one is to be abroad without good cause”, “abroad” most nearly means…", options: ["out of doors","in a foreign country","in disgrace","on duty"], answer: 0, explanation: "A curfew keeps people off the streets: “abroad” here is an old use meaning “outside”." },
    ] },
    },
  },
  ls_ballad: {
    'A1-A2': {
      narrativeFrame: "Sorrel the bard sits by the fire. Sorrel wants to tell a story. Everybody listens.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "The Bell That Kept Two Names", lines: [
      { speaker: "Sorrel", text: "Come here, friends! A short story tonight, I promise. It is the story of the bell with two names.", voiceHint: 'young' },
      { speaker: "Elara", text: "Not that story again, Sorrel. The guests will be scared.", voiceHint: 'low' },
      { speaker: "Sorrel", text: "Guests like to be a little scared, Elara. Long ago, in a town like this one, a baby girl was born on a stormy night. Two families said, “She is our child.”", voiceHint: 'young' },
      { speaker: "Sorrel", text: "One family called her Maren. The other family called her Wyn. At the naming party, the bell in the tower had to ring her name. But which name?", voiceHint: 'young' },
      { speaker: "Sorrel", text: "The bell rang “Maren” for the first family and “Wyn” for the second family. It rang both names for a year. Then, one winter morning, it broke in the middle. It never rang again.", voiceHint: 'young' },
      { speaker: "Sorrel", text: "The people argued for forty years: who broke the bell? At last the girl — now an old woman — went up the tower. She chose a new, third name. The bell rang once, very clear. And the arguing stopped.", voiceHint: 'young' },
      { speaker: "Elara", text: "And what was the name?", voiceHint: 'low' },
      { speaker: "Sorrel", text: "Nobody remembers. And that, my friends, is the important part.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "gist", prompt: "What is the story about?", options: ["A bell and a girl with two names","A big storm in a town","A fight between two towns","A lost bell-ringer"], answer: 0, explanation: "It is “the story of the bell with two names”." },
      { skill: "sequence", prompt: "What happened to the bell after one year?", options: ["It broke","It rang only “Maren”","It went to another town","It rang a new name"], answer: 0, explanation: "“It rang both names for a year. Then … it broke in the middle.”" },
      { skill: "inference", prompt: "Sorrel says, “Nobody remembers. And that is the important part.” What does Sorrel mean?", options: ["The girl’s choice was important, not the name","Sorrel forgot the end of the story","The name was very long","The old woman did not choose a name"], answer: 0, explanation: "The arguing stopped because she chose. Which name she chose does not matter." },
      { skill: "vocabulary", prompt: "“Two families said, ‘She is our child.’” This means each family…", options: ["wanted the girl","lost the girl","did not like the girl","gave the girl away"], answer: 0, explanation: "Both families said the girl belonged to them." },
    ] },
    },
    'C1': {
      narrativeFrame: "By the fire, Sorrel Vane sets the dice aside and lifts a hand for quiet. The room obliges.",
      instructions: "Listen to the tale, then answer the questions.",
      audio: { title: "The Bell That Kept Two Names", lines: [
      { speaker: "Sorrel", text: "Gather round, friends — a brief one tonight, you have my word. This is the tale of the bell that kept two names.", voiceHint: 'young' },
      { speaker: "Elara", text: "Not that one again, Sorrel. You’ll put the guests off their supper.", voiceHint: 'low' },
      { speaker: "Sorrel", text: "A good guest relishes a little dread, Elara. Once, in a town not unlike this one, a girl was born on the night of a great storm, and two families laid claim to her.", voiceHint: 'young' },
      { speaker: "Sorrel", text: "One family named her Maren; the other, Wyn. The bell in the tower was charged with ringing her name at the naming feast — but which?", voiceHint: 'young' },
      { speaker: "Sorrel", text: "It rang Maren for the one and Wyn for the other, and for a year it managed both. Then, one winter morning, it split clean down the middle and never sounded again.", voiceHint: 'young' },
      { speaker: "Sorrel", text: "The town spent forty years quarrelling over who had broken it. In the end the girl herself — an old woman by then — climbed the tower and chose a third name entirely. The bell rang once, clear as ice, and the quarrelling ceased.", voiceHint: 'young' },
      { speaker: "Elara", text: "And the name?", voiceHint: 'low' },
      { speaker: "Sorrel", text: "Nobody remembers. Which, my friends, is rather the point.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "gist", prompt: "What is the central concern of the tale?", options: ["Whether one bell can hold a contested identity — and who should settle it","How a storm reshaped a town’s families","The cost of repairing a cracked bell","A rivalry between two bell-ringers"], answer: 0, explanation: "Two names, one bell, and a quarrel settled only by the person named." },
      { skill: "detail", prompt: "What finally ended the town’s quarrel?", options: ["The woman choosing a third name herself","The bell being recast","The death of the last witness","A ruling by the town council"], answer: 0, explanation: "“The girl herself … chose a third name entirely … and the quarrelling ceased.”" },
      { skill: "inference", prompt: "What does Sorrel’s closing line imply?", options: ["That the act of choosing mattered more than the name chosen","That the story is invented","That the town erased the name deliberately","That the bell rang the wrong name"], answer: 0, explanation: "“Nobody remembers. Which … is rather the point.”" },
      { skill: "vocabulary in context", prompt: "“Two families laid claim to her” most nearly means that they…", options: ["insisted she was theirs","accused her of something","searched for her","paid for her upbringing"], answer: 0, explanation: "To lay claim to something is to say it belongs to you." },
    ] },
    },
  },
  ls_lecture: {
    'A1-A2': {
      narrativeFrame: "Some people come into Fenn’s workshop. Fenn stops working and talks to them about bells.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "How a Bell Learns to Sing", lines: [
      { speaker: "Fenn", text: "OK. You are in my workshop, so you can learn something. First, we make a mould — a shape for the bell. We make it from clay and dry it by the fire for some days.", voiceHint: 'low' },
      { speaker: "Fenn", text: "Then the metal. A bell is four parts copper and one part tin. More tin: the bell is louder, but it breaks easily. Less tin: the bell is strong, but it sounds like a cooking pot.", voiceHint: 'low' },
      { speaker: "Fenn", text: "We put in all the hot metal at one time. Then we wait. A big bell needs one week to get cold. If you go too fast, it breaks in the first winter.", voiceHint: 'low' },
      { speaker: "Fenn", text: "When the bell is cold, we take it out and make the sound right. People are surprised: we do this inside the bell. We take thin pieces of metal from the inside.", voiceHint: 'low' },
      { speaker: "Fenn", text: "Every bell has more than one note. First you hear the strike note. Under it there is the hum note. It is lower and quieter, and it is the last sound you hear.", voiceHint: 'low' },
      { speaker: "Fenn", text: "And the Concord bells have something more in the metal — a grey line. It is not copper and not tin. Nobody tells me what it is. I want to find out.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "main topic", prompt: "What does Fenn talk about?", options: ["How people make a bell","Why the bells stopped","How to fix a broken bell","A bell-maker’s family"], answer: 0, explanation: "He goes step by step: mould, metal, cooling, sound." },
      { skill: "sequence", prompt: "What do they do after they put in the hot metal?", options: ["They wait for it to get cold","They make the sound right","They make the mould","They ring the bell"], answer: 0, explanation: "“We put in all the hot metal at one time. Then we wait.”" },
      { skill: "detail", prompt: "Fenn says the hum note “is the last sound you hear”. So the hum note…", options: ["stays the longest","is the loudest","is the first sound","is very high"], answer: 0, explanation: "“It is lower and quieter, and it is the last sound you hear.”" },
      { skill: "speaker attitude", prompt: "How does Fenn feel about the grey line in the metal?", options: ["He wants to know what it is","He is afraid of it","He does not care about it","He put it there himself"], answer: 0, explanation: "“Nobody tells me what it is. I want to find out.”" },
    ] },
    },
    'C1': {
      narrativeFrame: "A pair of smithy apprentices and a curious farmer have drifted into Fenn’s workshop. Fenn sets down his tongs with a sigh and launches into an explanation.",
      instructions: "Listen to the lecture, then answer the questions.",
      audio: { title: "How a Bell Learns to Sing", lines: [
      { speaker: "Fenn", text: "Right. Since you’re all cluttering up my workshop, you may as well learn something. A bell starts life as a mould — clay and loam built up around a core, then dried for days beside the fire.", voiceHint: 'low' },
      { speaker: "Fenn", text: "Then the metal. Bell bronze runs at roughly four parts copper to one of tin. Push the tin up and you gain volume at the cost of brittleness; cut it back and the thing will outlive you but sound like a stockpot.", voiceHint: 'low' },
      { speaker: "Fenn", text: "You pour in a single, unbroken run, and then you wait. A large bell wants a full week to cool. Rush it, and it’ll crack its first winter.", voiceHint: 'low' },
      { speaker: "Fenn", text: "Once it’s cold, you dig it out and tune it — and this is what catches people out: you tune a bell from the inside, shaving fine rings of metal from the inner wall.", voiceHint: 'low' },
      { speaker: "Fenn", text: "No bell has a single note. The strike note is what reaches you first; beneath it sits the hum note — lower, softer, and by far the longest-lived. When everything else has died away, the hum is what remains.", voiceHint: 'low' },
      { speaker: "Fenn", text: "Which brings me to the Concord bells. There’s something else in that metal — a grey seam that is neither copper nor tin. Not one member of the guild will tell me what it is. I fully intend to find out.", voiceHint: 'low' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "main topic", prompt: "What is the lecture chiefly concerned with?", options: ["The making and tuning of a bell","The cause of the bells’ silence","The guild’s rules on bronze","Techniques for mending cracked bells"], answer: 0, explanation: "From mould to tuning, in order." },
      { skill: "detail", prompt: "According to Fenn, what is the consequence of cooling a large bell too quickly?", options: ["It is liable to crack in its first winter","It loses its hum note","It goes out of tune","It sounds like a stockpot"], answer: 0, explanation: "“Rush it, and it’ll crack its first winter.”" },
      { skill: "vocabulary in context", prompt: "“You gain volume at the cost of brittleness.” Here, “at the cost of” means…", options: ["with the disadvantage of","in exchange for money","in order to avoid","regardless of"], answer: 0, explanation: "More tin makes the bell louder, but also more brittle." },
      { skill: "inference", prompt: "What can be inferred about Fenn’s stance on the grey seam?", options: ["He suspects it matters and resents being kept in the dark","He believes it is harmless","He added it to the metal himself","He has given up investigating it"], answer: 0, explanation: "“Not one member of the guild will tell me … I fully intend to find out.”" },
    ] },
    },
  },
  ls_lantern: {
    'A1-A2': {
      narrativeFrame: "Pell and Rowan are next to the stable door. They speak quietly. You stand in the dark and listen.",
      instructions: "Listen. Then answer the questions.",
      audio: { title: "The Lantern Path", lines: [
      { speaker: "Pell", text: "You want to know the lantern path? Then you pay, like everybody. Two coins. And I did not tell you.", voiceHint: 'young' },
      { speaker: "Rowan", text: "I am not leaving, Pell. I am asking for a friend.", voiceHint: 'high' },
      { speaker: "Pell", text: "Everybody asks for a friend. OK. Look for a lantern drawn in chalk on a back gate. That means the house is safe. Walk from gate to gate after the lamplighter finishes. The last gate is next to the woods.", voiceHint: 'young' },
      { speaker: "Rowan", text: "And after the woods?", voiceHint: 'high' },
      { speaker: "Pell", text: "After the woods, somebody finds you. That is how it works. Oh — and do not carry anything with your name on it. No letters, no papers.", voiceHint: 'young' },
      { speaker: "Rowan", text: "Why not?", voiceHint: 'high' },
      { speaker: "Pell", text: "Because if the soldiers stop you, they can write your name on a list. No name, no list. Two coins, please.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "purpose", prompt: "Why does Rowan talk to Pell?", options: ["He wants to know about the lantern path","He wants to buy a lantern","He wants to find the soldiers","He wants Pell to leave the village"], answer: 0, explanation: "“You want to know the lantern path?”" },
      { skill: "detail", prompt: "What does a chalk lantern on a back gate mean?", options: ["The house is safe","The lamplighter is coming","Soldiers are near","The woods are closed"], answer: 0, explanation: "“Look for a lantern drawn in chalk on a back gate. That means the house is safe.”" },
      { skill: "inference", prompt: "Pell says, “Everybody asks for a friend.” What does Pell think?", options: ["Rowan is really asking for himself","Rowan has a lot of friends","Rowan is very kind","Rowan wants two coins"], answer: 0, explanation: "People who say “for a friend” are often asking for themselves." },
      { skill: "idiom", prompt: "Pell says, “I did not tell you.” He means:", options: ["Do not say that I told you","I forgot to tell you","I will tell you later","You did not listen to me"], answer: 0, explanation: "Pell does not want anybody to know where the information came from." },
    ] },
    },
    'C1': {
      narrativeFrame: "By the stable door at the end of the alley, Pell and Rowan are deep in a low-voiced exchange. You keep to the shadows.",
      instructions: "Listen to the exchange, then answer the questions.",
      audio: { title: "The Lantern Path", lines: [
      { speaker: "Pell", text: "You want the lantern path, you pay the going rate like anyone else. Two coppers — and you never heard it from me.", voiceHint: 'young' },
      { speaker: "Rowan", text: "I’m not going anywhere, Pell. I’m asking on someone else’s behalf.", voiceHint: 'high' },
      { speaker: "Pell", text: "Funny, that’s what they all say. Fine. A lantern chalked on a back gate marks a safe house. Once the lamplighter’s done his round, you work your way from gate to gate; the last one sits right on the edge of the woods.", voiceHint: 'young' },
      { speaker: "Rowan", text: "And beyond the woods?", voiceHint: 'high' },
      { speaker: "Pell", text: "Beyond the woods, somebody finds you. That’s the arrangement. Oh — and carry nothing with your name on it. No letters, no papers, not so much as a monogrammed handkerchief.", voiceHint: 'young' },
      { speaker: "Rowan", text: "Whatever for?", voiceHint: 'high' },
      { speaker: "Pell", text: "Because if the soldiers stop you, a name’s the one thing they can put on a list. No name, no list. Two coppers, if you please.", voiceHint: 'young' },
    ] },
      body: { type: 'listening', questions: [
      { skill: "purpose", prompt: "What is the main purpose of the exchange?", options: ["Rowan obtaining directions for the lantern path","Pell recruiting Rowan as an informant","Rowan haggling over the price of a safe house","Pell warning Rowan about the soldiers’ plans"], answer: 0, explanation: "Rowan asks; Pell explains the route — for a fee." },
      { skill: "detail", prompt: "According to Pell, what marks a safe house?", options: ["A lantern chalked on a back gate","A lamplighter at the door","A monogram on the doorframe","A light at the edge of the woods"], answer: 0, explanation: "“A lantern chalked on a back gate marks a safe house.”" },
      { skill: "inference", prompt: "What does Pell’s “Funny, that’s what they all say” convey?", options: ["Scepticism that Rowan is asking for someone else","Amusement at Rowan’s choice of words","Surprise that so many people are leaving","Irritation at being interrupted"], answer: 0, explanation: "Pell has heard “on someone else’s behalf” too often to believe it." },
      { skill: "idiom in context", prompt: "“You never heard it from me” is a way of saying…", options: ["keep my name out of it","I am not sure it is true","listen more carefully","I have already told you this"], answer: 0, explanation: "Pell wants deniability." },
    ] },
    },
  },
};
