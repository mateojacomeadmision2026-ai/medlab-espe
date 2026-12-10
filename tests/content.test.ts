import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { SUBJECTS, ALL_UNITS, ALL_TOPICS } from '../src/data/catalog';
import { QUESTIONS } from '../src/data/questions';
import { splitRich, KATEX_MACROS } from '../src/lib/rich';
import { LAB_IDS } from '../src/labs/ids';
import { GENERATORS } from '../src/lib/generators';
import { findRoots, compile } from '../src/lib/expr';
import { balance, molarMass } from '../src/lib/chem';
import type { Topic } from '../src/data/types';

/** Catálogo exigido (IDs internos). La numeración original se valida aparte. */
const EXPECTED: Record<string, string[]> = {
  'alg-1': ['alg-1-1', 'alg-1-2', 'alg-1-3'],
  'alg-2': ['alg-2-1', 'alg-2-2', 'alg-2-3'],
  'alg-3': ['alg-3-1', 'alg-3-2', 'alg-3-3'],
  'alg-4': ['alg-4-1', 'alg-4-2', 'alg-4-3', 'alg-4-4', 'alg-4-5', 'alg-4-6'],
  'alg-5': ['alg-5-1', 'alg-5-2', 'alg-5-3', 'alg-5-r', 'alg-5-i', 'alg-5-v', 'alg-5-e'],
  'alg-6': ['alg-6-1', 'alg-6-2'],
  'qui-1': ['qui-1-1', 'qui-1-2', 'qui-1-3', 'qui-1-4'],
  'qui-2': ['qui-2-1', 'qui-2-4'],
  'qui-3': ['qui-3-1', 'qui-3-2'],
  'qui-4': ['qui-4-1', 'qui-4-2', 'qui-4-3']
};

function richStrings(t: Topic): string[] {
  return [
    t.summary,
    ...t.levels.basico,
    ...t.levels.intermedio,
    ...t.levels.ampliado,
    ...t.easy,
    ...(t.pitfalls ?? []),
    ...t.glossary.map((g) => g.def),
    ...t.examples.flatMap((e) => [e.title, ...e.data, e.theory, e.setup ?? '', ...e.steps, e.result, e.interpretation, e.check])
  ];
}

function renderAll(s: string) {
  for (const p of splitRich(s)) {
    if (p.k === 'math') katex.renderToString(p.v, { throwOnError: true, displayMode: p.display, macros: { ...KATEX_MACROS }, strict: 'ignore' });
  }
}

