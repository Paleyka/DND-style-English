import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useGame } from '../../stores/game';
import { audio } from '../../utils/audio';
import type { AudioLine } from '../../types';
import { arrangeOptions, optionId } from '../../engine/levels';

type Q = { prompt: string; options: string[]; answer: number | number[]; fixedOrder?: boolean };

/**
 * Multiple-choice list shared by every challenge type.
 * · The display order comes from arrangeOptions(questions, seed): balanced key positions, stable for
 *   a given seed (so a reload shows the same order), meaningful orders kept.
 * · Picks are stable option ids (derived from the option text), never positions or letters.
 */
export function ChoiceList({ qs, seed, picks, onPick, eliminated = {}, name, multi }: {
  qs: Q[]; seed: number; picks: (string | string[] | null)[]; onPick: (qi: number, id: string) => void;
  eliminated?: Record<number, string[]>; name: string; multi?: boolean;
}) {
  const order = useMemo(() => arrangeOptions(qs, seed), [qs, seed]);
  return (
    <div className="q-list">{qs.map((q, qi) => {
      const isMulti = multi ?? Array.isArray(q.answer);
      return (
        <fieldset key={qi} className="q">
          <legend><span className="qn">{qi + 1}</span> {q.prompt}{isMulti && <em className="muted"> (choose all that apply)</em>}</legend>
          <div className="opts">{order[qi].map((oi, pos) => {
            const id = optionId(q.options[oi]);
            const letter = String.fromCharCode(65 + pos);
            if (eliminated[qi]?.includes(id)) return <span key={id} className="opt out" aria-disabled="true"><span><b className="opt-letter">{letter}.</b> {q.options[oi]}</span> <em className="out-tag">ruled out</em></span>;
            const p = picks[qi];
            const checked = Array.isArray(p) ? p.includes(id) : p === id;
            return (
              <label key={id} className={`opt ${checked ? 'on' : ''}`} data-option-id={id}>
                <input type={isMulti ? 'checkbox' : 'radio'} name={`${name}-${qi}`} checked={checked} onChange={() => onPick(qi, id)} />
                <span><b className="opt-letter">{letter}.</b> {q.options[oi]}</span>
              </label>
            );
          })}</div>
        </fieldset>
      );
    })}</div>
  );
}

/**
 * Listening is switched off in this version: the conversation is printed instead of played.
 * Lines that already have a recorded voice can be played: one by one, or all in order. Their text is
 * folded away until the student chooses to peek; lines not yet recorded stay printed.
 */
export function Transcript({ title, lines }: { title: string; lines: AudioLine[] }) {
  const voice = useGame((s) => s.settings.voice);
  const recorded = lines.filter((l) => l.src).length;
  const [active, setActive] = useState<number | null>(null);
  const [queue, setQueue] = useState<number[]>([]);
  const [peek, setPeek] = useState(false);
  const [played, setPlayed] = useState(false);
  const el = useRef<HTMLAudioElement | null>(null);
  const stop = () => { el.current?.pause(); el.current = null; setActive(null); setQueue([]); audio.setDuck(false); };
  useEffect(() => () => { el.current?.pause(); audio.setDuck(false); }, []);
  const playFrom = (order: number[]) => {
    el.current?.pause();
    const [i, ...rest] = order;
    if (i === undefined) { stop(); return; }
    const a = new Audio(lines[i].src!);
    a.volume = Math.max(0, Math.min(1, voice));
    a.onended = () => playFrom(rest);
    a.onerror = () => playFrom(rest);
    el.current = a; setActive(i); setQueue(rest); setPlayed(true); audio.setDuck(true);
    a.play().catch(() => stop());
  };
  const all = lines.map((l, i) => (l.src ? i : -1)).filter((i) => i >= 0);
  // The recorded voices start by themselves when the scene opens (and again if the level changes).
  const voiceKey = all.map((i) => lines[i].src).join('|');
  useEffect(() => {
    if (!voiceKey) return;
    const t = window.setTimeout(() => playFrom(all), 400);
    return () => { window.clearTimeout(t); el.current?.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceKey]);
  return (
    <article className="document doc-scroll transcript" aria-label={title}>
      <header><h3>{title}</h3><p className="doc-from">What you overhear — printed transcript{recorded ? ` · ${recorded} of ${lines.length} lines recorded so far` : ' (listening challenges are switched off in this version)'}</p>
        {recorded > 0 && <div className="rec-bar">
          {active === null
            ? <button className="btn small rec-play" onClick={() => playFrom(all)}>{played ? '↻ Play again' : '▶ Play recorded voices'}</button>
            : <button className="btn small rec-play" onClick={stop}>■ Stop</button>}
          <button className="rec-peek" aria-expanded={peek} onClick={() => setPeek((x) => !x)}>{peek ? 'Hide the text' : 'Peek at the text'}</button>
        </div>}
      </header>
      {lines.map((l, i) => (
        <p key={i} className={active === i ? 'rec-active' : ''}>
          {l.src && <button className="rec-line" aria-label={`Play ${l.speaker}`} onClick={() => (active === i ? stop() : playFrom([i]))}>{active === i ? '■' : '▶'}</button>}
          <b>{l.speaker}:</b> {l.src && !peek ? <span className="rec-hidden">{active === i ? 'speaking…' : 'listen'}</span> : l.text}
        </p>
      ))}

      {queue.length > 0 && <span className="sr-only">Playing</span>}
    </article>
  );
}

export const togglePick = (cur: string | string[] | null, id: string, multi: boolean): string | string[] => {
  if (!multi) return id;
  const a = Array.isArray(cur) ? cur : [];
  return a.includes(id) ? a.filter((x) => x !== id) : [...a, id];
};

export const keyText = (q: Q) => (Array.isArray(q.answer) ? q.answer.map((a) => q.options[a]).join('; ') : q.options[q.answer]);
export type { Q as ChoiceQuestion };
export const Spacer = () => <React.Fragment />;
