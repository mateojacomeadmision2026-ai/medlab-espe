import { describe, it, expect } from 'vitest';
import { ELEMENTS, BY_SYMBOL } from '../src/lib/elements';
import { groundState, nobleGasNotation, madelung, shells, lastElectronQuantumNumbers, configString } from '../src/lib/electron';
import { parseFormula, molarMass, balance, idealGas, combinedGas, gramsToGrams, limitingReagent, toAtm, toK } from '../src/lib/chem';
import { CATIONS, ANIONS, combine, NONMETAL_OX, nonmetalOxide } from '../src/lib/nomenclature';

const cat = (id: string) => CATIONS.find((c) => c.id === id)!;
const an = (id: string) => ANIONS.find((c) => c.id === id)!;

describe('tabla periódica', () => {
  it('118 elementos con posiciones correctas', () => {
    expect(ELEMENTS.length).toBe(118);
    expect(new Set(ELEMENTS.map((e) => `${e.row}-${e.col}`)).size).toBe(118);
    expect(BY_SYMBOL.Fe).toMatchObject({ z: 26, group: 8, period: 4 });
    expect(BY_SYMBOL.Hf).toMatchObject({ group: 4, period: 6 });
    expect(BY_SYMBOL.Og).toMatchObject({ group: 18, period: 7 });
    expect(BY_SYMBOL.B).toMatchObject({ group: 13, period: 2 });
    expect(BY_SYMBOL.Ce.row).toBe(9);
  });
  it('la suma de electrones por configuración es Z', () => {
    for (const e of ELEMENTS) expect(groundState(e.z).reduce((a, s) => a + s.e, 0), e.symbol).toBe(e.z);
  });
});

describe('distribución electrónica', () => {
  it('Madelung y gas noble', () => {
    expect(configString(madelung(8))).toBe('1s² 2s² 2p⁴');
    expect(nobleGasNotation(26)).toBe('[Ar] 4s² 3d⁶');
    expect(nobleGasNotation(24)).toBe('[Ar] 3d⁵ 4s¹');
    expect(nobleGasNotation(29)).toBe('[Ar] 3d¹⁰ 4s¹');
    expect(shells(11)).toEqual([2, 8, 1]);
    expect(shells(26)).toEqual([2, 8, 14, 2]);
  });
  it('números cuánticos del electrón diferencial', () => {
    expect(lastElectronQuantumNumbers(8)).toMatchObject({ n: 2, l: 1, ml: -1, ms: '−1/2' });
    expect(lastElectronQuantumNumbers(7)).toMatchObject({ n: 2, l: 1, ml: 1, ms: '+1/2' });
    expect(lastElectronQuantumNumbers(26)).toMatchObject({ n: 3, l: 2, ml: -2, ms: '−1/2' });
  });
});

describe('fórmulas y masa molar', () => {
  it('analiza fórmulas', () => {
    expect(parseFormula('Fe2(SO4)3')).toEqual({ Fe: 2, S: 3, O: 12 });
    expect(parseFormula('CuSO4·5H2O')).toEqual({ Cu: 1, S: 1, O: 9, H: 10 });
    expect(parseFormula('Ca(OH)2')).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(() => parseFormula('co2')).toThrow();
  });
  it('masas molares conocidas (g/mol)', () => {
    expect(molarMass('H2O').total).toBeCloseTo(18.015, 2);
    expect(molarMass('CO2').total).toBeCloseTo(44.009, 2);
    expect(molarMass('NaCl').total).toBeCloseTo(58.44, 2);
    expect(molarMass('C6H12O6').total).toBeCloseTo(180.156, 1);
    expect(molarMass('H2SO4').total).toBeCloseTo(98.07, 1);
  });
});

describe('balanceo algebraico', () => {
  const coef = (eq: string) => balance(eq).coefficients;
  it('ecuaciones conocidas', () => {
    expect(coef('H2 + O2 -> H2O')).toEqual([2, 1, 2]);
    expect(coef('Fe + O2 -> Fe2O3')).toEqual([4, 3, 2]);
    expect(coef('C3H8 + O2 -> CO2 + H2O')).toEqual([1, 5, 3, 4]);
    expect(coef('Al + HCl -> AlCl3 + H2')).toEqual([2, 6, 2, 3]);
    expect(coef('KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O')).toEqual([2, 16, 2, 2, 5, 8]);
    expect(coef('C6H12O6 + O2 = CO2 + H2O')).toEqual([1, 6, 6, 6]);
    expect(coef('Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O')).toEqual([3, 2, 1, 6]);
  });
  it('comprobación: átomos iguales a ambos lados', () => {
    for (const c of balance('Fe2O3 + CO -> Fe + CO2').check) expect(c.left).toBe(c.right);
  });
  it('rechaza ecuaciones imposibles', () => {
    expect(() => balance('H2 -> O2')).toThrow();
  });
});