describe('catálogo', () => {
  it('2 asignaturas y 10 unidades (6 + 4)', () => {
    expect(SUBJECTS.map((s) => s.id)).toEqual(['algebra', 'quimica']);
    expect(SUBJECTS[0].units.length).toBe(6);
    expect(SUBJECTS[1].units.length).toBe(4);
    expect(ALL_UNITS.length).toBe(10);
  });
  it('cada unidad contiene exactamente los subtemas del temario', () => {
    for (const u of ALL_UNITS) expect(u.topics.map((t) => t.id), u.id).toEqual(EXPECTED[u.id]);
    expect(ALL_TOPICS.length).toBe(35);
  });
  it('IDs únicos y procedencia registrada', () => {
    const ids = [...ALL_UNITS.map((u) => u.id), ...ALL_TOPICS.map((t) => t.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of ALL_TOPICS) expect(t.source.doc).toMatch(/ESPE SII-2026/);
  });
  it('numeración original: sin inventar 2.2/2.3 ni numerar los apartados irregulares de trigonometría', () => {
    const labels = ALL_UNITS.filter((u) => u.subject === 'quimica').flatMap((u) => u.topics.map((t) => t.source.originalLabel));
    expect(labels).not.toContain('2.2');
    expect(labels).not.toContain('2.3');
    const qui2 = ALL_UNITS.find((u) => u.id === 'qui-2')!;
    expect(qui2.topics.map((t) => t.source.originalLabel)).toEqual(['2.1', '2.4']);
    const trigIrregular = ALL_UNITS.find((u) => u.id === 'alg-5')!.topics.filter((t) => t.source.originalLabel === null);
    expect(trigIrregular.length).toBe(4);
    trigIrregular.forEach((t) => expect(t.source.note).toMatch(/irregular/));
  });
  it('cada tema tiene contenido real en los tres niveles, ejemplos completos y glosario', () => {
    for (const t of ALL_TOPICS) {
      expect(t.levels.basico.length, t.id).toBeGreaterThanOrEqual(2);
      expect(t.levels.intermedio.length, t.id).toBeGreaterThanOrEqual(2);
      expect(t.levels.ampliado.length, t.id).toBeGreaterThanOrEqual(2);
      expect(t.easy.length, t.id).toBeGreaterThanOrEqual(1);
      expect(t.examples.length, t.id).toBeGreaterThanOrEqual(1);
      expect(t.glossary.length, t.id).toBeGreaterThanOrEqual(3);
      for (const e of t.examples) {
        for (const f of [e.theory, e.result, e.interpretation, e.check]) expect(f.length, t.id).toBeGreaterThan(5);
        expect(e.steps.length, t.id).toBeGreaterThanOrEqual(1);
        expect(e.data.length, t.id).toBeGreaterThanOrEqual(1);
      }
      const text = richStrings(t).join(' ');
      expect(text.length, t.id).toBeGreaterThan(1200);
    }
  });
  it('todas las fórmulas se renderizan con KaTeX sin errores', () => {
    for (const t of ALL_TOPICS) for (const s of richStrings(t)) expect(() => renderAll(s), `${t.id}: ${s.slice(0, 60)}`).not.toThrow();
    for (const q of QUESTIONS) for (const s of [q.prompt, ...q.options, q.explanation, ...(q.feedback ?? [])]) expect(() => renderAll(s), q.id).not.toThrow();
  });
  it('laboratorios y generadores referenciados existen', () => {
    for (const t of ALL_TOPICS) {
      expect(t.labs.length, t.id).toBeGreaterThanOrEqual(1);
      for (const l of t.labs) expect(LAB_IDS as readonly string[], `${t.id} → ${l.labId}`).toContain(l.labId);
      if (t.generator) expect(GENERATORS[t.generator], t.generator).toBeDefined();
    }
  });
});

describe('preguntas', () => {
  it('al menos 2 por unidad, 4 opciones distintas, una correcta y justificación', () => {
    for (const u of ALL_UNITS) expect(QUESTIONS.filter((q) => q.unitId === u.id).length, u.id).toBeGreaterThanOrEqual(2);
    const ids = QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of QUESTIONS) {
      expect(q.options.length).toBe(4);
      expect(new Set(q.options).size, q.id).toBe(4);
      expect([0, 1, 2, 3]).toContain(q.correct);
      expect(q.explanation.length).toBeGreaterThan(20);
      if (q.topicId) expect(ALL_TOPICS.map((t) => t.id)).toContain(q.topicId);
      if (q.feedback) expect(q.feedback[q.correct]).toBe('');
    }
  });
  it('las respuestas numéricas coinciden con los motores de cálculo', () => {
    const ans = (id: string) => {
      const q = QUESTIONS.find((x) => x.id === id)!;
      return q.options[q.correct];
    };
    expect(ans('q-alg3-1')).toBe(String(4 + 19 * 3));
    expect(ans('q-alg4-4')).toBe(String(compile('(x+1)^2')(2)));
    expect(ans('q-alg5-4')).toBe(String(Math.hypot(6, 8)));
    expect(ans('q-alg6-1')).toBe(String(Math.log2(32)));
    expect(ans('q-alg6-2')).toContain(String(3 ** 2 + 1));
    const roots = findRoots(compile('x^2-6x+5'), -10, 10);
    expect(roots.map((x) => Math.round(x))).toEqual([1, 5]);
    expect(ans('q-qui1-3')).toContain(molarMass('H2O').total.toFixed(3));
    const b = balance('Fe + O2 -> Fe2O3');
    expect(ans('q-qui4-1')).toBe(`$${b.coefficients.join(', ')}$`);
    expect(ans('q-qui3-2')).toBe(`${(1 * 6) / 3} L`);
  });
});

describe('generadores deterministas', () => {
  it('producen ejemplos completos y reproducibles', () => {
    for (const [id, g] of Object.entries(GENERATORS)) {
      for (let seed = 1; seed <= 40; seed++) {
        const e = g(seed);
        expect(e.steps.length, id).toBeGreaterThan(0);
        expect(e.result, id).toBeTruthy();
        expect(JSON.stringify(g(seed))).toBe(JSON.stringify(e));
        for (const s of [e.title, ...e.data, e.theory, e.setup ?? '', ...e.steps, e.result, e.interpretation, e.check]) expect(() => renderAll(s), `${id}#${seed}: ${s}`).not.toThrow();
      }
    }
  });
});
