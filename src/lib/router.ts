// Enrutador mínimo basado en el hash (#/ruta). Funciona en cualquier hosting estático y offline.
import { useEffect, useState } from 'react';

export interface Route {
  path: string[];
  query: URLSearchParams;
  raw: string;
}

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [p, q = ''] = raw.split('?');
  return { path: p.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q), raw };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(to: string) {
  const target = to.startsWith('#') ? to : `#${to}`;
  if (location.hash === target) return;
  location.hash = target;
}

/** Vuelve atrás si hay historial dentro de la app; si no, va al destino indicado. */
export function back(fallback: string) {
  if (history.length > 1 && sessionStorage.getItem('medlab-nav') === '1') history.back();
  else go(fallback);
}

export function markNavigated() {
  try {
    sessionStorage.setItem('medlab-nav', '1');
  } catch {
    /* almacenamiento no disponible */
  }
}
