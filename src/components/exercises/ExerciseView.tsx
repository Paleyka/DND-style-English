import { exerciseWithOverride } from '../../engine/overrides';
import React, { useMemo, useState } from 'react';
import type { ChallengeResult, ExerciseDef, McqQuestion, GapItem, ErrorItem, MatchPair, RubricCriterion } from '../../types';
import { useGame, adventureOf } from '../../stores/game';
import { buildResult, openResult, resolveVariant, shuffleIndices, wordCount, type Answers } from '../../engine/evaluation';
import { ABILITY_INFO } from '../../engine/abilities';
import { DocumentView } from './RichText';
import { AudioPlayer } from './AudioPlayer';
import { MinigameView } from '../minigames/Minigames';
import { isMinigame } from '../../engine/minigames';

export function ExerciseView({ exerciseId, onSubmit, compact }: { exerciseId: string; onSubmit: (r: ChallengeResult) => void; compact?: boolean }) {
  const g = useGame((s) => s.game)!;
  const teacher = useGame((s) => s.teacher);
  const adv = adventureOf(g);
  const ex = resolveVariant(exerciseWithOverride(adv.exercises[exerciseId], teacher)!, teacher.cefr);
  const [showInstr, setShowInstr] = useState(false);
  const table = teacher.bonusTable;

  return (
    <div className={`exercise ${compact ? 'compact' : ''}`}>
      <header className="ex-head">
        <span className="ability-tag">{ABILITY_INFO[ex.ability].name} challenge</span>
        <span className="muted small">{ex.skillTags.join(' · ')} · level {teacher.cefr}</span>
      </header>
      <p className="frame">{ex.narrativeFrame}</p>
      <button className="link" aria-expanded={showInstr} onClick={() => setShowInstr((v) => !v)}>{showInstr ? 'Hide plain instructions' : 'Show plain instructions'}</button>
      {showInstr && <p className="instructions">{ex.instructions}</p>}
      {ex.documents?.map((d) => adv.documents[d] && <DocumentView key={d} doc={adv.documents[d]} />)}
      <Body ex={ex} chapter={g.chapter} table={table} onSubmit={onSubmit} />
    </div>
  );
}

function Body({ ex, chapter, table, onSubmit }: { ex: ExerciseDef; chapter: number; table: [number, number, number, number]; onSubmit: (r: ChallengeResult) => void }) {
  const [answered, setAnswered] = useState(false);
  const submit = (a: Answers) => { setAnswered(true); onSubmit(buildResult(ex, a, table, chapter)); };
  if (isMinigame(ex.body.type)) return <MinigameView ex={ex} chapter={chapter} table={table} onSubmit={onSubmit} />;
  return (
    <>
      {ex.audio && <AudioPlayer title={ex.audio.title} lines={ex.audio.lines} src={ex.audio.src} answered={answered} />}
      {ex.body.type === 'mcq' && <Mcq qs={ex.body.questions} onSubmit={submit} />}
      {ex.body.type === 'gapfill' && <GapFill items={ex.body.items} onSubmit={submit} />}
      {ex.body.type === 'ordering' && <Ordering items={ex.body.items} seed={ex.id.length * 31} onSubmit={submit} />}
      {ex.body.type === 'matching' && <Matching pairs={ex.body.pairs} onSubmit={submit} />}
      {ex.body.type === 'error' && <ErrorFix items={ex.body.items} onSubmit={submit} />}
      {ex.body.type === 'open' && <OpenTask ex={ex} chapter={chapter} table={table} onSubmit={onSubmit} />}
    </>
  );
}

const Key = ({ children }: { children: React.ReactNode }) => {
  const show = useGame((s) => s.teacher.showAnswerKeys);
  return show ? <span className="answer-key">Answer key: {children}</span> : null;
};

