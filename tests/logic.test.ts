import { describe, it, expect } from 'vitest';
import { parseLogic, truthTable, classify, equivalent, LAWS, toText, evaluate } from '../src/lib/logic';

describe('lógica proposicional', () => {
  it('tablas de los conectivos básicos (primera fila VV)', () => {
    const col = (s: string) => truthTable(parseLogic(s)).result.map((v) => (v ? 'V' : 'F')).join('');
    expect(col('¬p')).toBe('FV');
    expect(col('p ∧ q')).toBe('VFFF');
    expect(col('p ∨ q')).toBe('VVVF');
    expect(col('p → q')).toBe('VFVV');
    expect(col('p ↔ q')).toBe('VFFV');
    expect(col('p ↓ q')).toBe('FFFV'); // conjunción negativa: ni p ni q
    expect(col('p ⊻ q')).toBe('FVVF');
  });
  it('acepta notación ASCII', () => {
    expect(truthTable(parseLogic('~p | q')).result).toEqual(truthTable(parseLogic('p -> q')).result);
    expect(truthTable(parseLogic('p <-> q')).result).toEqual(truthTable(parseLogic('p ↔ q')).result);
  });
  it('precedencia: ∧ antes que ∨, → asociativa a la derecha', () => {
    const t = parseLogic('p ∨ q ∧ r');
    expect(toText(t)).toBe('p ∨ (q ∧ r)');
    expect(toText(parseLogic('p → q → r'))).toBe('p → (q → r)');
  });
  it('clasifica tautología, contradicción y contingencia', () => {
    expect(classify(truthTable(parseLogic('p ∨ ¬p')).result)).toBe('tautologia');
    expect(classify(truthTable(parseLogic('p ∧ ¬p')).result)).toBe('contradiccion');
    expect(classify(truthTable(parseLogic('p → q')).result)).toBe('contingencia');
    expect(classify(truthTable(parseLogic('[(p → q) ∧ p] → q')).result)).toBe('tautologia'); // modus ponens
  });
  it('todas las leyes del álgebra proposicional son equivalencias', () => {
    for (const law of LAWS) {
      expect(equivalent(parseLogic(law.left), parseLogic(law.right)).equivalent, law.name).toBe(true);
    }
  });
  it('detecta no equivalencias con contraejemplo', () => {
    const r = equivalent(parseLogic('p → q'), parseLogic('q → p'));
    expect(r.equivalent).toBe(false);
    expect(r.counterexample).toBeDefined();
  });
  it('8 filas con 3 variables y errores de sintaxis', () => {
    expect(truthTable(parseLogic('(p ∧ q) → r')).rows).toBe(8);
    expect(() => parseLogic('p ∧')).toThrow();
    expect(() => parseLogic('(p ∨ q')).toThrow();
    expect(evaluate(parseLogic('V ∧ p'), { p: true })).toBe(true);
  });
});
