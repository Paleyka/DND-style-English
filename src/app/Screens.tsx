import React, { useState } from 'react';
import { useGame, adventureOf, allCharacters } from '../stores/game';
import { SceneArt } from '../components/art/SceneArt';
import { Portrait, seedOf } from '../components/art/Portrait';
import { ABILITY_INFO, abilityModifier, fmtMod } from '../engine/abilities';
import { ABILITY_KEYS, type CharacterDef } from '../types';
import { DEFAULT_ADVENTURE, ITEMS, SPELLS, ENEMIES } from '../content';
import { ItemIcon } from '../components/art/ItemIcon';
import { audio } from '../utils/audio';
import { readStore } from '../engine/save';
import { evalCond } from '../engine/checks';

export function TitleScreen() {
  const st = useGame();
  const begin = (fn: () => void) => { audio.ensure(); audio.apply(st.settings); audio.startMusic(); audio.setBed('title'); fn(); };
  const store = readStore();
  return (
    <main className="title-screen">
      <SceneArt scene="title" className="title-art" label="A spiked iron crown rests on a stone altar among candles, scrolls and old books in a dark, misty hall" />
      <div className="title-card">
        <h1>The Curse of the Hollow Crown</h1>
        <p className="subtitle">An English Language Adventure</p>
        <p className="lede">Enter a kingdom where words are weapons, knowledge unlocks ancient secrets, and every decision may change your fate.</p>
        <nav className="menu" aria-label="Main menu">
          <button className="btn primary big" onClick={() => begin(() => st.go('intro'))}>Begin Adventure</button>
          <button className="btn big" disabled={!st.game || !!st.game.ending} onClick={() => begin(st.continueGame)}>Continue Journey{st.game && !st.game.ending ? ` — ${st.game.character.name}, ch. ${st.game.chapter}` : ''}</button>
          <button className="btn" onClick={() => st.go('compendium')}>Character Compendium</button>
          <button className="btn" onClick={() => st.go('howto')}>How to Play</button>
          <button className="btn" onClick={() => st.go('settings')}>Settings</button>
          <div className="row gap wrap">
            {store.completed.length > 0 && <button className="btn ghost small" onClick={() => st.go('archive')}>Completed adventures ({store.completed.length})</button>}
            <button className="btn ghost small" onClick={() => st.go('dice')}>Dice & probability</button>
            <button className="btn ghost small" onClick={() => st.go('teacher')}>Teacher & Game Master</button>
          </div>
        </nav>
        <p className="fine">An original adventure inspired by classic tabletop d20 games. Not affiliated with or endorsed by Dungeons &amp; Dragons or Wizards of the Coast. Scene artwork supplied by the project owner; the remaining illustrations are placeholders drawn in code.</p>
      </div>
    </main>
  );
}

export function IntroScreen() {
  const go = useGame((s) => s.go);
  return (
    <main className="page-screen intro">
      <SceneArt scene="village" className="banner" label="Blackhollow village at night, its clock stopped" />
      <div className="prose-col">
        <h1>Three nights ago, the bells of Ashenmoor stopped ringing.</h1>
        <p>Since then, villagers have disappeared from their beds. Travellers speak of lights moving in the forest — slow lights, in a line, like a procession. And a letter has begun to travel from hand to hand, warning anyone who will listen: <em>do not allow the king to wear the crown.</em></p>
        <p>You are a traveller who has come to Blackhollow, the last village before the Whispering Woods. You will need more than a sword here. In Ashenmoor, <strong>English is your skill. The dice determine your fate. Your choices shape the story.</strong></p>
        <ul className="pillars">
          <li><b>Read, listen, reason, write and speak</b> to complete challenges inside the story.</li>
          <li><b>Your answers</b> give you a language bonus before every important roll.</li>
          <li><b>The d20</b> decides what happens in the world — but never whether your English was right.</li>
          <li><b>Failure moves the story forward.</b> You will always be able to finish the adventure.</li>
        </ul>
        <p className="muted small">About 60–90 minutes. Default level B1–B2 (your teacher can change it). Progress saves automatically in this browser.</p>
        <div className="row gap"><button className="btn ghost" onClick={() => go('title')}>Back</button><button className="btn primary" onClick={() => go('select')}>Choose your character</button></div>
      </div>
    </main>
  );
}