function Mcq({ qs, onSubmit }: { qs: McqQuestion[]; onSubmit: (a: Answers) => void }) {
  const [picks, setPicks] = useState<(number | number[] | null)[]>(qs.map((q) => (Array.isArray(q.answer) ? [] : null)));
  const complete = picks.every((p) => p !== null && (!Array.isArray(p) || p.length > 0));
  return (
    <form className="q-list" onSubmit={(e) => { e.preventDefault(); if (complete) onSubmit({ type: 'mcq', picks }); }}>
      {qs.map((q, qi) => {
        const multi = Array.isArray(q.answer);
        return (
          <fieldset key={qi} className="q">
            <legend><span className="qn">{qi + 1}</span> {q.prompt}{multi && <em className="muted"> (choose all that apply)</em>}</legend>
            <div className="opts">
              {q.options.map((o, oi) => {
                const checked = multi ? (picks[qi] as number[]).includes(oi) : picks[qi] === oi;
                return (
                  <label key={oi} className={`opt ${checked ? 'on' : ''}`}>
                    <input type={multi ? 'checkbox' : 'radio'} name={`q${qi}`} checked={checked}
                      onChange={() => setPicks((p) => p.map((v, i) => i !== qi ? v : multi ? ((v as number[]).includes(oi) ? (v as number[]).filter((x) => x !== oi) : [...(v as number[]), oi]) : oi))} />
                    <span>{o}</span>
                  </label>
                );
              })}
            </div>
            <Key>{Array.isArray(q.answer) ? q.answer.map((a) => q.options[a]).join('; ') : q.options[q.answer]}</Key>
          </fieldset>
        );
      })}
      <button className="btn primary" disabled={!complete}>{complete ? 'Submit answers' : `Answer all ${qs.length} questions`}</button>
    </form>
  );
}

function GapFill({ items, onSubmit }: { items: GapItem[]; onSubmit: (a: Answers) => void }) {
  const hints = useGame((s) => s.teacher.hints);
  const [vals, setVals] = useState<string[]>(items.map(() => ''));
  const complete = vals.every((v) => v.trim());
  return (
    <form className="q-list" onSubmit={(e) => { e.preventDefault(); if (complete) onSubmit({ type: 'gapfill', values: vals }); }}>
      {items.map((it, i) => (
        <div key={i} className="q gap">
          <span className="qn">{i + 1}</span>
          <span>{it.before} </span>
          {it.options ? (
            <select aria-label={`Gap ${i + 1}`} value={vals[i]} onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? e.target.value : x)))}>
              <option value="">— choose —</option>
              {it.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input aria-label={`Gap ${i + 1}`} value={vals[i]} autoComplete="off" spellCheck={false} onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? e.target.value : x)))} />
          )}
          <span> {it.after}</span>
          {hints && it.hint && <p className="hint">Hint: {it.hint}</p>}
          <Key>{it.answers.join(' / ')}</Key>
        </div>
      ))}
      <button className="btn primary" disabled={!complete}>Submit</button>
    </form>
  );
}

function Ordering({ items, seed, onSubmit }: { items: string[]; seed: number; onSubmit: (a: Answers) => void }) {
  const [order, setOrder] = useState<number[]>(() => shuffleIndices(items.length, seed));
  const move = (i: number, d: -1 | 1) => setOrder((o) => { const n = [...o]; const j = i + d; if (j < 0 || j >= n.length) return o; [n[i], n[j]] = [n[j], n[i]]; return n; });
  return (
    <div className="q-list">
      <p className="muted small">Use the arrow buttons to move events. Earliest at the top.</p>
      <ol className="ordering">
        {order.map((idx, i) => (
          <li key={idx}>
            <span className="qn">{i + 1}</span>
            <span className="o-text">{items[idx]}</span>
            <span className="o-btns">
              <button className="icon-btn" aria-label={`Move “${items[idx]}” up`} onClick={() => move(i, -1)} disabled={i === 0}>▲</button>
              <button className="icon-btn" aria-label={`Move “${items[idx]}” down`} onClick={() => move(i, 1)} disabled={i === order.length - 1}>▼</button>
            </span>
          </li>
        ))}
      </ol>
      <Key>{items.map((t, i) => `${i + 1}. ${t}`).join('  ')}</Key>
      <button className="btn primary" onClick={() => onSubmit({ type: 'ordering', order })}>Confirm this order</button>
    </div>
  );
}

