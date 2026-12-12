import React, { useEffect, useState } from 'react';
import { useGame, adventureOf, type Panel } from '../stores/game';
import { NodeView } from '../components/adventure/NodeView';
import { CharacterPanel, WorldPanel, CharacterSheet, Spellbook, Bars } from '../components/character/CharacterPanels';
import { InventoryView, ShopView, CraftView, LootReveal } from '../components/character/Inventory';
import { PeopleView } from '../components/journal/Journal';
import { formatClock, phaseLabel, hoursUntil } from '../engine/world';
import { Journal } from '../components/journal/Journal';
import { WorldMap } from '../components/map/WorldMap';
import { DiceRoller, ProbabilityCalculator } from '../components/dice/DiceRoller';
import { localize } from '../engine/narrative';
import { LevelSelector } from '../components/ui/LevelSelector';

const PANEL_TITLES: Record<Exclude<Panel, null>, string> = {
  sheet: 'Character sheet', map: 'Map of Ashenmoor', journal: 'Journal', inventory: 'Inventory', spellbook: 'Spellbook', dice: 'Dice tray', shop: 'Trader', craft: 'Workbench', people: 'People you have met',
};

export function PanelModal() {
  const st = useGame();
  const p = st.panel;
  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') st.openPanel(null); };
    window.addEventListener('keydown', k);
    document.getElementById('panel-title')?.focus();
    return () => window.removeEventListener('keydown', k);
  }, [p]);
  if (!p || !st.game) return null;
  return (
    <div className="modal-back" onClick={(e) => e.target === e.currentTarget && st.openPanel(null)}>
      <div className="modal drawer" role="dialog" aria-modal="true" aria-labelledby="panel-title">
        <header className="modal-head">
          <h2 id="panel-title" tabIndex={-1}>{PANEL_TITLES[p]}</h2>
          <button className="icon-btn close" aria-label="Close" onClick={() => st.openPanel(null)}>✕</button>
        </header>
        <div className="modal-body">
          {p === 'sheet' && <CharacterSheet />}
          {p === 'map' && <WorldMap />}
          {p === 'journal' && <Journal />}
          {p === 'inventory' && <InventoryView />}
          {p === 'spellbook' && <Spellbook />}
          {p === 'shop' && <ShopView />}
          {p === 'craft' && <CraftView />}
          {p === 'people' && <PeopleView />}
          {p === 'dice' && <><DiceRoller /><ProbabilityCalculator /></>}
        </div>
      </div>
    </div>
  );
}

function ChapterCard() {
  const st = useGame();
  const g = st.game!;
  const ch = adventureOf(g).chapters.find((c) => c.number === st.chapterCard);
  useEffect(() => {
    if (!ch) return;
    const t = setTimeout(st.dismissChapterCard, st.settings.reducedMotion ? 6000 : 4500);
    return () => clearTimeout(t);
  }, [ch?.number]);
  if (!ch) return null;
  return (
    <div className="chapter-card" role="dialog" aria-label={`Chapter ${ch.number}`} onClick={st.dismissChapterCard}>
      <p className="story-loc">Chapter {['I', 'II', 'III', 'IV', 'V'][ch.number - 1]}</p>
      <h2>{ch.title}</h2>
      <p>{ch.summary}</p>
      <button className="btn" onClick={st.dismissChapterCard} autoFocus>Begin</button>
    </div>
  );
}

function Fallen() {
  const st = useGame();
  if (!st.fallen) return null;
  return (
    <div className="modal-back" role="alertdialog" aria-modal="true" aria-labelledby="fall-t">
      <div className="modal small fallen">
        <h2 id="fall-t">You fall…</h2>
        <p>The world goes grey. When you open your eyes, friendly hands have carried you back to the last safe place. You have lost a little gold and some supplies, but everything you have learned stays with you.</p>
        <button className="btn primary" autoFocus onClick={st.acknowledgeFall}>Rise again</button>
      </div>
    </div>
  );
}

export function Toasts() {
  const toasts = useGame((s) => s.toasts);
  const dismiss = useGame((s) => s.dismissToast);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => <button key={t.id} className={`toast ${t.tone}`} onClick={() => dismiss(t.id)}>{localize(t.text)}</button>)}
    </div>
  );
}

