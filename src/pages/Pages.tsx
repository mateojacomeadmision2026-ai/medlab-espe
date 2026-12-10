import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { SUBJECTS, SUBJECT_BY_ID, UNIT_BY_ID, TOPIC_BY_ID, UNIT_OF_TOPIC, ALL_TOPICS, topicLabel } from '../data/catalog';
import { QUESTIONS } from '../data/questions';
import type { SubjectId } from '../data/types';
import { Rich } from '../components/Rich';
import { ExampleView, Tutor, QuizCard } from '../components/Lesson';
import { TopBar, Row, Segmented, Empty, ProgressBar, Toast, tap } from '../components/UI';
import { IconSearch, IconSigma, IconAtom, IconFlask, IconCheck, IconShare, IconDownload, IconUpload, IconHistory, IconQuestion } from '../components/Icons';
import { go } from '../lib/router';
import { useStore, makeBackup, parseBackup, type Settings } from '../lib/store';
import { LABS, LAB_BY_ID } from '../labs/registry';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const plain = (s: string) => s.replace(/\$[^$]*\$/g, ' ').replace(/\*\*/g, '');

function useCounts() {
  const { progress } = useStore();
  return useMemo(() => {
    const per = (ids: string[]) => ids.filter((id) => progress.completed[id]).length;
    return { per, completed: Object.keys(progress.completed).length };
  }, [progress]);
}

// ------------------------------------------------------------------ Inicio
export function HomePage() {
  const { progress } = useStore();
  const { per } = useCounts();
  const last = progress.history[0];
  const total = ALL_TOPICS.length;
  const done = Object.keys(progress.completed).filter((id) => TOPIC_BY_ID[id]).length;
  const standalone = typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone);
  return (
    <>
      <TopBar title="MedLab ESPE" />
      <main className="page">
        <p className="eyebrow">Ciencias de la Vida y Medicina</p>
        <h1 className="large">MedLab ESPE</h1>
        <p className="lead">Álgebra y Química desde cero, con laboratorios que puedes tocar. Funciona sin conexión.</p>

        {last ? (
          <button className="card pressable" style={{ width: '100%', textAlign: 'left', border: 0 }} onClick={() => go(last.route)} data-testid="continue">
            <span className="eyebrow">Continuar donde lo dejaste</span>
            <strong style={{ display: 'block', fontSize: 18, marginTop: 2 }}>{last.title}</strong>
          </button>
        ) : (
          <div className="card flat">
            <strong>¿Por dónde empiezo?</strong>
            <p className="small" style={{ margin: '4px 0 0' }}>
              Toca una materia, elige una unidad y abre la primera lección. Todo se guarda solo en este dispositivo.
            </p>
          </div>
        )}

        <div className="grid-2" style={{ marginTop: 8 }}>
          {SUBJECTS.map((s) => {
            const ids = s.units.flatMap((u) => u.topics.map((t) => t.id));
            return (
              <button key={s.id} className={`subject-card pressable ${s.id}`} onClick={() => { tap(); go(`/materia/${s.id}`); }} data-testid={`subject-${s.id}`}>
                {s.id === 'algebra' ? <IconSigma className="deco" size={120} /> : <IconAtom className="deco" size={120} />}
                <h3>{s.title}</h3>
                <p>
                  {s.units.length} unidades · {ids.length} temas
                </p>
                <p style={{ opacity: 0.85 }}>{per(ids)} completados</p>
              </button>
            );
          })}
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <strong>Tu avance</strong>
            <span className="muted small">
              {done} de {total} temas
            </span>
          </div>
          <ProgressBar value={done / total} label="Temas completados" />
        </div>

        <h2 className="section">Laboratorios destacados</h2>
        <div className="grid-2">
          {['funciones', 'circulo', 'balanceo', 'tabla-periodica'].map((id) => (
            <LabTile key={id} id={id} />
          ))}
        </div>

        {!standalone && (
          <div className="card flat" style={{ marginTop: 16 }}>
            <strong>Instálala en tu iPhone o iPad</strong>
            <p className="small" style={{ margin: '4px 0 0' }}>
              En Safari toca <IconShare size={16} style={{ verticalAlign: -3 }} /> <b>Compartir</b> → <b>Agregar a pantalla de inicio</b>. Es una aplicación web (PWA), no una app de la App Store.{' '}
              <a href="#/progreso?s=instalar">Ver instrucciones</a>
            </p>
          </div>
        )}
        <p className="small muted" style={{ marginTop: 18 }}>
          Proyecto educativo independiente basado en el temario de admisión ESPE SII-2026 visible en las capturas aportadas. No es un producto oficial de la ESPE ni garantiza la vigencia del temario en convocatorias futuras.
        </p>
      </main>
    </>
  );
}