function Matching({ pairs, onSubmit }: { pairs: MatchPair[]; onSubmit: (a: Answers) => void }) {
  const rights = useMemo(() => shuffleIndices(pairs.length, 17), [pairs.length]);
  const [picks, setPicks] = useState<(number | null)[]>(pairs.map(() => null));
  const complete = picks.every((p) => p !== null);
  return (
    <form className="q-list" onSubmit={(e) => { e.preventDefault(); if (complete) onSubmit({ type: 'matching', picks }); }}>
      {pairs.map((p, i) => (
        <label key={i} className="q match">
          <span>{p.left}</span>
          <select value={picks[i] ?? ''} onChange={(e) => setPicks((v) => v.map((x, j) => (j === i ? (e.target.value === '' ? null : +e.target.value) : x)))}>
            <option value="">— choose —</option>
            {rights.map((r) => <option key={r} value={r}>{pairs[r].right}</option>)}
          </select>
        </label>
      ))}
      <button className="btn primary" disabled={!complete}>Submit</button>
    </form>
  );
}

function ErrorFix({ items, onSubmit }: { items: ErrorItem[]; onSubmit: (a: Answers) => void }) {
  const [picks, setPicks] = useState(items.map(() => ({ index: null as number | null, text: '' })));
  const complete = picks.every((p) => p.index !== null && p.text.trim());
  return (
    <form className="q-list" onSubmit={(e) => { e.preventDefault(); if (complete) onSubmit({ type: 'error', picks }); }}>
      {items.map((it, i) => (
        <div key={i} className="q err">
          <span className="qn">{i + 1}</span>
          <div className="tokens" role="group" aria-label={`Sentence ${i + 1}: choose the wrong word`}>
            {it.sentence.split(' ').map((t, ti) => (
              <button type="button" key={ti} className={`token ${picks[i].index === ti ? 'on' : ''}`} aria-pressed={picks[i].index === ti}
                onClick={() => setPicks((p) => p.map((x, j) => (j === i ? { ...x, index: ti } : x)))}>{t}</button>
            ))}
          </div>
          {picks[i].index !== null && (
            <label className="field inline">Correct form of “{it.sentence.split(' ')[picks[i].index!]}”:
              <input value={picks[i].text} autoComplete="off" spellCheck={false} onChange={(e) => setPicks((p) => p.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))} />
            </label>
          )}
          <Key>{it.sentence.split(' ')[it.errorIndex]} → {it.corrections.join(' / ')}</Key>
        </div>
      ))}
      <button className="btn primary" disabled={!complete}>Submit corrections</button>
    </form>
  );
}

