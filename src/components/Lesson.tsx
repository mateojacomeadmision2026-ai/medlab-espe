import type { ReactElement } from 'react';
import { useMemo, useState } from 'react';
import type { Topic, WorkedExample, Question } from '../data/types';
import { Rich } from './Rich';
import { generate } from '../lib/generators';
import { go } from '../lib/router';
import { tap } from './UI';
import { useStore } from '../lib/store';

export function ExampleView({ ex, subject, stepMode = false }: { ex: WorkedExample; subject: string; stepMode?: boolean }) {
  // En modo paso a paso se revela una sección cada vez.
  const sections = useMemo(() => {
    const s: { label: string; body: ReactElement }[] = [
      { label: 'Datos', body: <ul className="ex-steps">{ex.data.map((d, i) => <li key={i}><Rich text={d} /></li>)}</ul> },
      { label: 'Teoría', body: <Rich text={ex.theory} as="div" /> }
    ];
    if (ex.setup) s.push({ label: 'Planteamiento y despeje', body: <Rich text={ex.setup} as="div" /> });
    ex.steps.forEach((st, i) => s.push({ label: `Paso ${i + 1} de ${ex.steps.length}`, body: <Rich text={st} as="div" /> }));
    s.push({ label: 'Resultado', body: <div className="ex-result"><Rich text={ex.result} /></div> });
    s.push({ label: 'Interpretación', body: <Rich text={ex.interpretation} as="div" /> });
    s.push({ label: 'Comprobación', body: <Rich text={ex.check} as="div" /> });
    return s;
  }, [ex]);
  const [shown, setShown] = useState(stepMode ? 1 : sections.length);
  const visible = sections.slice(0, shown);
  return (
    <article className={`card example${subject === 'quimica' ? ' qui' : ''}`}>
      <h3>
        <Rich text={ex.title} />
      </h3>
      {stepMode
        ? visible.map((s, i) => (
            <div className="ex-block" key={i}>
              <div className="ex-label">{s.label}</div>
              {s.body}
            </div>
          ))
        : (
            <>
              <div className="ex-block">
                <div className="ex-label">Datos</div>
                <ul className="ex-steps">{ex.data.map((d, i) => <li key={i}><Rich text={d} /></li>)}</ul>
              </div>
              <div className="ex-block">
                <div className="ex-label">Teoría</div>
                <Rich text={ex.theory} as="div" />
              </div>
              {ex.setup && (
                <div className="ex-block">
                  <div className="ex-label">Planteamiento y despeje</div>
                  <Rich text={ex.setup} as="div" />
                </div>
              )}
              <div className="ex-block">
                <div className="ex-label">Pasos</div>
                <ol className="ex-steps">{ex.steps.map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
              </div>
              <div className="ex-block">
                <div className="ex-label">Resultado</div>
                <div className="ex-result"><Rich text={ex.result} /></div>
              </div>
              <div className="ex-block">
                <div className="ex-label">Interpretación</div>
                <Rich text={ex.interpretation} as="div" />
              </div>
              <div className="ex-block">
                <div className="ex-label">Comprobación</div>
                <Rich text={ex.check} as="div" />
              </div>
            </>
          )}
      {stepMode && (
        <div className="steps-nav">
          <button className="btn secondary small" disabled={shown <= 1} onClick={() => { tap(); setShown((v) => v - 1); }}>
            Anterior
          </button>
          <span className="small muted">
            {shown} / {sections.length}
          </span>
          <button className="btn small" disabled={shown >= sections.length} onClick={() => { tap(); setShown((v) => v + 1); }}>
            Siguiente paso
          </button>
        </div>
      )}
    </article>
  );
}

type Msg = { id: number; kind: string; node: ReactElement };

const ACTIONS = [
  { k: 'easy', ico: '🙂', label: 'Explícamelo fácil' },
  { k: 'deep', ico: '🔍', label: 'Profundiza' },
  { k: 'steps', ico: '🪜', label: 'Paso a paso' },
  { k: 'another', ico: '🎲', label: 'Otro ejemplo' },
  { k: 'meaning', ico: '📖', label: '¿Qué significa?' },
  { k: 'visual', ico: '👁️', label: 'Muéstramelo visualmente' }
] as const;

/** Tutor guiado offline: respuestas preparadas y ejemplos calculados localmente. No es un chatbot de IA. */
export function Tutor({ topic, subject }: { topic: Topic; subject: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [deepIdx, setDeepIdx] = useState(0);
  const [exIdx, setExIdx] = useState(0);
  const [seed, setSeed] = useState(() => (Date.now() % 100000) + 1);
  const push = (kind: string, node: ReactElement) => setMsgs((m) => [{ id: Date.now() + Math.random(), kind, node }, ...m].slice(0, 6));

  const act = (k: (typeof ACTIONS)[number]['k']) => {
    tap();
    switch (k) {
      case 'easy':
        push(k, <div className="prose">{topic.easy.map((t, i) => <Rich key={i} text={t} as="p" />)}</div>);
        break;
      case 'deep': {
        const pool = [...topic.levels.ampliado, ...(topic.pitfalls ?? []).map((p) => `**Error frecuente:** ${p}`)];
        const item = pool[deepIdx % pool.length];
        setDeepIdx((v) => v + 1);
        push(k, <Rich text={item} as="p" />);
        break;
      }
      case 'steps': {
        const ex = topic.examples[exIdx % topic.examples.length];
        push(k, <ExampleView key={`s-${Date.now()}`} ex={ex} subject={subject} stepMode />);
        break;
      }
      case 'another': {
        if (topic.generator) {
          const ex = generate(topic.generator, seed);
          setSeed((s) => s + 7919);
          if (ex)
            push(
              k,
              <>
                <p className="small muted">Ejemplo nuevo calculado en tu dispositivo:</p>
                <ExampleView ex={ex} subject={subject} stepMode />
              </>
            );
        } else {
          const next = (exIdx + 1) % topic.examples.length;
          setExIdx(next);
          push(
            k,
            <>
              {topic.examples.length === 1 && <p className="small muted">Este tema tiene un ejemplo resuelto; para practicar con valores nuevos, usa el laboratorio.</p>}
              <ExampleView ex={topic.examples[next]} subject={subject} stepMode />
            </>
          );
        }
        break;
      }
      case 'meaning':
        push(k, <GlossaryPicker topic={topic} />);
        break;
      case 'visual':
        push(
          k,
          <>
            <p>Abre una visualización manipulable de este tema:</p>
            <div className="btn-row">
              {topic.labs.map((l, i) => (
                <button key={i} className="btn small" onClick={() => go(`/lab/${l.labId}${l.preset ? `?preset=${l.preset}` : ''}`)}>
                  {l.label}
                </button>
              ))}
            </div>
          </>
        );
        break;
    }
  };

  return (
    <section className="card tutor" aria-labelledby="tutor-h">
      <h2 id="tutor-h" style={{ fontSize: 19, margin: '0 0 2px' }}>
        Tutor guiado
      </h2>
      <p className="small muted" style={{ margin: 0 }}>
        Respuestas preparadas para esta lección y ejemplos calculados en tu dispositivo. Funciona sin conexión y no usa inteligencia artificial.
      </p>
      <div className="tutor-actions">
        {ACTIONS.map((a) => (
          <button key={a.k} onClick={() => act(a.k)} data-testid={`tutor-${a.k}`}>
            <span className="ico" aria-hidden>
              {a.ico}
            </span>
            {a.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {msgs.map((m) => (
          <div className="bubble" key={m.id}>
            <div className="who">{ACTIONS.find((a) => a.k === m.kind)?.label}</div>
            {m.node}
          </div>
        ))}
      </div>
    </section>
  );
}

function GlossaryPicker({ topic }: { topic: Topic }) {
  const [sel, setSel] = useState(0);
  const g = topic.glossary[sel];
  return (
    <div>
      <div className="chips" style={{ marginBottom: 10 }}>
        {topic.glossary.map((t, i) => (
          <button key={t.term} className="chip" aria-pressed={i === sel} onClick={() => setSel(i)}>
            {t.term}
          </button>
        ))}
      </div>
      <p style={{ margin: 0 }}>
        <strong>{g.term}:</strong> <Rich text={g.def} />
      </p>
    </div>
  );
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuizCard({ q, index, total }: { q: Question; index?: number; total?: number }) {
  const { progress, update } = useStore();
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const solved = picked === q.correct;
  const prev = progress.answers[q.id];

  const choose = (i: number) => {
    if (solved) return;
    tap();
    setPicked(i);
    setTries((t) => t + 1);
    const correct = i === q.correct;
    update((p) => {
      const old = p.answers[q.id];
      return {
        ...p,
        answers: { ...p.answers, [q.id]: { correct: (old?.correct ?? false) || correct, attempts: (old?.attempts ?? 0) + 1, at: Date.now() } }
      };
    });
  };

  return (
    <article className="card" data-testid={`quiz-${q.id}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
        <span className="eyebrow">{index !== undefined && total ? `Pregunta ${index + 1} de ${total}` : 'Pregunta'}</span>
        {prev?.correct && <span className="pill ok">Resuelta antes</span>}
      </div>
      <p style={{ fontWeight: 600 }}>
        <Rich text={q.prompt} />
      </p>
      <div role="radiogroup" aria-label="Opciones">
        {q.options.map((o, i) => {
          const state = picked === null ? '' : i === q.correct && solved ? ' right' : i === picked && !solved ? ' wrong' : '';
          return (
            <button key={i} className={`quiz-opt${state}`} onClick={() => choose(i)} disabled={solved} role="radio" aria-checked={picked === i}>
              <span className="letter">{LETTERS[i]}</span>
              <Rich text={o} />
            </button>
          );
        })}
      </div>
      {picked !== null && !solved && (
        <div className="feedback bad" role="status">
          <strong>Todavía no.</strong> {q.feedback?.[picked] ? <Rich text={q.feedback[picked]} /> : 'Revisa la teoría e inténtalo otra vez.'}
          <div className="small muted" style={{ marginTop: 4 }}>
            Puedes reintentar las veces que quieras.
          </div>
        </div>
      )}
      {solved && (
        <div className="feedback ok" role="status">
          <strong>{tries === 1 ? '¡Correcto!' : 'Ahora sí, ¡correcto!'}</strong> <Rich text={q.explanation} />
        </div>
      )}
      {solved && (
        <button className="btn secondary small" onClick={() => { setPicked(null); setTries(0); }}>
          Volver a intentar
        </button>
      )}
    </article>
  );
}