function LabTile({ id }: { id: string }) {
  const l = LAB_BY_ID[id];
  return (
    <button className={`lab-tile pressable ${l.subject === 'quimica' ? 'qui' : ''}`} onClick={() => { tap(); go(`/lab/${id}`); }} data-testid={`labtile-${id}`}>
      <span className="lab-ico">{l.subject === 'quimica' ? <IconAtom /> : <IconSigma />}</span>
      <strong>{l.title}</strong>
      <span>{l.desc}</span>
    </button>
  );
}

// ------------------------------------------------------------------ Aprender (materias + buscador)
export function LearnPage() {
  const [q, setQ] = useState('');
  const results = useMemo(() => {
    if (q.trim().length < 2) return [];
    const n = norm(q);
    return ALL_TOPICS.filter((t) => norm(t.title + ' ' + plain(t.summary) + ' ' + t.glossary.map((g) => g.term).join(' ')).includes(n)).slice(0, 12);
  }, [q]);
  const { per } = useCounts();
  return (
    <>
      <TopBar title="Aprender" />
      <main className="page">
        <h1 className="large">Aprender</h1>
        <div className="search">
          <IconSearch />
          <input className="input" type="search" placeholder="Buscar un tema (p. ej. logaritmo, mol, Venn)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar tema" data-testid="search" />
        </div>
        {q.trim().length >= 2 ? (
          results.length ? (
            <div className="list">
              {results.map((t) => (
                <Row key={t.id} title={t.title} sub={`${UNIT_OF_TOPIC[t.id].subject === 'algebra' ? 'Álgebra' : 'Química'} · Unidad ${UNIT_OF_TOPIC[t.id].number}`} onClick={() => go(`/tema/${t.id}`)} />
              ))}
            </div>
          ) : (
            <Empty icon="🔎" title="Sin resultados">
              Prueba con otra palabra, por ejemplo «función», «gases» o «enlace».
            </Empty>
          )
        ) : (
          SUBJECTS.map((s) => (
            <section key={s.id}>
              <h2 className="section">{s.title}</h2>
              <div className="list">
                {s.units.map((u) => {
                  const ids = u.topics.map((t) => t.id);
                  const done = per(ids);
                  return (
                    <Row
                      key={u.id}
                      testId={`unit-${u.id}`}
                      icon={<span className={`badge ${s.id === 'quimica' ? 'qui' : ''} ${done === ids.length ? 'done' : ''}`}>{done === ids.length ? <IconCheck size={18} /> : u.number}</span>}
                      title={u.title}
                      sub={`${ids.length} temas · ${done} completados`}
                      onClick={() => go(`/unidad/${u.id}`)}
                    />
                  );
                })}
              </div>
            </section>
          ))
        )}
      </main>
    </>
  );
}

export function SubjectPage({ id }: { id: SubjectId }) {
  const s = SUBJECT_BY_ID[id];
  const { per } = useCounts();
  if (!s) return <NotFound />;
  return (
    <>
      <TopBar title={s.title} backTo="/aprender" backLabel="Aprender" />
      <main className="page">
        <p className="eyebrow">Materia</p>
        <h1 className="large">{s.title}</h1>
        <p className="lead">{s.tagline}</p>
        <div className="list">
          {s.units.map((u) => {
            const ids = u.topics.map((t) => t.id);
            const done = per(ids);
            return (
              <Row
                key={u.id}
                testId={`unit-${u.id}`}
                icon={<span className={`badge ${s.id === 'quimica' ? 'qui' : ''} ${done === ids.length ? 'done' : ''}`}>{done === ids.length ? <IconCheck size={18} /> : u.number}</span>}
                title={`Unidad ${u.number}. ${u.title}`}
                sub={`${ids.length} temas · ${done} completados`}
                onClick={() => go(`/unidad/${u.id}`)}
              />
            );
          })}
        </div>
      </main>
    </>
  );
}