export function CharacterCard({ c, onPick, compact }: { c: CharacterDef; onPick?: () => void; compact?: boolean }) {
  return (
    <article className="char-card">
      <Portrait tint={c.portraitTint} seed={seedOf(c.id)} src={c.portrait} focus={c.portraitFocus} label={c.name} size={compact ? 90 : 130} placeholder={c.placeholder} />
      <h2>{c.name}</h2>
      <p className="muted">{c.characterClass}</p>
      {!compact && <p className="small">{c.biography}</p>}
      <ul className="mini-mods">
        {ABILITY_KEYS.map((k) => <li key={k} className={c.proficiencies.includes(k) ? 'prof' : ''}><span>{ABILITY_INFO[k].short}</span><b>{c.abilities[k]}</b><i>{fmtMod(abilityModifier(c.abilities[k]))}</i></li>)}
      </ul>
      <p className="small">HP {c.hp} · MP {c.mp} · AC {c.ac} · Proficient: {c.proficiencies.map((p) => ABILITY_INFO[p].name).join(', ')}</p>
      {!compact && <p className="small"><b>Special:</b> {c.specialAbilities.map((a) => a.name).join(', ')} · <b>Spells:</b> {c.spells.map((s) => SPELLS[s]?.name).join(', ')}</p>}
      {!compact && <div className="row gap wrap">{c.startingItems.map((i) => ITEMS[i.id] && <span key={i.id} title={ITEMS[i.id].effectText}><ItemIcon icon={ITEMS[i.id].icon} rarity={ITEMS[i.id].rarity} size={34} /></span>)}</div>}
      {onPick && <button className="btn primary" onClick={onPick}>Play as {c.name}</button>}
    </article>
  );
}

export function CharacterSelect() {
  const st = useGame();
  const chars = allCharacters(st.customCharacters);
  const [confirm, setConfirm] = useState<CharacterDef | null>(null);
  const pick = (c: CharacterDef) => { if (st.game && !st.game.ending) setConfirm(c); else st.startAdventure(c); };
  return (
    <main className="page-screen">
      <div className="wide-col">
        <h1>Choose your adventurer</h1>
        <p className="notice">The final characters will be supplied later. These three are <b>clearly labelled placeholders</b> with genuinely different play styles: a reader, a talker and a stubborn defender. Teachers can add characters from the Teacher panel.</p>
        <div className="char-grid">{chars.map((c) => <CharacterCard key={c.id} c={c} onPick={() => pick(c)} />)}</div>
        <button className="btn ghost" onClick={() => st.go('intro')}>Back</button>
      </div>
      {confirm && (
        <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="cf-t">
          <div className="modal small">
            <h2 id="cf-t">Start a new adventure?</h2>
            <p>This replaces your current journey with {st.game?.character.name}. Use Settings → Export first if you want to keep it.</p>
            <div className="row gap"><button className="btn ghost" onClick={() => setConfirm(null)}>Cancel</button><button className="btn primary" onClick={() => { st.startAdventure(confirm); setConfirm(null); }}>Start new adventure</button></div>
          </div>
        </div>
      )}
    </main>
  );
}

