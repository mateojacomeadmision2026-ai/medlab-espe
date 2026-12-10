import { describe, it, expect } from 'vitest';
import { compile, findRoots, intervalsWhere, sampleFunction, nthRoot } from '../src/lib/expr';

describe('expresiones y gráficas', () => {
  it('evalúa con valores conocidos', () => {
    expect(compile('x^2 - 1')(3)).toBe(8);
    expect(compile('2x + 1')(4)).toBe(9);
    expect(compile('3(x+1)')(1)).toBe(6);
    expect(compile('|x - 2|')(-1)).toBe(3);
    expect(compile('sqrt(x)')(9)).toBe(3);
    expect(compile('√x')(16)).toBe(4);
    expect(compile('ent(x)')(-1.5)).toBe(-2);
    expect(compile('2^-1')(0)).toBe(0.5);
    expect(compile('-x^2')(3)).toBe(-9);
    expect(compile('logb(2, x)')(8)).toBeCloseTo(3);
    expect(compile('ln(e)')(0)).toBeCloseTo(1);
    expect(compile('sen(pi/6)')(0)).toBeCloseTo(0.5);
    expect(compile('x^(1/3)')(-8)).toBeCloseTo(-2);
    expect(nthRoot(-27, 3)).toBeCloseTo(-3);
    expect(Number.isNaN(nthRoot(-16, 4))).toBe(true);
  });
  it('respeta dominios', () => {
    expect(Number.isNaN(compile('1/x')(0))).toBe(true);
    expect(Number.isNaN(compile('sqrt(x)')(-1))).toBe(true);
    expect(Number.isNaN(compile('ln(x)')(0))).toBe(true);
    expect(Number.isNaN(compile('tan(x)')(Math.PI / 2))).toBe(true);
  });
  it('encuentra raíces', () => {
    const r = findRoots(compile('x^2 - 5x + 6'), -10, 10);
    expect(r.length).toBe(2);
    expect(r[0]).toBeCloseTo(2, 6);
    expect(r[1]).toBeCloseTo(3, 6);
    const d = findRoots(compile('(x-1)^2'), -5, 5);
    expect(d.length).toBe(1);
    expect(d[0]).toBeCloseTo(1, 4);
  });
  it('dominios como intervalos', () => {
    const sq = intervalsWhere((x) => Number.isFinite(compile('sqrt(x-2)')(x)), -10, 10);
    expect(sq.length).toBe(1);
    expect(sq[0].a).toBeCloseTo(2, 6);
    expect(sq[0].closedA).toBe(true);
    const inv = intervalsWhere((x) => Number.isFinite(compile('1/x')(x)), -10, 10);
    expect(inv.length).toBe(2);
    expect(inv[0].b).toBe(0);
    expect(inv[0].closedB).toBe(false);
  });
  it('corta la gráfica en discontinuidades (asíntota y saltos)', () => {
    expect(sampleFunction(compile('1/x'), -5, 5, 401).length).toBe(2);
    expect(sampleFunction(compile('ent(x)'), 0, 3.5, 700).length).toBe(4);
    expect(sampleFunction(compile('x^3'), -3, 3).length).toBe(1);
  });
});