export function UnitPage({ id }: { id: string }) {
  const u = UNIT_BY_ID[id];
  const { progress } = useStore();
  if (!u) return <NotFound />;
  const qs = QUESTIONS.filter((q) => q.unitId === u.id);
  const answered = qs.filter((q) => progress.answers[q.id]?.correct).length;
  return (
    <>
      <TopBar title={u.title} backTo={`/materia/${u.subject}`} backLabel={u.subject === 'algebra' ? 'Álgebra' : 'Química'} />
      <main className="page">
        <p className="eyebrow">
          {u.subject === 'algebra' ? 'Álgebra' : 'Química'} · Unidad {u.number}
        </p>
        <h1 className="large">{u.title}</h1>
        {u.source.note && (
          <div className="callout info small">
            <strong>Nota sobre la fuente:</strong> {u.source.note}
          </div>
        )}
        <h2 className="section">Temas</h2>
        <div className="list">
          {u.topics.map((t) => {
            const done = !!progress.completed[t.id];
            return (
              <Row
                key={t.id}
                testId={`topic-${t.id}`}
                icon={<span className={`badge ${u.subject === 'quimica' ? 'qui' : ''} ${done ? 'done' : ''}`}>{done ? <IconCheck size={18} /> : topicLabel(t)}</span>}
                title={t.title}
                sub={progress.visited[t.id] ? (done ? 'Completado' : 'En curso') : 'Sin empezar'}
                onClick={() => go(`/tema/${t.id}`)}
              />
            );
          })}
        </div>
        <h2 className="section">Practica</h2>
        <div className="list">
          <Row testId={`practice-${u.id}`} icon={<span className="badge"><IconQuestion size={18} /></span>} title="Preguntas introductorias" sub={`${qs.length} preguntas · ${answered} resueltas · sin tiempo límite`} onClick={() => go(`/practica/${u.id}`)} />
        </div>
      </main>
    </>
  );
}