export function HowToPlay() {
  const go = useGame((s) => s.go);
  const back = useGame((s) => (s.game && !s.game.ending ? 'game' : 'title'));
  return (
    <main className="page-screen">
      <div className="prose-col">
        <h1>How to play</h1>
        <h2>The core check</h2>
        <p className="formula">Check total = d20 + ability modifier + proficiency bonus + language performance bonus + item bonuses + situational modifiers</p>
        <p>If the total is equal to or higher than the Difficulty Class (DC), you succeed. Before every ordinary roll you see the ability, the DC, every modifier and your exact chance of success.</p>
        <table className="rules"><thead><tr><th className="num">DC</th><th>Difficulty</th></tr></thead><tbody>{[[5, 'Trivial'], [10, 'Easy'], [12, 'Moderate'], [15, 'Challenging'], [18, 'Difficult'], [20, 'Very difficult'], [25, 'Exceptional'], [30, 'Legendary']].map(([d, l]) => <tr key={d}><td className="num">{d}</td><td>{l}</td></tr>)}</tbody></table>
        <h2>Language performance bonus</h2>
        <p>Most important checks start with an English challenge that belongs to the story. Your accuracy becomes a bonus: 0–49% → +0, 50–74% → +2, 75–99% → +4, 100% → +5 (your teacher may adjust this). A perfect answer also earns Inspiration.</p>
        <p>The DC is how hard the action is <i>in the story</i>. How hard the English is depends on the level your teacher selects. A harder DC never means harder English.</p>
        <h2>Ability scores</h2>
        <p>Eight language abilities replace the classic six: Reading, Listening, Inferencing, Vocabulary, Grammar, Understanding, Writing and Speaking. Modifier = floor((score − 10) ÷ 2). These belong to your <i>character</i>; they are not a test of your real English.</p>
        <h2>Advantage and disadvantage</h2>
        <p>Advantage: roll two d20 and keep the higher. Disadvantage: roll two and keep the lower. Having both cancels them. Several sources never give extra dice. You never get disadvantage for having a lower English level, and a wrong answer is never punished twice.</p>
        <h2>House rules for natural 20 and natural 1</h2>
        <p>On ordinary checks and saving throws, a natural 20 or natural 1 adds a narrative twist (Inspiration and XP, or a small complication) but does <b>not</b> change the result: only the total counts. A natural 20 never makes a wrong English answer right, and a natural 1 never erases what you have shown you know. In combat attack rolls, a natural 20 always hits and doubles the damage dice; a natural 1 always misses. The probability shown for attacks includes this rule.</p>
        <h2>Saving throws and recovery</h2>
        <p>Saving throws protect you from traps, curses and danger. If you fail, you may take one short Recovery Challenge or accept a temporary condition. There is never more than one compulsory recovery task per encounter.</p>
        <h2>Inspiration</h2>
        <p>Earn it with perfect answers, natural 20s, careful exploration or teacher awards (maximum 3). Spend one to reroll the kept die of a failed check.</p>
        <h2>Combat</h2>
        <p>Every action — Attack, Cast Spell, Defend, Use Item, Persuade, Investigate, Escape — uses a short English challenge, then a roll against the foe’s Armour Class or a DC. Watch for warnings (⚠): the enemy is preparing a powerful attack, and Defend halves the damage.</p>
        <h2>Falling, resting and saving</h2>
        <p>At 0 HP you are rescued and return to the last safe place; your English progress is never lost. Rest where the story allows it. The game saves automatically; you can also save manually and export your save as a file.</p>
        <h2>Two kinds of progress</h2>
        <p>Adventure XP comes from quests, discoveries and decisions. Language mastery comes only from your answers — never from lucky dice.</p>
        <button className="btn primary" onClick={() => go(back)}>Back</button>
      </div>
    </main>
  );
}

