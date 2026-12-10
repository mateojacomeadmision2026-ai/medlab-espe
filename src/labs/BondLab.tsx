import { useState } from 'react';
import { Tex } from '../components/Rich';
import { BY_SYMBOL, ELEMENTS, isMetal } from '../lib/elements';
import { valenceElectrons } from '../lib/electron';
import { fmt } from '../lib/format';
import type { LabProps } from './registry';

const COMMON = ['H', 'Li', 'Na', 'K', 'Mg', 'Ca', 'Al', 'Fe', 'Cu', 'Zn', 'C', 'N', 'O', 'F', 'P', 'S', 'Cl', 'Br', 'I', 'Si'];

export function classifyBond(s1: string, s2: string) {
  const a = BY_SYMBOL[s1];
  const b = BY_SYMBOL[s2];
  if (a.en === null || b.en === null) return { kind: 'sin datos', d: NaN, note: 'Uno de los elementos no tiene electronegatividad establecida (gases nobles ligeros).' };
  const d = Math.abs(a.en - b.en);
  if (isMetal(a) && isMetal(b)) return { kind: 'Metálico', d, note: 'Dos metales: los electrones de valencia se deslocalizan formando un «mar» de electrones.' };
  if (d >= 1.7) return { kind: 'Iónico', d, note: 'Diferencia grande: el más electronegativo arranca electrones y se forman iones.' };
  if (d >= 0.4) return { kind: 'Covalente polar', d, note: 'Se comparten electrones, pero desplazados hacia el más electronegativo (cargas parciales δ⁺ y δ⁻).' };
  return { kind: 'Covalente apolar', d, note: 'Se comparten los electrones casi por igual.' };
}

function Lewis({ sym, x, color }: { sym: string; x: number; color: string }) {
  const v = Math.min(8, valenceElectrons(BY_SYMBOL[sym].z));
  const pos = [
    [0, -26],
    [8, -26],
    [26, 0],
    [26, 8],
    [0, 26],
    [8, 26],
    [-26, 0],
    [-26, 8]
  ];
  // orden de Hund-like: un punto por lado antes de aparear
  const order = [0, 2, 4, 6, 1, 3, 5, 7];
  return (
    <g>
      <text x={x} y={86} textAnchor="middle" style={{ fontSize: 30, fontWeight: 700, fill: color }}>
        {sym}
      </text>
      {order.slice(0, v).map((k) => (
        <circle key={k} cx={x - 4 + pos[k][0]} cy={76 + pos[k][1]} r={3.2} style={{ fill: 'var(--text)' }} />
      ))}
    </g>
  );
}

export default function BondLab(_: LabProps) {
  const [a, setA] = useState('Na');
  const [b, setB] = useState('Cl');
  const res = classifyBond(a, b);
  const ea = BY_SYMBOL[a];
  const eb = BY_SYMBOL[b];
  const pct = Number.isFinite(res.d) ? 100 * (1 - Math.exp(-0.25 * res.d * res.d)) : NaN; // estimación de Pauling del carácter iónico
  const options = [...new Set([...COMMON, ...ELEMENTS.filter((e) => e.en !== null && e.z <= 56).map((e) => e.symbol)])];
  return (
    <div>
      <div className="card">
        <div className="grid-2">
          <label className="field">
            <span>Elemento 1</span>
            <select className="input" value={a} onChange={(e) => setA(e.target.value)} data-testid="bond-a">
              {options.map((s) => (
                <option key={s} value={s}>
                  {s} — {BY_SYMBOL[s].name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Elemento 2</span>
            <select className="input" value={b} onChange={(e) => setB(e.target.value)} data-testid="bond-b">
              {options.map((s) => (
                <option key={s} value={s}>
                  {s} — {BY_SYMBOL[s].name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <svg className="plot" viewBox="0 0 360 150" role="img" aria-label="Estructuras de Lewis de los dos átomos">
          <Lewis sym={a} x={110} color="var(--accent)" />
          <Lewis sym={b} x={250} color="var(--qui)" />
          <text x={180} y={140} textAnchor="middle" className="tick">
            Electrones de valencia: {a} {valenceElectrons(ea.z)} · {b} {valenceElectrons(eb.z)}
          </text>
        </svg>
        <div style={{ position: 'relative', height: 34, margin: '6px 0' }} aria-hidden>
          <div style={{ position: 'absolute', inset: '12px 0', borderRadius: 99, background: 'linear-gradient(90deg, var(--qui) 0%, var(--qui) 12%, var(--accent) 12%, var(--accent) 50%, #e8590c 50%, #e8590c 100%)', opacity: 0.7 }} />
          {Number.isFinite(res.d) && <div style={{ position: 'absolute', left: `calc(${Math.min(100, (res.d / 3.4) * 100)}% - 9px)`, top: 4, width: 18, height: 26, borderRadius: 6, background: 'var(--text)' }} />}
        </div>
        <div className="small muted" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>0 · apolar</span>
          <span>0.4 · polar</span>
          <span>1.7 · iónico</span>
          <span>3.4</span>
        </div>
      </div>
      <div className="card" data-testid="bond-result">
        <h3>{res.kind}</h3>
        <p>
          <Tex tex={`\\Delta EN = |${ea.en ?? '?'} - ${eb.en ?? '?'}| = ${fmt(res.d, 2)}`} />
        </p>
        <p>{res.note}</p>
        {Number.isFinite(pct) && (
          <p className="small muted" style={{ margin: 0 }}>
            Carácter iónico estimado (fórmula de Pauling, <Tex tex="1 - e^{-\Delta EN^2/4}" />): {fmt(pct, 0)} %. Los límites 0.4 y 1.7 son una guía: el paso de covalente a iónico es gradual.
          </p>
        )}
      </div>
    </div>
  );
}