// ------------------------------------------------------------------ Lección
export function TopicPage({ id }: { id: string }) {
  const t = TOPIC_BY_ID[id];
  const u = UNIT_OF_TOPIC[id];
  const { progress, update } = useStore();
  const [level, setLevel] = useState<'basico' | 'intermedio' | 'ampliado'>('basico');
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!t) return;
    update((p) => ({ ...p, visited: { ...p.visited, [id]: Date.now() } }));
    setLevel('basico');
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!t || !u) return <NotFound />;
  const idx = u.topics.findIndex((x) => x.id === id);
  const prev = u.topics[idx - 1];
  const next = u.topics[idx + 1];
  const done = !!progress.completed[id];
  const qs = QUESTIONS.filter((q) => q.topicId === id);
  const label = topicLabel(t);
  return (
    <>
      <TopBar title={t.title} backTo={`/unidad/${u.id}`} backLabel={`Unidad ${u.number}`} />
      <main className="page lesson">
        <p className="eyebrow">
          {u.subject === 'algebra' ? 'Álgebra' : 'Química'} · {t.source.originalLabel ? `Tema ${label}` : `Unidad ${u.number}`}
        </p>
        <h1 className="large" style={{ fontSize: 27 }}>
          {t.title}
        </h1>
        <p className="summary">
          <Rich text={t.summary} />
        </p>
        {t.source.note && <p className="small muted">Fuente: {t.source.note}</p>}

        <Segmented
          label="Nivel de explicación"
          value={level}
          onChange={setLevel}
          options={[
            { value: 'basico', label: 'Básico' },
            { value: 'intermedio', label: 'Intermedio' },
            { value: 'ampliado', label: 'Ampliado' }
          ]}
        />
        <section className="card prose" aria-live="polite" data-testid="level-content">
          {t.levels[level].map((p, i) => (
            <Rich key={`${level}-${i}`} text={p} as="p" />
          ))}
        </section>

        {t.pitfalls && (
          <div className="callout small">
            <strong>Errores frecuentes</strong>
            <ul style={{ margin: '4px 0 0', paddingLeft: 20 }}>
              {t.pitfalls.map((p, i) => (
                <li key={i}>
                  <Rich text={p} />
                </li>
              ))}
            </ul>
          </div>
        )}

        <h2 className="section">Ejemplos resueltos</h2>
        {t.examples.map((ex, i) => (
          <ExampleView key={i} ex={ex} subject={u.subject} />
        ))}

        <h2 className="section">Visualízalo</h2>
        <div className="list">
          {t.labs.map((l, i) => (
            <Row key={i} testId={`lablink-${l.labId}`} icon={<span className={`badge ${u.subject === 'quimica' ? 'qui' : ''}`}><IconFlask size={18} /></span>} title={l.label} sub={LAB_BY_ID[l.labId]?.title} onClick={() => go(`/lab/${l.labId}${l.preset ? `?preset=${l.preset}` : ''}`)} />
          ))}
        </div>

        <Tutor topic={t} subject={u.subject} key={t.id} />

        <h2 className="section">Glosario</h2>
        <dl className="card glossary">
          {t.glossary.map((g) => (
            <div key={g.term}>
              <dt>{g.term}</dt>
              <dd>
                <Rich text={g.def} />
              </dd>
            </div>
          ))}
        </dl>

        {qs.length > 0 && (
          <>
            <h2 className="section">Comprueba lo aprendido</h2>
            {qs.map((q) => (
              <QuizCard key={q.id} q={q} />
            ))}
          </>
        )}

        <button
          className={`btn block ${done ? 'secondary' : ''}`}
          style={{ marginTop: 12 }}
          data-testid="complete"
          onClick={() => {
            tap();
            update((p) => {
              const c = { ...p.completed };
              if (c[id]) delete c[id];
              else c[id] = Date.now();
              return { ...p, completed: c };
            });
            setToast(done ? 'Marcado como pendiente' : 'Tema completado ✓');
          }}
        >
          {done ? 'Completado ✓ (tocar para desmarcar)' : 'Marcar como completado'}
        </button>

        <div className="btn-row" style={{ marginTop: 12, justifyContent: 'space-between' }}>
          {prev ? (
            <button className="btn ghost small" onClick={() => go(`/tema/${prev.id}`)}>
              ← Anterior
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button className="btn ghost small" onClick={() => go(`/tema/${next.id}`)} data-testid="next-topic">
              Siguiente →
            </button>
          ) : (
            <button className="btn ghost small" onClick={() => go(`/practica/${u.id}`)}>
              Practicar la unidad →
            </button>
          )}
        </div>
        <p className="small muted" style={{ marginTop: 16 }}>
          Procedencia: {t.source.doc}
          {t.source.originalLabel ? `, apartado ${t.source.originalLabel}` : ''}. ID interno: <span className="kbd">{t.id}</span>
        </p>
      </main>
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </>
  );
}

export function PracticePage({ id }: { id: string }) {
  const u = UNIT_BY_ID[id];
  if (!u) return <NotFound />;
  const qs = QUESTIONS.filter((q) => q.unitId === id);
  return (
    <>
      <TopBar title="Práctica" backTo={`/unidad/${u.id}`} backLabel={`Unidad ${u.number}`} />
      <main className="page">
        <p className="eyebrow">Práctica · Unidad {u.number}</p>
        <h1 className="large">{u.title}</h1>
        <p className="lead">Preguntas introductorias con justificación. Sin cronómetro ni puntuaciones oficiales: puedes reintentar cuantas veces quieras.</p>
        {qs.map((q, i) => (
          <QuizCard key={q.id} q={q} index={i} total={qs.length} />
        ))}
      </main>
    </>
  );
}

