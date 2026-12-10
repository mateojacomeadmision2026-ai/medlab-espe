import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import { molarMass, formulaLatex, balance, balancedLatex, gramsToGrams, limitingReagent, AVOGADRO } from '../lib/chem';
import { BY_SYMBOL } from '../lib/elements';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

function MolarMass() {
  const [f, setF] = useState('C6H12O6');
  const [g, setG] = useState('45');
  const res = useMemo(() => {
    try {
      return { mm: molarMass(f) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [f]);
  const grams = Number(g.replace(',', '.'));
  return (
    <div className="card">
      <label className="field">
        <span>Fórmula (admite paréntesis e hidratos: Ca(OH)2, CuSO4·5H2O)</span>
        <input className="input mono" value={f} onChange={(e) => setF(e.target.value)} data-testid="mm-input" autoCapitalize="off" spellCheck={false} />
      </label>
      <div className="chips" style={{ marginBottom: 10 }}>
        {['H2O', 'NaCl', 'CO2', 'C6H12O6', 'H2SO4', 'Ca(OH)2', 'Al2(SO4)3', 'CuSO4·5H2O', 'NaHCO3'].map((x) => (
          <button key={x} className="chip" onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      {'error' in res ? (
        <p className="err">{res.error}</p>
      ) : (
        <>
          <div className="table-scroll">
            <table className="tt">
              <thead>
                <tr>
                  <th>Elemento</th>
                  <th>Átomos</th>
                  <th>Masa atómica</th>
                  <th>Subtotal</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                {res.mm.rows.map((r) => (
                  <tr key={r.symbol}>
                    <td>
                      {r.symbol} <span className="muted small">{BY_SYMBOL[r.symbol].name}</span>
                    </td>
                    <td>{r.count}</td>
                    <td>{r.mass}</td>
                    <td>{fmt(r.subtotal, 3)}</td>
                    <td>{fmt(r.percent, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 19, margin: '10px 0' }} data-testid="mm-result">
            <Tex tex={`M(${formulaLatex(f)}) = ${fmtTex(res.mm.total, 3)}\\ \\text{g/mol}`} />
          </p>
          <label className="field">
            <span>Masa de muestra (g)</span>
            <input className="input" inputMode="decimal" value={g} onChange={(e) => setG(e.target.value)} />
          </label>
          {Number.isFinite(grams) && grams > 0 && (
            <p style={{ margin: 0 }}>
              <Tex tex={`n = \\dfrac{m}{M} = \\dfrac{${fmtTex(grams)}\\ \\text{g}}{${fmtTex(res.mm.total, 3)}\\ \\text{g/mol}} = ${fmtTex(grams / res.mm.total, 4)}\\ \\text{mol}`} />
              <br />
              <Tex tex={`N = n \\cdot N_A = ${fmtTex(grams / res.mm.total, 4)} \\times 6.022\\times 10^{23} = ${fmtTex((grams / res.mm.total) * AVOGADRO, 4)}\\ \\text{partículas}`} />
            </p>
          )}
        </>
      )}
    </div>
  );
}

function Stoich() {
  const [eq, setEq] = useState('N2 + H2 -> NH3');
  const [given, setGiven] = useState(0);
  const [target, setTarget] = useState(2);
  const [mass, setMass] = useState('28');
  const [m1, setM1] = useState('10');
  const [m2, setM2] = useState('64');
  const [real, setReal] = useState('');
  const res = useMemo(() => {
    try {
      return { b: balance(eq) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [eq]);
  if ('error' in res) {
    return (
      <div className="card">
        <EqInput eq={eq} setEq={setEq} />
        <p className="err">{res.error}</p>
      </div>
    );
  }
  const b = res.b;
  const species = [...b.reactants, ...b.products];
  const gi = Math.min(given, species.length - 1);
  const ti = Math.min(target, species.length - 1);
  const m = Number(mass.replace(',', '.'));
  const s = Number.isFinite(m) && m > 0 ? gramsToGrams(b, gi, m, ti) : null;
  const G = formulaLatex(species[gi]);
  const T = formulaLatex(species[ti]);
  const two = b.reactants.length === 2;
  const lim = two ? limitingReagent(b, [Number(m1), Number(m2)]) : null;
  const firstProduct = b.reactants.length;
  const theo = lim ? lim.extent * b.coefficients[firstProduct] * molarMass(species[firstProduct]).total : 0;
  const realN = Number(real.replace(',', '.'));
  return (
    <>
      <div className="card">
        <EqInput eq={eq} setEq={setEq} />
        <p style={{ fontSize: 18 }}>
          <Tex tex={balancedLatex(b)} />
        </p>
        <div className="grid-2">
          <label className="field">
            <span>Dato (sustancia conocida)</span>
            <select className="input" value={gi} onChange={(e) => setGiven(Number(e.target.value))} data-testid="st-given">
              {species.map((f, j) => (
                <option key={j} value={j}>
                  {f}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Incógnita</span>
            <select className="input" value={ti} onChange={(e) => setTarget(Number(e.target.value))} data-testid="st-target">
              {species.map((f, j) => (
                <option key={j} value={j}>
                  {f}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="field">
          <span>Masa del dato (g)</span>
          <input className="input" inputMode="decimal" value={mass} onChange={(e) => setMass(e.target.value)} data-testid="st-mass" />
        </label>
        {s && (
          <>
            <span className="eyebrow">Factores de conversión</span>
            <p className="math-scroll" data-testid="st-chain">
              <Tex
                display
                tex={`${fmtTex(m)}\\,\\text{g}\\ ${G} \\times \\dfrac{1\\ \\text{mol}\\ ${G}}{${fmtTex(s.mmGiven, 3)}\\ \\text{g}\\ ${G}} \\times \\dfrac{${s.ratio[0]}\\ \\text{mol}\\ ${T}}{${s.ratio[1]}\\ \\text{mol}\\ ${G}} \\times \\dfrac{${fmtTex(s.mmTarget, 3)}\\ \\text{g}\\ ${T}}{1\\ \\text{mol}\\ ${T}} = ${fmtTex(s.massTarget, 4)}\\ \\text{g}\\ ${T}`}
              />
            </p>
            <p className="small" style={{ margin: 0 }}>
              Moles del dato: {fmt(s.molesGiven, 4)} mol → moles de la incógnita: {fmt(s.molesTarget, 4)} mol. Las unidades se cancelan en cadena: g → mol → mol → g.
            </p>
          </>
        )}
      </div>
      {two && lim && (
        <div className="card">
          <strong>Reactivo limitante</strong>
          <div className="grid-2" style={{ marginTop: 8 }}>
            <label className="field">
              <span>Masa de {b.reactants[0]} (g)</span>
              <input className="input" inputMode="decimal" value={m1} onChange={(e) => setM1(e.target.value)} data-testid="lim-1" />
            </label>
            <label className="field">
              <span>Masa de {b.reactants[1]} (g)</span>
              <input className="input" inputMode="decimal" value={m2} onChange={(e) => setM2(e.target.value)} data-testid="lim-2" />
            </label>
          </div>
          {lim.perReactant.every(Number.isFinite) && lim.perReactant.every((v) => v > 0) ? (
            <>
              {b.reactants.map((f, j) => (
                <p key={j} style={{ margin: '4px 0' }}>
                  <Tex tex={`\\dfrac{n(${formulaLatex(f)})}{${b.coefficients[j]}} = \\dfrac{${fmtTex(Number(j ? m2 : m1) / molarMass(f).total, 4)}}{${b.coefficients[j]}} = ${fmtTex(lim.perReactant[j], 4)}`} />
                </p>
              ))}
              <p data-testid="lim-result">
                Limitante: <strong>{b.reactants[lim.limiting]}</strong> (menor cociente). Producto teórico de {species[firstProduct]}: <strong>{fmt(theo, 4)} g</strong>.
              </p>
              <label className="field">
                <span>Masa real obtenida (g) para calcular el rendimiento</span>
                <input className="input" inputMode="decimal" value={real} onChange={(e) => setReal(e.target.value)} />
              </label>
              {realN > 0 && (
                <p style={{ margin: 0 }}>
                  <Tex tex={`\\%\\,\\text{rend} = \\dfrac{${fmtTex(realN)}}{${fmtTex(theo, 4)}} \\times 100 = ${fmtTex((100 * realN) / theo, 2)}\\,\\%`} />
                  {realN > theo && <span className="err"> (mayor que el teórico: revisa los datos)</span>}
                </p>
              )}
            </>
          ) : (
            <p className="err">Escribe masas positivas.</p>
          )}
        </div>
      )}
    </>
  );
}

function EqInput({ eq, setEq }: { eq: string; setEq: (s: string) => void }) {
  return (
    <>
      <label className="field">
        <span>Ecuación (se balancea automáticamente)</span>
        <input className="input mono" value={eq} onChange={(e) => setEq(e.target.value)} data-testid="st-eq" autoCapitalize="off" spellCheck={false} />
      </label>
      <div className="chips" style={{ marginBottom: 8 }}>
        {['N2 + H2 -> NH3', 'H2 + O2 -> H2O', 'CH4 + O2 -> CO2 + H2O', 'C6H12O6 + O2 -> CO2 + H2O', 'CaCO3 -> CaO + CO2', 'Zn + HCl -> ZnCl2 + H2'].map((x) => (
          <button key={x} className="chip" onClick={() => setEq(x)}>
            {x}
          </button>
        ))}
      </div>
    </>
  );
}

export default function StoichLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'mm' | 'st'>(preset === 'masa-molar' ? 'mm' : 'st');
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'mm', label: 'Masa molar y mol' }, { value: 'st', label: 'Estequiometría' }]} />
      {mode === 'mm' ? <MolarMass /> : <Stoich />}
    </div>
  );
}