function OpenTask({ ex, chapter, table, onSubmit }: { ex: ExerciseDef; chapter: number; table: [number, number, number, number]; onSubmit: (r: ChallengeResult) => void }) {
  const body = ex.body as Extract<ExerciseDef['body'], { type: 'open' }>;
  const teacher = useGame((s) => s.teacher);
  const hasQuill = useGame((s) => (s.game?.inventory.quill_of_clarity ?? 0) > 0);
  const [text, setText] = useState('');
  const [stage, setStage] = useState<'write' | 'assess'>('write');
  const [points, setPoints] = useState<number[]>(body.rubric.map(() => -1));
  const [by, setBy] = useState<'self' | 'teacher'>(teacher.openAssessment);
  const [rec, setRec] = useState<{ state: 'idle' | 'rec' | 'done' | 'unavailable'; url?: string }>({ state: 'idle' });
  const mrRef = React.useRef<MediaRecorder | null>(null);
  const wc = wordCount(text);
  const enough = wc >= Math.ceil(body.minWords * 0.6);

  const record = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream); const chunks: Blob[] = [];
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); setRec({ state: 'done', url: URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' })) }); };
      mrRef.current = mr; mr.start(); setRec({ state: 'rec' });
    } catch { setRec({ state: 'unavailable' }); }
  };

  if (stage === 'assess') {
    const done = points.every((p) => p >= 0);
    return (
      <div className="assess">
        <div className="notice">
          {by === 'self'
            ? <><b>Self-assessment.</b> Open answers are not marked by the computer. Score yourself honestly against each criterion. Your bonus is <b>provisional (max +2)</b> and your teacher can review it later.</>
            : <><b>Teacher assessment.</b> The teacher scores the response now with the rubric. The full performance bonus applies.</>}
        </div>
        <blockquote className="response">{text || <em>(spoken response — recording only)</em>}</blockquote>
        {rec.url && <audio controls src={rec.url} />}
        {body.rubric.map((c: RubricCriterion, i) => (
          <fieldset key={i} className="rubric-row">
            <legend>{c.name}</legend>
            {c.descriptors.map((d, s) => (
              <label key={s} className={`opt ${points[i] === s ? 'on' : ''}`}><input type="radio" name={`r${i}`} checked={points[i] === s} onChange={() => setPoints((p) => p.map((x, j) => (j === i ? s : x)))} /><span><b>{s}</b> — {d}</span></label>
            ))}
          </fieldset>
        ))}
        {body.model && <details className="model"><summary>See a model answer</summary><p>{body.model}</p></details>}
        <div className="row gap">
          <button className="btn ghost" onClick={() => setStage('write')}>Back to my answer</button>
          <button className="btn primary" disabled={!done} onClick={() => onSubmit({ ...openResult(ex, text, points, by, table, chapter), assessment: by === 'self' ? 'self' : 'teacher' })}>Confirm assessment</button>
        </div>
      </div>
    );
  }
  const canRecord = (() => { try { return window.top === window && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'; } catch { return false; } })();
  return (
    <div className="open-task">
      <ul className="reqs">{body.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
      {hasQuill && body.outline && (
        <div className="quill"><b>Quill of Clarity</b> — a structure you can follow:<ol>{body.outline.map((o, i) => <li key={i}>{o}</li>)}</ol></div>
      )}
      {body.mode === 'speaking' && (
        <div className="speak-box">
          {!canRecord && rec.state === 'idle' && <p className="muted small">Recording is not available in this embedded view. Speak your answer aloud, then type it below.</p>}
          <p className="small">Say your answer aloud to your teacher or a partner, or record it. You can also type it — typed answers practise the same language, but are <b>not</b> an assessment of speaking.</p>
          {rec.state === 'idle' && canRecord && <button className="btn ghost" onClick={record}>● Record my answer</button>}
          {rec.state === 'rec' && <button className="btn" onClick={() => mrRef.current?.stop()}>■ Stop recording</button>}
          {rec.state === 'done' && <audio controls src={rec.url} />}
          {rec.state === 'unavailable' && <p className="muted small">Recording is not available here. Please type your answer below.</p>}
        </div>
      )}
      <label className="field">
        {body.mode === 'speaking' ? 'Your words (typed)' : 'Your text'}
        <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      </label>
      <p className="muted small">{wc} words · aim for at least {body.minWords}</p>
      <div className="row gap wrap">
        <label className="field inline">Assessed by
          <select value={by} onChange={(e) => setBy(e.target.value as 'self' | 'teacher')}><option value="self">Myself (provisional)</option><option value="teacher">My teacher, now</option></select>
        </label>
        <button className="btn primary" disabled={!enough && rec.state !== 'done'} onClick={() => setStage('assess')}>Finish and assess</button>
      </div>
    </div>
  );
}

export function Feedback({ r, onContinue, cta = 'Continue' }: { r: ChallengeResult; onContinue: () => void; cta?: string }) {
  const g = useGame((s) => s.game);
  const ex = adventureOf(g).exercises[r.exerciseId];
  const pctv = Math.round(r.accuracy * 100);
  return (
    <div className="feedback">
      <div className="fb-head">
        <div><span>Accuracy</span><strong>{r.score}/{r.total} · {pctv}%</strong></div>
        <div><span>Language performance bonus</span><strong>+{r.bonus}{r.provisional ? ' (provisional)' : ''}</strong></div>
        <div><span>Assessment</span><strong>{r.assessment === 'auto' ? 'Automatic' : r.assessment === 'self' ? 'Self-assessed' : 'Teacher'}</strong></div>
      </div>
      <ul className="fb-items">
        {r.items.map((it, i) => (
          <li key={i} className={it.correct ? 'ok' : 'no'}>
            <span className="mark" aria-label={it.correct ? 'correct' : 'incorrect'}>{it.correct ? '✓' : '✗'}</span>
            <div>
              <p className="fb-q">{it.prompt}</p>
              <p className="small">Your answer: <b>{it.given}</b>{!it.correct && <> · Expected: <b>{it.expected}</b></>}</p>
              <p className="small muted">{it.explanation}</p>
            </div>
          </li>
        ))}
      </ul>
      {ex?.vocabulary && ex.vocabulary.length > 0 && <p className="small">Useful vocabulary: {ex.vocabulary.map((w) => <span className="vocab" key={w}>{w}</span>)}</p>}
      <button className="btn primary" onClick={onContinue} autoFocus>{cta}</button>
    </div>
  );
}
