// Modelo de datos de MedLab ESPE. Todo el contenido vive como datos tipados con IDs únicos.

export type SubjectId = 'algebra' | 'quimica';

export interface Source {
  /** Documento de procedencia (temario visible en las capturas aportadas por el usuario). */
  doc: string;
  /** Numeración tal como aparece en la captura; null si la fuente no la da de forma fiable. */
  originalLabel: string | null;
  note?: string;
}

/** Texto enriquecido: admite $…$ (fórmula en línea), $$…$$ (fórmula en bloque) y **negrita**. */
export type Rich = string;

export interface WorkedExample {
  title: string;
  /** Datos del problema. */
  data: Rich[];
  /** Teoría o fórmula que se usa. */
  theory: Rich;
  /** Despeje o planteamiento (opcional). */
  setup?: Rich;
  /** Pasos completos. */
  steps: Rich[];
  /** Resultado final. */
  result: Rich;
  /** Interpretación en palabras. */
  interpretation: Rich;
  /** Comprobación del resultado. */
  check: Rich;
}

export interface GlossaryTerm {
  term: string;
  def: Rich;
}

export interface LabLink {
  labId: string;
  /** Preajuste que el laboratorio entiende (por ejemplo, una familia de funciones). */
  preset?: string;
  label: string;
}

export interface Topic {
  id: string;
  title: string;
  source: Source;
  summary: Rich;
  levels: {
    basico: Rich[];
    intermedio: Rich[];
    ampliado: Rich[];
  };
  /** Versión "Explícamelo fácil" (analogía, lenguaje cotidiano). */
  easy: Rich[];
  examples: WorkedExample[];
  glossary: GlossaryTerm[];
  labs: LabLink[];
  /** Generador determinista de ejemplos adicionales (ver lib/generators). */
  generator?: string;
  /** Errores frecuentes. */
  pitfalls?: Rich[];
}

export interface Unit {
  id: string;
  subject: SubjectId;
  number: number;
  title: string;
  source: Source;
  topics: Topic[];
}

export interface Subject {
  id: SubjectId;
  title: string;
  tagline: string;
  units: Unit[];
}

export interface Question {
  id: string;
  unitId: string;
  topicId?: string;
  prompt: Rich;
  options: [Rich, Rich, Rich, Rich];
  correct: 0 | 1 | 2 | 3;
  /** Justificación de la respuesta correcta. */
  explanation: Rich;
  /** Pista breve por cada distractor (mismo orden que options; la correcta puede ir vacía). */
  feedback?: [Rich, Rich, Rich, Rich];
}

export const SOURCE_DOC = 'Temario de admisión ESPE SII-2026 (capturas aportadas por el usuario)';