export function SettingsScreen() {
  const st = useGame();
  const s = st.settings;
  const [importText, setImportText] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [exported, setExported] = useState('');
  const set = (p: Partial<typeof s>) => { st.setSettings(p); audio.apply({ ...s, ...p }); };
  const download = () => {
    const txt = st.exportSave();
    setExported(txt);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(exported || st.exportSave()); st.toast('Save copied to clipboard.', 'good'); } catch { st.toast('Copy failed — select the text and copy it manually.', 'bad'); } };
  const fromFile = (f: File | undefined) => { if (!f) return; f.text().then((t) => setErrors(st.importSave(t))); };
  return (
    <main className="page-screen">
      <div className="prose-col">
        <h1>Settings</h1>
        <section className="panel">
          <h2>Reading and motion</h2>
          <label className="field">Text size
            <select value={s.textSize} onChange={(e) => set({ textSize: e.target.value as typeof s.textSize })}><option value="m">Standard</option><option value="l">Large</option><option value="xl">Extra large</option></select>
          </label>
          <label className="toggle"><input type="checkbox" checked={s.reducedMotion} onChange={(e) => set({ reducedMotion: e.target.checked })} /><span>Reduce motion (fog, embers, dice tumbling)</span></label>
          <label className="toggle"><input type="checkbox" checked={s.skipDice} onChange={(e) => set({ skipDice: e.target.checked })} /><span>Skip dice animations (show results instantly)</span></label>
          <label className="toggle"><input type="checkbox" checked={s.unlimitedReplays} onChange={(e) => set({ unlimitedReplays: e.target.checked })} /><span>Unlimited listening replays (accessibility — overrides any replay limit)</span></label>
        </section>
        <section className="panel">
          <h2>Sound</h2>
          <label className="toggle"><input type="checkbox" checked={!s.muted} onChange={(e) => { audio.ensure(); audio.startMusic(); set({ muted: !e.target.checked }); }} /><span>Sound on (background music; ambience and effects are generated in your browser)</span></label>
          {(['music', 'ambience', 'sfx', 'voice'] as const).map((k) => (
            <label key={k} className="field">{k === 'sfx' ? 'Sound effects' : k === 'voice' ? 'Spoken dialogue' : k[0].toUpperCase() + k.slice(1)} <b>{Math.round(s[k] * 100)}%</b>
              <input type="range" min={0} max={1} step={0.05} value={s[k]} onChange={(e) => set({ [k]: +e.target.value } as Partial<typeof s>)} />
            </label>
          ))}
          <label className="field">Speech speed <b>{s.speechRate}×</b><input type="range" min={0.6} max={1.2} step={0.05} value={s.speechRate} onChange={(e) => set({ speechRate: +e.target.value })} /></label>
          <p className="muted small">Background sound is lowered automatically during listening tasks.</p>
        </section>
        <section className="panel">
          <h2>Saving</h2>
          <p className="small">Your game saves automatically after every meaningful change, in this browser only.</p>
          <div className="row gap wrap">
            <button className="btn" disabled={!st.game} onClick={st.saveManual}>Save now</button>
            <button className="btn" onClick={st.loadManual}>Load manual save</button>
            <button className="btn" disabled={!st.game} onClick={download}>Export save (shows text to copy)</button>
            <button className="btn ghost" disabled={!st.game} onClick={copy}>Copy save to clipboard</button>
          </div>
          {exported && <textarea className="mono" rows={4} readOnly value={exported} aria-label="Exported save" />}
          <h3>Import</h3>
          <input type="file" accept="application/json,.json" onChange={(e) => fromFile(e.target.files?.[0])} aria-label="Import a save file" />
          <label className="field">…or paste save text<textarea className="mono" rows={3} value={importText} onChange={(e) => setImportText(e.target.value)} /></label>
          <button className="btn" disabled={!importText.trim()} onClick={() => setErrors(st.importSave(importText))}>Import pasted save</button>
          {errors.length > 0 && <ul className="errors">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
          {st.game && <p><button className="link danger" onClick={st.abandon}>Abandon the current adventure</button></p>}
        </section>
        <button className="btn primary" onClick={() => st.go(st.game && !st.game.ending ? 'game' : 'title')}>Done</button>
      </div>
    </main>
  );
}

