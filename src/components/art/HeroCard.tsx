import React from 'react';
import type { CharacterDef } from '../../types';
import { CHARACTERS } from '../../content';

/** A hero's card art, shown as a still picture. */
export function HeroCard({ src, label, size = 300 }: { src: string; label: string; size?: number }) {
  return (
    <figure className="hero-card" style={{ width: size }} aria-label={label}>
      <img src={src} alt="" draggable={false} />
    </figure>
  );
}

/**
 * Saved games keep a copy of the hero they started with. Show the current
 * art for a built-in hero, so updated portraits reach existing saves too.
 */
export function heroArt(c: CharacterDef): CharacterDef {
  const cur = CHARACTERS.find((x) => x.id === c.id);
  return cur ? { ...c, portrait: cur.portrait, card: cur.card, portraitFocus: cur.portraitFocus } : c;
}