// ------------------------------------------------------------------ Laboratorios
export function LabsPage() {
  return (
    <>
      <TopBar title="Laboratorios" />
      <main className="page">
        <h1 className="large">Laboratorios</h1>
        <p className="lead">Visualizaciones reales que calculan en tu dispositivo. Mueve los controles y observa.</p>
        {(['algebra', 'quimica'] as const).map((s) => (
          <section key={s}>
            <h2 className="section">{s === 'algebra' ? 'Álgebra' : 'Química'}</h2>
            <div className="grid-2">
              {LABS.filter((l) => l.subject === s).map((l) => (
                <LabTile key={l.id} id={l.id} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export function LabPage({ id, preset }: { id: string; preset?: string }) {
  const l = LAB_BY_ID[id];
  const { update } = useStore();
  useEffect(() => {
    if (l) update((p) => ({ ...p, labsUsed: { ...p.labsUsed, [id]: Date.now() } }));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!l) return <NotFound />;
  const C = l.Component;
  return (
    <>
      <TopBar title={l.title} backTo="/labs" backLabel="Laboratorios" />
      <main className="page">
        <p className="eyebrow">Laboratorio · {l.subject === 'algebra' ? 'Álgebra' : 'Química'}</p>
        <h1 className="large" style={{ fontSize: 28 }}>
          {l.title}
        </h1>
        <p className="lead">{l.desc}</p>
        <Suspense fallback={<div className="card">Cargando laboratorio…</div>}>
          <C preset={preset} key={`${id}-${preset ?? ''}`} />
        </Suspense>
        <h2 className="section">Lecciones relacionadas</h2>
        <div className="list">
          {l.topics.map((tid) => (
            <Row key={tid} title={TOPIC_BY_ID[tid].title} sub={`Unidad ${UNIT_OF_TOPIC[tid].number}`} onClick={() => go(`/tema/${tid}`)} />
          ))}
        </div>
      </main>
    </>
  );
}

// ------------------------------------------------------------------ Progreso y ajustes
export function ProgressPage({ section }: { section?: string }) {
  const { progress, update, persistent } = useStore();
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const installRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (section === 'instalar') installRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [section]);
  const done = Object.keys(progress.completed).filter((id) => TOPIC_BY_ID[id]).length;
  const answered = Object.values(progress.answers).filter((a) => a.correct).length;
  const set = (k: keyof Settings, v: string) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  const exportBackup = async () => {
    const text = makeBackup(progress);
    const name = `medlab-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    const blob = new Blob([text], { type: 'application/json' });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: 'application/json' }) : null;
    try {
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Respaldo de MedLab ESPE' });
        setToast('Respaldo compartido');
        return;
      }
    } catch {
      /* el usuario canceló: se usa descarga */
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setToast('Respaldo descargado');
  };

  const importBackup = async (f: File) => {
    try {
      const p = parseBackup(await f.text());
      update(() => p);
      setToast('Progreso restaurado ✓');
    } catch (e) {
      setToast((e as Error).message || 'No se pudo leer el archivo');
    }
  };

  return (
    <>
      <TopBar title="Progreso" />
      <main className="page">
        <h1 className="large">Progreso</h1>
        <div className="grid-2">
          <div className="card">
            <span className="eyebrow">Temas</span>
            <strong style={{ fontSize: 30, display: 'block' }} data-testid="stat-topics">
              {done}/{ALL_TOPICS.length}
            </strong>
            <ProgressBar value={done / ALL_TOPICS.length} label="Temas completados" />
          </div>
          <div className="card">
            <span className="eyebrow">Preguntas</span>
            <strong style={{ fontSize: 30, display: 'block' }}>
              {answered}/{QUESTIONS.length}
            </strong>
            <ProgressBar value={answered / QUESTIONS.length} label="Preguntas resueltas" />
          </div>
        </div>
        {SUBJECTS.map((s) => (
          <div className="card" key={s.id}>
            <strong>{s.title}</strong>
            {s.units.map((u) => {
              const n = u.topics.filter((t) => progress.completed[t.id]).length;
              return (
                <div key={u.id} style={{ margin: '8px 0' }}>
                  <div className="small" style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>
                      {u.number}. {u.title}
                    </span>
                    <span className="muted">
                      {n}/{u.topics.length}
                    </span>
                  </div>
                  <ProgressBar value={n / u.topics.length} label={u.title} />
                </div>
              );
            })}
          </div>
        ))}

        <h2 className="section">
          <IconHistory size={20} style={{ verticalAlign: -3 }} /> Historial reciente
        </h2>
        {progress.history.length ? (
          <div className="list">
            {progress.history.slice(0, 8).map((h, i) => (
              <Row key={i} title={h.title} sub={new Date(h.at).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short' })} onClick={() => go(h.route)} />
            ))}
          </div>
        ) : (
          <div className="card">
            <Empty icon="🕘" title="Aún no hay historial">
              Las lecciones y laboratorios que abras aparecerán aquí para volver con un toque.
            </Empty>
          </div>
        )}

        <h2 className="section">Ajustes</h2>
        <div className="card">
          <span className="eyebrow">Apariencia</span>
          <Segmented label="Tema" value={progress.settings.theme} onChange={(v) => set('theme', v)} options={[{ value: 'auto', label: 'Automático' }, { value: 'light', label: 'Claro' }, { value: 'dark', label: 'Oscuro' }]} />
          <span className="eyebrow">Movimiento</span>
          <Segmented label="Movimiento" value={progress.settings.motion} onChange={(v) => set('motion', v)} options={[{ value: 'auto', label: 'Del sistema' }, { value: 'reduce', label: 'Reducido' }, { value: 'full', label: 'Completo' }]} />
          <span className="eyebrow">Tamaño de texto</span>
          <Segmented label="Tamaño de texto" value={progress.settings.size} onChange={(v) => set('size', v)} options={[{ value: 'm', label: 'Normal' }, { value: 'l', label: 'Grande' }]} />
        </div>

        <h2 className="section">Copia de seguridad</h2>
        <div className="card">
          <p className="small">
            Tu progreso se guarda solo en este dispositivo{persistent ? ' (IndexedDB)' : ' (modo temporal: el navegador no permite guardar; exporta antes de cerrar)'}. Exporta un archivo para conservarlo o pasarlo a otro dispositivo.
          </p>
          <div className="btn-row">
            <button className="btn" onClick={exportBackup} data-testid="export">
              <IconDownload size={20} /> Exportar
            </button>
            <button className="btn secondary" onClick={() => fileRef.current?.click()}>
              <IconUpload size={20} /> Importar
            </button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importBackup(e.target.files[0])} data-testid="import" />
          </div>
          <button
            className="btn ghost small"
            style={{ marginTop: 8, color: 'var(--bad)' }}
            onClick={() => {
              if (confirm('¿Borrar todo el progreso de este dispositivo? Esta acción no se puede deshacer.')) {
                update((p) => ({ ...p, visited: {}, completed: {}, answers: {}, labsUsed: {}, history: [] }));
                setToast('Progreso borrado');
              }
            }}
          >
            Borrar progreso
          </button>
        </div>

        <h2 className="section">
          Instalar en iPhone o iPad
        </h2>
        <div className="card" ref={installRef}>
          <ol style={{ paddingLeft: 20, margin: 0 }}>
            <li>Abre esta página en <b>Safari</b>.</li>
            <li>
              Toca el botón <b>Compartir</b> <IconShare size={16} style={{ verticalAlign: -3 }} /> (cuadro con flecha hacia arriba).
            </li>
            <li>
              Elige <b>Agregar a pantalla de inicio</b> y confirma con <b>Agregar</b>.
            </li>
            <li>Ábrela una vez con internet para que descargue todo; después funciona sin conexión.</li>
          </ol>
          <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
            Es una aplicación web progresiva (PWA): se abre a pantalla completa como una app, pero no se distribuye por la App Store. En Android/Chrome: menú ⋮ → <b>Instalar aplicación</b>.
          </p>
        </div>

        <h2 className="section">Acerca de</h2>
        <div className="card small">
          <p>
            <b>MedLab ESPE</b> es un proyecto educativo independiente y de código abierto (licencia MIT). Contenidos basados en el temario de admisión ESPE SII-2026 visible en las capturas aportadas por el usuario; no se atribuye vigencia a convocatorias futuras y no existe aval institucional.
          </p>
          <p>Sin cuentas, sin anuncios, sin cookies de seguimiento y sin inteligencia artificial: todo se calcula en tu dispositivo.</p>
          <p style={{ margin: 0 }}>Fórmulas: KaTeX (MIT), incluido localmente. Masas atómicas: valores estándar IUPAC abreviados. Electronegatividades: escala de Pauling.</p>
        </div>
      </main>
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </>
  );
}

export function NotFound() {
  return (
    <>
      <TopBar title="No encontrado" backTo="/" backLabel="Inicio" />
      <main className="page">
        <Empty icon="🧭" title="Esta página no existe">
          <button className="btn" style={{ marginTop: 12 }} onClick={() => go('/')}>
            Ir al inicio
          </button>
        </Empty>
      </main>
    </>
  );
}
