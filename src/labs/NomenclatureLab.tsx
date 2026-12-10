import { useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import { CATIONS, ANIONS, combine, NONMETAL_OX, nonmetalOxide, type Compound } from '../lib/nomenclature';
import { formulaLatex, molarMass } from '../lib/chem';
import { fmt } from '../lib/format';
import type { LabProps } from './registry';

const ionTex = (f: string, q: number) => `\\mathrm{${f.replace(/(\d+)/g, '_{$1}')}}^{${Math.abs(q) === 1 ? '' : Math.abs(q)}${q > 0 ? '+' : '-'}}`;

function Result({ c }: { c: Compound }) {
  return (
    <div className="card" data-testid="nom-result">
      {c.valid ? (
        <>
          <p style={{ fontSize: 26, margin: '0 0 4px' }}>
            <Tex tex={formulaLatex(c.formula)} />
          </p>
          <span className="pill">{c.family}</span>
          <div className="table-scroll" style={{ marginTop: 10 }}>
            <table className="tt">
              <tbody>
                <tr>
                  <th style={{ textAlign: 'left' }}>Sistemática</th>
                  <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{c.names.sistematica ?? '—'}</td>
                </tr>
                <tr>
                  <th style={{ textAlign: 'left' }}>Stock</th>
                  <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{c.names.stock ?? '—'}</td>
                </tr>
                <tr>
                  <th style={{ textAlign: 'left' }}>Tradicional</th>
                  <td style={{ textAlign: 'left', whiteSpace: 'normal' }}>{c.names.tradicional ?? '—'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="small" style={{ marginTop: 8 }}>Masa molar: {fmt(molarMass(c.formula).total, 3)} g/mol</p>
        </>
      ) : (
        <p className="err" style={{ marginTop: 0 }}>No forma un compuesto con nombre en esta combinación.</p>
      )}
      {c.notes.map((n, i) => (
        <p key={i} className="small muted" style={{ margin: '4px 0 0' }}>
          {n}
        </p>
      ))}
    </div>
  );
}

export default function NomenclatureLab(_: LabProps) {
  const [mode, setMode] = useState<'iones' | 'anhidridos'>('iones');
  const [cat, setCat] = useState('Fe3');
  const [an, setAn] = useState('O');
  const [nm, setNm] = useState(5);
  const c = CATIONS.find((x) => x.id === cat)!;
  const a = ANIONS.find((x) => x.id === an)!;
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'iones', label: 'Catión + anión' }, { value: 'anhidridos', label: 'Óxidos de no metales' }]} />
      {mode === 'iones' ? (
        <>
          <div className="card">
            <label className="field">
              <span>Catión</span>
              <select className="input" value={cat} onChange={(e) => setCat(e.target.value)} data-testid="nom-cat">
                {CATIONS.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.formula}
                    {x.charge > 1 ? x.charge : ''}+ · {x.id === 'H' ? 'hidrógeno (ácidos)' : x.multi ? `${x.element}(${['', 'I', 'II', 'III', 'IV'][x.charge]}) – ${x.trad}` : x.element}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Anión</span>
              <select className="input" value={an} onChange={(e) => setAn(e.target.value)} data-testid="nom-an">
                {ANIONS.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.formula}
                    {x.charge > 1 ? x.charge : ''}− · {x.name}
                  </option>
                ))}
              </select>
            </label>
            <p style={{ margin: 0 }}>
              <Tex tex={`${ionTex(c.formula, c.charge)} \\;+\\; ${ionTex(a.formula, -a.charge)}`} />
            </p>
          </div>
          <Result c={combine(c, a)} />
          <div className="card small">
            <strong>Reglas de los nombres</strong>
            <ul style={{ paddingLeft: 20, margin: '6px 0 0' }}>
              <li>Sistemática: prefijos (di-, tri-, tetra-…) indican cuántos átomos hay.</li>
              <li>Stock: número romano = estado de oxidación del metal (solo si tiene varios).</li>
              <li>Tradicional: «-oso» estado menor, «-ico» estado mayor. Sales: -hídrico → -uro, -oso → -ito, -ico → -ato.</li>
            </ul>
          </div>
        </>
      ) : (
        <>
          <div className="card">
            <div className="chips">
              {NONMETAL_OX.map((x, i) => (
                <button key={i} className="chip" aria-pressed={i === nm} onClick={() => setNm(i)}>
                  {x.symbol} (+{x.state})
                </button>
              ))}
            </div>
          </div>
          <Result c={nonmetalOxide(NONMETAL_OX[nm])} />
          <p className="small muted">Al reaccionar con agua, un anhídrido forma el oxácido correspondiente; por ejemplo, SO₃ + H₂O → H₂SO₄ (ácido sulfúrico).</p>
        </>
      )}
    </div>
  );
}
