import React, { useState } from 'react';
import { useGame, adventureOf } from '../../stores/game';
import type { DocumentDef } from '../../types';

/** Renders text, turning [[word]] into a clickable glossary entry when glossary help is on. */
export function RichText({ text }: { text: string }) {
  const g = useGame((s) => s.game);
  const teacher = useGame((s) => s.teacher);
  const glossary = adventureOf(g).glossary;
  const marginNotes = g?.character.specialAbilities.some((a) => a.name === 'Margin Notes');
  const on = teacher.glossary || marginNotes;
  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = /^\[\[([^\]]+)\]\]$/.exec(p);
        if (!m) return <React.Fragment key={i}>{p}</React.Fragment>;
        const word = m[1];
        const def = glossary[word.toLowerCase()];
        return on && def ? <Gloss key={i} word={word} def={def} /> : <React.Fragment key={i}>{word}</React.Fragment>;
      })}
    </>
  );
}

function Gloss({ word, def }: { word: string; def: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="gloss-wrap">
      <button type="button" className="gloss" aria-expanded={open} onClick={() => setOpen((o) => !o)} onBlur={() => setOpen(false)}>{word}</button>
      {open && <span role="tooltip" className="gloss-pop"><b>{word}</b> — {def}</span>}
    </span>
  );
}

export function DocumentView({ doc }: { doc: DocumentDef }) {
  return (
    <article className={`document doc-${doc.kind}`} aria-label={doc.title}>
      <header>
        <h3>{doc.title}</h3>
        {doc.from && <p className="doc-from">{doc.from}</p>}
      </header>
      {doc.body.map((p, i) => <p key={i}><RichText text={p} /></p>)}
    </article>
  );
}