describe('gases y estequiometría', () => {
  it('PV = nRT: 1 mol a CNPT ocupa 22.4 L', () => {
    expect(idealGas({ P: 1, V: null, n: 1, T: 273.15 }).value).toBeCloseTo(22.41, 2);
    expect(idealGas({ P: 2, V: 10, n: null, T: 300 }).value).toBeCloseTo(0.8125, 3);
  });
  it('Boyle y Charles con la ley combinada', () => {
    expect(combinedGas({ P: 1, V: 6, T: 300 }, { P: 3, V: null, T: 300 }).value).toBeCloseTo(2);
    expect(combinedGas({ P: 1, V: 2, T: 300 }, { P: 1, V: null, T: 600 }).value).toBeCloseTo(4);
  });
  it('conversiones de unidades', () => {
    expect(toAtm(760, 'mmHg')).toBeCloseTo(1);
    expect(toAtm(101.325, 'kPa')).toBeCloseTo(1);
    expect(toK(25, '°C')).toBeCloseTo(298.15);
  });
  it('gramos a gramos y reactivo limitante', () => {
    const b = balance('H2 + O2 -> H2O');
    const r = gramsToGrams(b, 0, 4.032, 2); // 2 mol H2 → 2 mol H2O
    expect(r.molesTarget).toBeCloseTo(2, 3);
    expect(r.massTarget).toBeCloseTo(36.03, 1);
    const lim = limitingReagent(b, [10, 32]); // 4.96 mol H2, 1 mol O2 → O2 limita
    expect(lim.limiting).toBe(1);
  });
});

describe('nomenclatura inorgánica', () => {
  it('fórmulas por neutralidad', () => {
    expect(combine(cat('Fe3'), an('O')).formula).toBe('Fe2O3');
    expect(combine(cat('Al'), an('SO4')).formula).toBe('Al2(SO4)3');
    expect(combine(cat('Ca'), an('OH')).formula).toBe('Ca(OH)2');
    expect(combine(cat('NH4'), an('PO4')).formula).toBe('(NH4)3PO4');
    expect(combine(cat('Na'), an('Cl')).formula).toBe('NaCl');
    expect(combine(cat('H'), an('SO4')).formula).toBe('H2SO4');
  });
  it('nombres', () => {
    const f = combine(cat('Fe3'), an('O'));
    expect(f.names).toEqual({ sistematica: 'trióxido de dihierro', stock: 'óxido de hierro(III)', tradicional: 'óxido férrico' });
    expect(combine(cat('Fe2'), an('Cl')).names.tradicional).toBe('cloruro ferroso');
    expect(combine(cat('Fe3'), an('Cl')).names.sistematica).toBe('tricloruro de hierro');
    expect(combine(cat('Na'), an('Cl')).names.stock).toBe('cloruro de sodio');
    expect(combine(cat('H'), an('Cl')).names.tradicional).toContain('ácido clorhídrico');
    expect(combine(cat('H'), an('NO3')).names.tradicional).toBe('ácido nítrico');
    expect(combine(cat('Cu2'), an('SO4')).names.stock).toBe('sulfato de cobre(II)');
  });
  it('óxidos ácidos', () => {
    const so3 = nonmetalOxide(NONMETAL_OX.find((x) => x.symbol === 'S' && x.state === 6)!);
    expect(so3.formula).toBe('SO3');
    expect(so3.names.sistematica).toBe('trióxido de azufre');
    const n2o5 = nonmetalOxide(NONMETAL_OX.find((x) => x.symbol === 'N' && x.state === 5)!);
    expect(n2o5.formula).toBe('N2O5');
    expect(n2o5.names.sistematica).toBe('pentóxido de dinitrógeno');
    const cl2o7 = nonmetalOxide(NONMETAL_OX.find((x) => x.symbol === 'Cl' && x.state === 7)!);
    expect(cl2o7.names.sistematica).toBe('heptóxido de dicloro');
    expect(nonmetalOxide(NONMETAL_OX[0]).names.sistematica).toBe('monóxido de carbono');
  });
});
