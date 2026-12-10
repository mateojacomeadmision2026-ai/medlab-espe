import type { Subject, Unit, Topic } from './types';
import { ALG_U1, ALG_U2, ALG_U3 } from './algebra/u1-u3';
import { ALG_U4 } from './algebra/u4';
import { ALG_U5, ALG_U6 } from './algebra/u5-u6';
import { QUI_U1, QUI_U2, QUI_U3, QUI_U4 } from './quimica/units';

export const SUBJECTS: Subject[] = [
  {
    id: 'algebra',
    title: 'Álgebra',
    tagline: 'Lógica, conjuntos, reales, funciones, trigonometría, exponenciales y logaritmos',
    units: [ALG_U1, ALG_U2, ALG_U3, ALG_U4, ALG_U5, ALG_U6]
  },
  {
    id: 'quimica',
    title: 'Química',
    tagline: 'Materia, tabla periódica, enlaces, nomenclatura, gases y estequiometría',
    units: [QUI_U1, QUI_U2, QUI_U3, QUI_U4]
  }
];

export const ALL_UNITS: Unit[] = SUBJECTS.flatMap((s) => s.units);
export const ALL_TOPICS: Topic[] = ALL_UNITS.flatMap((u) => u.topics);

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(ALL_UNITS.map((u) => [u.id, u]));
export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(ALL_TOPICS.map((t) => [t.id, t]));
export const UNIT_OF_TOPIC: Record<string, Unit> = Object.fromEntries(ALL_UNITS.flatMap((u) => u.topics.map((t) => [t.id, u])));
export const SUBJECT_BY_ID: Record<string, Subject> = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

/** Etiqueta visible de un tema: numeración de la fuente o una marca de numeración irregular. */
export function topicLabel(t: Topic): string {
  return t.source.originalLabel ?? '5.·';
}