export function Compendium() {
  const st = useGame();
  const adv = DEFAULT_ADVENTURE;
  const g = st.game;
  return (
    <main className="page-screen">
      <div className="wide-col">
        <h1>Character Compendium</h1>
        <h2>Adventurers</h2>
        <div className="char-grid">{allCharacters(st.customCharacters).map((c) => <CharacterCard key={c.id} c={c} compact />)}</div>
        <h2>People of Ashenmoor</h2>
        <p className="muted small">Characters appear here once you have met them.</p>
        <ul className="people">
          {Object.values(adv.npcs).map((n) => {
            const met = g?.npcsMet.includes(n.id);
            return <li key={n.id}>{met ? <Portrait tint={n.tint} seed={seedOf(n.id)} src={n.portrait} focus={n.portraitFocus} label={n.name} size={64} /> : <Portrait tint="#333" seed={seedOf(n.id)} label="Unknown" size={64} />}<div><b>{met ? n.name : '???'}</b> <span className="muted small">{met ? n.title : 'Not yet met'}</span>{met && <p className="small">{n.description}</p>}</div></li>;
          })}
        </ul>
        <h2>Foes</h2>
        <ul className="people">{Object.values(ENEMIES).map((e) => { const seen = g?.combatsWon.includes(e.id) || g?.visitedNodes.some((v) => adv.nodes[v]?.combat?.enemy === e.id); return <li key={e.id}><Portrait tint={seen ? e.tint : '#333'} seed={seedOf(e.id)} label={seen ? e.name : 'Unknown'} size={64} /><div><b>{seen ? e.name : '???'}</b>{seen && <p className="small">{e.description} AC {e.ac}, {e.hp} HP.</p>}</div></li>; })}</ul>
        <button className="btn primary" onClick={() => st.go(g && !g.ending ? 'game' : 'title')}>Back</button>
      </div>
    </main>
  );
}

export function EndingScreen() {
  const st = useGame();
  const g = st.game!;
  const adv = adventureOf(g);
  const e = adv.endings[g.ending!];
  React.useEffect(() => { audio.setBed('throne'); if (e?.tone !== 'dark') audio.bell(196); }, [e?.tone]);
  if (!e) return null;
  const extra = (e.variants ?? []).filter((v) => {
    const c = v.when;
    return (!c.flag || g.flags.includes(c.flag)) && (!c.notFlag || !g.flags.includes(c.notFlag));
  }).flatMap((v) => v.text);
  const count = Object.keys(adv.endings).length;
  const epilogues = (adv.epilogues ?? []).map((ep) => {
    const entry = ep.entries.find((x) => evalCond(x.when, g));
    return entry ? { id: ep.id, subject: ep.subject, text: entry.text, portrait: ep.portrait } : null;
  }).filter(Boolean) as { id: string; subject: string; text: string; portrait?: string }[];
  return (
    <main className="page-screen ending">
      <SceneArt scene={e.scene} className="banner tall" label={e.title} />
      <div className="prose-col">
        <p className="story-loc">Ending · {e.tone}</p>
        <h1>{e.title}</h1>
        {[...e.text, ...extra].map((p, i) => <p key={i} className={i === 1 && g.ending === 'bells' ? 'release' : 'prose'}>{p}</p>)}
        {epilogues.length > 0 && (
          <section className="epilogues">
            <h2>Afterwards</h2>
            {epilogues.map((ep) => <div key={ep.id} className="epilogue"><Portrait tint="#6b5a3a" seed={seedOf(ep.id)} src={ep.portrait} label={ep.subject} size={64} /><div><h3>{ep.subject}</h3><p>{ep.text}</p></div></div>)}
          </section>
        )}
        <p className="muted small">This is one of {count} endings. Your earlier discoveries, allies, items, choices and checks all shaped which one you reached.</p>
        <div className="row gap wrap"><button className="btn primary" onClick={() => st.go('report')}>See your reports</button><button className="btn ghost" onClick={() => st.go('title')}>Title screen</button></div>
      </div>
    </main>
  );
}
