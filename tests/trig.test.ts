import { describe, it, expect } from 'vitest';
import { exactValue, trig, solveRight, solveOblique, solveEquation, solveInequality, IDENTITIES, radLatex } from '../src/lib/trig';
import { compile } from '../src/lib/expr';

describe('trigonometría', () => {
  it('valores exactos de ángulos notables', () => {
    expect(exactValue('sin', 30)).toBe('\\frac{1}{2}');
    expect(exactValue('cos', 60)).toBe('\\frac{1}{2}');
    expect(exactValue('sin', 210)).toBe('-\\frac{1}{2}');
    expect(exactValue('cos', 135)).toBe('-\\frac{\\sqrt{2}}{2}');
    expect(exactValue('tan', 90)).toBeNull();
    expect(exactValue('tan', 120)).toBe('-\\sqrt{3}');
    expect(exactValue('sec', 60)).toBe('2');
    expect(exactValue('csc', 0)).toBeNull();
    expect(exactValue('cot', 45)).toBe('1');
  });
  it('las seis funciones coinciden con sus definiciones', () => {
    const x = 0.7;
    expect(trig('sec', x)).toBeCloseTo(1 / Math.cos(x));
    expect(trig('csc', x)).toBeCloseTo(1 / Math.sin(x));
    expect(trig('cot', x)).toBeCloseTo(1 / Math.tan(x));
    expect(Number.isNaN(trig('tan', Math.PI / 2))).toBe(true);
  });
  it('triángulo rectángulo 3-4-5', () => {
    const r = solveRight({ a: 3, b: 4 });
    expect(r.solutions[0].c).toBeCloseTo(5);
    expect(r.solutions[0].A).toBeCloseTo(36.8699, 3);
  });
  it('oblicuángulos: LLL, LAL, ALA y caso ambiguo', () => {
    const lll = solveOblique({ a: 7, b: 8, c: 9 });
    const t = lll.solutions[0];
    expect(t.A + t.B + t.C).toBeCloseTo(180);
    const lal = solveOblique({ b: 5, c: 7, A: 60 });
    expect(lal.solutions[0].a).toBeCloseTo(Math.sqrt(39), 6);
    const ala = solveOblique({ A: 40, B: 60, c: 10 });
    expect(ala.solutions[0].C).toBeCloseTo(80);
    expect(ala.solutions[0].a / Math.sin((40 * Math.PI) / 180)).toBeCloseTo(10 / Math.sin((80 * Math.PI) / 180));
    const amb = solveOblique({ a: 6, b: 8, A: 30 });
    expect(amb.solutions.length).toBe(2);
    const none = solveOblique({ a: 2, b: 8, A: 30 });
    expect(none.solutions.length).toBe(0);
    expect(solveOblique({ a: 1, b: 2, c: 5 }).error).toBeTruthy();
  });
  it('ecuaciones en [0, 2π)', () => {
    const s = solveEquation('sin', 0.5);
    expect(s.length).toBe(2);
    expect(s[0]).toBeCloseTo(Math.PI / 6);
    expect(s[1]).toBeCloseTo((5 * Math.PI) / 6);
    expect(solveEquation('cos', 2)).toEqual([]);
    expect(solveEquation('tan', 1).map((v) => radLatex(v))).toEqual(['\\frac{\\pi}{4}', '\\frac{5\\pi}{4}']);
    expect(solveEquation('sin', 1).length).toBe(1);
  });
  it('inecuaciones', () => {
    const iv = solveInequality('sin', '>', 0.5);
    expect(iv.length).toBe(1);
    expect(iv[0].a).toBeCloseTo(Math.PI / 6);
    expect(iv[0].b).toBeCloseTo((5 * Math.PI) / 6);
    expect(iv[0].closedA).toBe(false);
    const c = solveInequality('cos', '≥', 0);
    expect(c.length).toBe(2);
    expect(c[0].a).toBe(0);
    expect(c[0].closedA).toBe(true);
    expect(c[0].b).toBeCloseTo(Math.PI / 2);
    expect(c[0].closedB).toBe(true);
    const pt = solveInequality('sin', '≥', 1);
    expect(pt.length).toBe(1);
    expect(pt[0].a).toBeCloseTo(Math.PI / 2);
    expect(pt[0].b).toBeCloseTo(Math.PI / 2);
  });
  it('identidades verificadas numéricamente', () => {
    for (const id of IDENTITIES) {
      const l = compile(id.lhs);
      const r = compile(id.rhs);
      for (const x of [0.3, 1.1, 2.5, -0.8, 4]) expect(l(x), id.name).toBeCloseTo(r(x), 9);
    }
  });
});
