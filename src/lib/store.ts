// Progreso local en IndexedDB (con respaldo en memoria si el navegador lo bloquea).
// Sin cuentas, sin servidores, sin cookies: los datos no salen del dispositivo salvo que el usuario exporte.
import { createContext, useContext } from 'react';

export interface Settings {
  theme: 'auto' | 'light' | 'dark';
  motion: 'auto' | 'reduce' | 'full';
  size: 'm' | 'l';
}

export interface Progress {
  version: 1;
  visited: Record<string, number>; // topicId → última visita (ms)
  completed: Record<string, number>; // topicId → fecha de completado
  answers: Record<string, { correct: boolean; attempts: number; at: number }>;
  labsUsed: Record<string, number>;
  history: { route: string; title: string; at: number }[];
  settings: Settings;
}

export const DEFAULT_PROGRESS: Progress = {
  version: 1,
  visited: {},
  completed: {},
  answers: {},
  labsUsed: {},
  history: [],
  settings: { theme: 'auto', motion: 'auto', size: 'm' }
};

const DB = 'medlab-espe';
const STORE = 'kv';
const KEY = 'progress';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB no disponible'));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadProgress(): Promise<Progress> {
  try {
    const db = await openDB();
    const value = await new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return normalize(value);
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export async function saveProgress(p: Progress): Promise<boolean> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(p, KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

/** Valida y completa un objeto de progreso (también al importar una copia de seguridad). */
export function normalize(value: unknown): Progress {
  const base = structuredClone(DEFAULT_PROGRESS);
  if (!value || typeof value !== 'object') return base;
  const v = value as Partial<Progress>;
  const obj = (x: unknown) => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
  const nums = (x: unknown) => Object.fromEntries(Object.entries(obj(x)).filter(([, n]) => typeof n === 'number')) as Record<string, number>;
  base.visited = nums(v.visited);
  base.completed = nums(v.completed);
  base.labsUsed = nums(v.labsUsed);
  base.answers = Object.fromEntries(
    Object.entries(obj(v.answers))
      .filter(([, a]) => a && typeof a === 'object' && typeof (a as { correct: unknown }).correct === 'boolean')
      .map(([k, a]) => {
        const x = a as { correct: boolean; attempts?: number; at?: number };
        return [k, { correct: x.correct, attempts: Number(x.attempts) || 1, at: Number(x.at) || 0 }];
      })
  );
  base.history = Array.isArray(v.history)
    ? v.history.filter((h) => h && typeof h.route === 'string' && typeof h.title === 'string').slice(0, 30).map((h) => ({ route: h.route, title: h.title, at: Number(h.at) || 0 }))
    : [];
  const s = obj(v.settings);
  base.settings = {
    theme: s.theme === 'light' || s.theme === 'dark' ? s.theme : 'auto',
    motion: s.motion === 'reduce' || s.motion === 'full' ? s.motion : 'auto',
    size: s.size === 'l' ? 'l' : 'm'
  };
  return base;
}

export interface BackupFile {
  app: 'MedLab ESPE';
  exportedAt: string;
  progress: Progress;
}

export function makeBackup(p: Progress): string {
  const file: BackupFile = { app: 'MedLab ESPE', exportedAt: new Date().toISOString(), progress: p };
  return JSON.stringify(file, null, 2);
}

export function parseBackup(text: string): Progress {
  const data = JSON.parse(text);
  if (!data || data.app !== 'MedLab ESPE' || !data.progress) throw new Error('El archivo no es una copia de seguridad de MedLab ESPE.');
  return normalize(data.progress);
}

export interface StoreApi {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  persistent: boolean;
}

export const StoreContext = createContext<StoreApi>({ progress: DEFAULT_PROGRESS, update: () => {}, persistent: false });
export const useStore = () => useContext(StoreContext);
