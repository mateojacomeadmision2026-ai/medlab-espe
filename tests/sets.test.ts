import { describe, it, expect } from 'vitest';
import { parseSetExpr, regionsOf, evalWithElements, setExprToText } from '../src/lib/sets';

describe('conjuntos', () => {
  const sets = { U: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], A: [1, 2, 3, 4, 5], B: [4, 5, 6, 7], C: [1, 5, 7, 9] };
  it('operaciones con elementos', () => {
    expect(evalWithElements(parseSetExpr('A ∪ B'), sets)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(evalWithElements(parseSetExpr('A ∩ B'), sets)).toEqual([4, 5]);
    expect(evalWithElements(parseSetExpr('A − B'), sets)).toEqual([1, 2, 3]);
    expect(evalWithElements(parseSetExpr('A Δ B'), sets)).toEqual([1, 2, 3, 6, 7]);
    expect(evalWithElements(parseSetExpr("A'"), sets)).toEqual([6, 7, 8, 9, 10]);
    expect(evalWithElements(parseSetExpr('(A ∪ B) ∩ C'), sets)).toEqual([1, 5, 7]);
  });
  it('regiones de Venn de 2 y 3 conjuntos', () => {
    expect([...regionsOf(parseSetExpr('A ∩ B'), 2)]).toEqual([3]);
    expect([...regionsOf(parseSetExpr('A − B'), 2)]).toEqual([1]);
    expect([...regionsOf(parseSetExpr('A Δ B'), 2)].sort()).toEqual([1, 2]);
    expect([...regionsOf(parseSetExpr('(A ∪ B)ᶜ'), 2)]).toEqual([0]);
    expect(regionsOf(parseSetExpr('A ∩ B ∩ C'), 3)).toEqual(new Set([7]));
  });
  it('De Morgan en regiones', () => {
    const l = regionsOf(parseSetExpr('(A ∪ B)ᶜ'), 3);
    const r = regionsOf(parseSetExpr("A' ∩ B'"), 3);
    expect([...l].sort()).toEqual([...r].sort());
  });
  it('texto y errores', () => {
    expect(setExprToText(parseSetExpr('(A u B) n C'))).toBe('(A ∪ B) ∩ C');
    expect(() => parseSetExpr('A ∪')).toThrow();
  });
});

import { combineIntervals } from '../src/lib/intervals';
describe('intervalos', () => {
  const P = (a: number, b: number, ca: boolean, cb: boolean) => ({ a, b, ca, cb });
  it('intersección, unión y diferencia exactas', () => {
    expect(combineIntervals(P(1, 5, true, false), P(3, 8, false, true), 'n')).toEqual([P(3, 5, false, false)]);
    expect(combineIntervals(P(1, 5, true, false), P(3, 8, false, true), 'u')).toEqual([P(1, 8, true, true)]);
    expect(combineIntervals(P(1, 5, true, false), P(3, 8, false, true), 'd')).toEqual([P(1, 3, true, true)]);
    expect(combineIntervals(P(1, 2, true, true), P(4, 5, true, true), 'n')).toEqual([]);
    expect(combineIntervals(P(-Infinity, 2, false, true), P(2, Infinity, true, false), 'n')).toEqual([P(2, 2, true, true)]);
    expect(combineIntervals(P(-Infinity, 0, false, false), P(0, Infinity, false, false), 'u')).toEqual([P(-Infinity, 0, false, false), P(0, Infinity, false, false)]);
  });
});