function Clock() {
  const g = useGame((s) => s.game)!;
  const adv = adventureOf(g);
  const left = adv.deadline ? hoursUntil(g.clock, adv.deadline.hour) : null;
  const urgent = left !== null && left <= 12;
  return (
    <div className={`clock-chip ph-${phaseLabel(g.clock).toLowerCase()} ${urgent ? 'urgent' : ''}`} title={adv.deadline ? `${adv.deadline.label}: ${left! > 0 ? `${left} hours left` : 'the hour has come'}` : undefined} aria-label={`World time ${formatClock(g.clock)}${left !== null ? `, ${Math.max(0, left)} hours until ${adv.deadline!.label}` : ''}`}>
      <span className="clock-t">{formatClock(g.clock)}</span>
      {left !== null && <span className="clock-left">{left > 0 ? `${left} h left` : 'now'}</span>}
    </div>
  );
}

type MobileTab = 'story' | 'character' | 'journal' | 'inventory' | 'map';

export function GameScreen() {
  const st = useGame();
  const g = st.game;
  const [tab, setTab] = useState<MobileTab>('story');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  useEffect(() => { setTab('story'); }, [g?.nodeId]);
  if (!g) return null;
  const pendingN = g.pending.filter((p) => p.teacherScore === undefined).length;
  return (
    <div className={`game ${leftOpen ? '' : 'no-left'} ${rightOpen ? '' : 'no-right'}`}>
      <header className="topbar">
        <button className="brand" onClick={() => st.go('title')} title="Title screen">The Hollow Crown</button>
        <div className="top-bars"><Bars /></div>
        <Clock />
        <div className="top-level" title="English level: changes the story text now and challenges from the next one"><LevelSelector compact note={false} /></div>
        <nav className="top-actions" aria-label="Game menu">
          <button className="icon-btn" onClick={st.saveManual} title="Save">Save</button>
          <button className="icon-btn" onClick={() => st.openPanel('map')} title="Map">Map</button>
          <button className="icon-btn" onClick={() => st.openPanel('journal')} title="Journal">Journal</button>
          <button className="icon-btn" onClick={() => st.openPanel('inventory')} title="Inventory">Bag</button>
          <button className="icon-btn" onClick={() => st.openPanel('spellbook')} title="Spellbook">Spells</button>
          <button className="icon-btn" onClick={() => st.openPanel('dice')} title="Dice">Dice</button>
          <button className="icon-btn" onClick={() => st.go('report')} title="Reports">Report</button>
          <button className="icon-btn" onClick={() => st.go('howto')} title="How to play">Rules</button>
          <button className="icon-btn" onClick={() => st.go('settings')} title="Settings">Settings</button>
          <button className="icon-btn" onClick={() => st.go('teacher')} title="Teacher panel">Teacher{pendingN ? ` (${pendingN})` : ''}</button>
        </nav>
      </header>
      <div className="layout">
        <div className={`col-left ${tab === 'character' ? 'm-show' : ''}`}>
          <button className="collapse" onClick={() => setLeftOpen(!leftOpen)} aria-expanded={leftOpen} aria-label={leftOpen ? 'Hide character panel' : 'Show character panel'}>{leftOpen ? '‹' : '›'}</button>
          {leftOpen && <CharacterPanel />}
        </div>
        <main className={`col-main ${tab === 'story' ? 'm-show' : ''}`} id="main">
          <NodeView />
        </main>
        <div className={`col-right ${tab === 'journal' ? 'm-show' : ''}`}>
          <button className="collapse" onClick={() => setRightOpen(!rightOpen)} aria-expanded={rightOpen} aria-label={rightOpen ? 'Hide journal panel' : 'Show journal panel'}>{rightOpen ? '›' : '‹'}</button>
          {rightOpen && <WorldPanel />}
        </div>
        <div className={`col-mobile ${tab === 'inventory' ? 'm-show' : ''}`}>{tab === 'inventory' && <section className="panel"><h2>Inventory</h2><InventoryView /></section>}</div>
        <div className={`col-mobile ${tab === 'map' ? 'm-show' : ''}`}>{tab === 'map' && <section className="panel"><h2>Map</h2><WorldMap /></section>}</div>
      </div>
      <nav className="mobile-tabs" aria-label="Sections">
        {([['story', 'Story'], ['character', 'Character'], ['journal', 'Journal'], ['inventory', 'Inventory'], ['map', 'Map']] as [MobileTab, string][]).map(([k, l]) => (
          <button key={k} className={tab === k ? 'on' : ''} aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>
        ))}
      </nav>
      <PanelModal />
      {st.chapterCard && <ChapterCard />}
      <Fallen />
      {!st.chapterCard && !st.fallen && <LootReveal />}
    </div>
  );
}
