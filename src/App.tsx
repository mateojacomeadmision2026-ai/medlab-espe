import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRoute, markNavigated } from './lib/router';
import { StoreContext, loadProgress, saveProgress, DEFAULT_PROGRESS, type Progress } from './lib/store';
import { TabBar } from './components/UI';
import { HomePage, LearnPage, SubjectPage, UnitPage, TopicPage, PracticePage, LabsPage, LabPage, ProgressPage, NotFound } from './pages/Pages';
import { TOPIC_BY_ID, UNIT_BY_ID, SUBJECT_BY_ID } from './data/catalog';
import { LAB_BY_ID } from './labs/registry';
import type { SubjectId } from './data/types';

function titleFor(path: string[]): string | null {
  const [a, b] = path;
  if (a === 'tema' && TOPIC_BY_ID[b]) return TOPIC_BY_ID[b].title;
  if (a === 'unidad' && UNIT_BY_ID[b]) return `Unidad ${UNIT_BY_ID[b].number}: ${UNIT_BY_ID[b].title}`;
  if (a === 'lab' && LAB_BY_ID[b]) return `Laboratorio: ${LAB_BY_ID[b].title}`;
  if (a === 'practica' && UNIT_BY_ID[b]) return `Práctica: ${UNIT_BY_ID[b].title}`;
  if (a === 'materia' && SUBJECT_BY_ID[b]) return SUBJECT_BY_ID[b].title;
  return null;
}

export default function App() {
  const route = useRoute();
  const [progress, setProgress] = useState<Progress>(DEFAULT_PROGRESS);
  const [ready, setReady] = useState(false);
  const [persistent, setPersistent] = useState(true);
  const saveTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    loadProgress().then((p) => {
      setProgress(p);
      setReady(true);
    });
    // Solicitar almacenamiento persistente (evita que el navegador borre el progreso)
    navigator.storage?.persist?.().catch(() => undefined);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev);
      window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => {
        saveProgress(next).then(setPersistent);
      }, 150);
      return next;
    });
  }, []);

  // Ajustes visuales
  useEffect(() => {
    const root = document.documentElement;
    const s = progress.settings;
    if (s.theme === 'auto') delete root.dataset.theme;
    else root.dataset.theme = s.theme;
    if (s.motion === 'auto') delete root.dataset.motion;
    else root.dataset.motion = s.motion;
    root.dataset.size = s.size;
  }, [progress.settings]);

  // Historial y desplazamiento al cambiar de ruta
  useEffect(() => {
    window.scrollTo(0, 0);
    markNavigated();
    const title = titleFor(route.path);
    document.title = title ? `${title} · MedLab ESPE` : 'MedLab ESPE';
    if (title && ready) {
      const r = `/${route.path.join('/')}${route.query.toString() ? `?${route.query}` : ''}`;
      update((p) => ({ ...p, history: [{ route: r, title, at: Date.now() }, ...p.history.filter((h) => h.route !== r)].slice(0, 30) }));
    }
  }, [route.raw, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const [section, id] = route.path;
  const tab = !section ? 'inicio' : section === 'labs' || section === 'lab' ? 'labs' : section === 'progreso' ? 'progreso' : 'aprender';

  const page = useMemo(() => {
    switch (section) {
      case undefined:
        return <HomePage />;
      case 'aprender':
        return <LearnPage />;
      case 'materia':
        return <SubjectPage id={id as SubjectId} />;
      case 'unidad':
        return <UnitPage id={id} />;
      case 'tema':
        return <TopicPage id={id} />;
      case 'practica':
        return <PracticePage id={id} />;
      case 'labs':
        return <LabsPage />;
      case 'lab':
        return <LabPage id={id} preset={route.query.get('preset') ?? undefined} />;
      case 'progreso':
        return <ProgressPage section={route.query.get('s') ?? undefined} />;
      default:
        return <NotFound />;
    }
  }, [section, id, route.raw]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <StoreContext.Provider value={{ progress, update, persistent }}>
      <div className="app" key={route.path.slice(0, 2).join('/')}>
        {page}
      </div>
      <TabBar active={tab} />
    </StoreContext.Provider>
  );
}
