import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { balance, balancedLatex, classifyReaction, formulaLatex, molarMass } from '../lib/chem';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

const EXAMPLES = [
  'H2 + O2 -> H2O',
  'Fe + O2 -> Fe2O3',
  'C3H8 + O2 -> CO2 + H2O',
  'Al + HCl -> AlCl3 + H2',
  'CaCO3 -> CaO + CO2',
  'AgNO3 + NaCl -> AgCl + NaNO3',
  'Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O',
  'C6H12O6 + O2 -> CO2 + H2O',
  'KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O',
  'Cu + HNO3 -> Cu(NO3)2 + NO + H2O'
];

export default function BalanceLab({ preset }: LabProps) {
  const [eq, setEq] = useState(preset === 'masas' ? 'CH4 + O2 -> CO2 + H2O' : 'C3H8 + O2 -> CO2 + H2O');
  const res = useMemo(() => {
    try {
      return { b: balance(eq) };
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [eq]);
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  return (
    <div>
      <div className="card">
        <label className="field">
          <span>Ecuación (separa con + y usa → o -&gt;; respeta mayúsculas: Co ≠ CO)</span>
          <input className="input mono" value={eq} onChange={(e) => setEq(e.target.value)} data-testid="balance-input" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        </label>
        <div className="chips">
          {EXAMPLES.map((x) => (
            <button key={x} className="chip" onClick={() => setEq(x)}>
              {x}
            </button>
          ))}
        </div>
      </div>
      {'error' in res ? (
        <div className="card">
          <p className="err" style={{ margin: 0 }}>{res.error}</p>
        </div>
      ) : (
        (() => {
          const b = res.b;
          const species = [...b.reactants, ...b.products];
          const nR = b.reactants.length;
          const masses = species.map((f, j) => molarMass(f).total * b.coefficients[j]);
          const mL = masses.slice(0, nR).reduce((s, v) => s + v, 0);
          const mP = masses.slice(nR).reduce((s, v) => s + v, 0);
          return (
            <>
              <div className="card">
                <span className="eyebrow">Ecuación balanceada</span>
                <p style={{ fontSize: 19, margin: '6px 0' }} data-testid="balanced">
                  <Tex tex={balancedLatex(b)} />
                </p>
                <span className="pill">{classifyReaction(b.reactants, b.products).join(' · ')}</span>
              </div>
              <div className="card">
                <strong>Método algebraico</strong>
                <p className="small" style={{ margin: '6px 0' }}>
                  1) Se asigna una letra a cada coeficiente:
                </p>
                <p>
                  <Tex tex={`${b.reactants.map((f, j) => `${letters[j]}\\,${formulaLatex(f)}`).join(' + ')} \\to ${b.products.map((f, j) => `${letters[j + nR]}\\,${formulaLatex(f)}`).join(' + ')}`} />
                </p>
                <p className="small" style={{ margin: '6px 0' }}>2) Una ecuación por elemento (átomos a la izquierda = átomos a la derecha):</p>
                {b.systemLatex.map((s, i) => (
                  <p key={i} style={{ margin: '2px 0' }}>
                    <Tex tex={s} />
                  </p>
                ))}
                <p className="small" style={{ margin: '8px 0 4px' }}>3) Se resuelve el sistema y se toman los enteros positivos más pequeños:</p>
                <p>
                  <Tex tex={b.coefficients.map((c, j) => `${letters[j]} = ${c}`).join(',\\; ')} />
                </p>
              </div>
              <div className="card">
                <strong>Comprobación de átomos</strong>
                <div className="table-scroll" style={{ marginTop: 8 }}>
                  <table className="tt" data-testid="atom-check">
                    <thead>
                      <tr>
                        <th>Elemento</th>
                        <th>Reactivos</th>
                        <th>Productos</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {b.check.map((c) => (
                        <tr key={c.element}>
                          <td>{c.element}</td>
                          <td>{c.left}</td>
                          <td>{c.right}</td>
                          <td className={c.left === c.right ? 'v' : 'f'}>{c.left === c.right ? '✓' : '✗'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="small" style={{ marginTop: 10, marginBottom: 0 }} data-testid="mass-check">
                  <b>Ley de Lavoisier:</b> masa de reactivos = {fmt(mL, 3)} g; masa de productos = {fmt(mP, 3)} g (por los moles indicados en los coeficientes) {Math.abs(mL - mP) < 1e-6 ? '✓ se conserva' : ''}.
                </p>
                <p className="small muted" style={{ margin: '4px 0 0' }}>
                  {species.map((f, j) => (
                    <span key={j}>
                      {j ? ' · ' : ''}
                      {b.coefficients[j]} × <Tex tex={formulaLatex(f)} /> = <Tex tex={`${fmtTex(masses[j], 3)}\\text{ g}`} />
                    </span>
                  ))}
                </p>
              </div>
            </>
          );
        })()
      )}
      <p className="small muted">La clasificación es orientativa: se deduce de la forma de la ecuación (número de reactivos y productos, elementos libres, combustión).</p>
    </div>
  );
}
