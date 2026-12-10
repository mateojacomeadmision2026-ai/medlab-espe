import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Slider } from '../components/UI';
import { BY_Z, CATEGORY_ES } from '../lib/elements';
import { groundState, madelung, configString, nobleGasNotation, shells, isException, lastElectronQuantumNumbers, orbitalBoxes, L_LETTER, valenceElectrons } from '../lib/electron';
import { Facts } from './common';
import type { LabProps } from './registry';

function Bohr({ z }: { z: number }) {
  // Modelo de capas conceptual (Bohr): electrones por nivel n. No representa órbitas reales.
  const sh = shells(z);
  const S = 300;
  const c = S / 2;
  const r0 = 26;
  const gap = (S / 2 - r0 - 14) / Math.max(sh.length, 1);
  return (
    <svg className="plot" viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`Modelo de capas: ${sh.join(', ')} electrones por nivel`} style={{ maxWidth: 320, margin: '0 auto' }}>
      <circle cx={c} cy={c} r={r0 - 6} className="c2" style={{ opacity: 0.9, strokeWidth: 0 }} />
      <text x={c} y={c + 5} textAnchor="middle" style={{ fill: '#fff', fontWeight: 700, fontSize: 14 }}>
        {z}p⁺
      </text>
      {sh.map((n, i) => {
        const r = r0 + gap * (i + 1);
        return (
          <g key={i}>
            <circle cx={c} cy={c} r={r} fill="none" className="axis" style={{ strokeWidth: 1 }} />
            {Array.from({ length: n }, (_, k) => {
              const a = (2 * Math.PI * k) / n - Math.PI / 2;
              return <circle key={k} cx={c + r * Math.cos(a)} cy={c + r * Math.sin(a)} r={Math.max(2.2, Math.min(4.5, 60 / Math.max(n, 8)))} className="c1" style={{ strokeWidth: 0 }} />;
            })}
            <text x={c + r + 2} y={c - 3} className="tick">
              n={i + 1}: {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function AtomLab(_: LabProps) {
  const [z, setZ] = useState(26);
  const [charge, setCharge] = useState(0);
  const el = BY_Z[z];
  const gs = useMemo(() => groundState(z), [z]);
  const qn = lastElectronQuantumNumbers(z);
  const exc = isException(z);
  const mad = madelung(z);
  const electrons = z - charge;
  // Para iones de metales de transición se quitan primero los electrones del nivel más alto (ns antes que (n−1)d).
  const ionConfig = useMemo(() => {
    if (charge === 0 || electrons < 0) return null;
    if (charge < 0) return configString(madelung(electrons), true);
    const list = gs.map((s) => ({ ...s }));
    let toRemove = charge;
    while (toRemove > 0) {
      const maxN = Math.max(...list.filter((s) => s.e > 0).map((s) => s.n));
      const cand = list.filter((s) => s.n === maxN && s.e > 0).sort((a, b) => b.l - a.l)[0];
      cand.e--;
      toRemove--;
    }
    return configString(list.filter((s) => s.e > 0), true);
  }, [charge, electrons, gs]);
  return (
    <div>
      <div className="card">
        <Slider label="Z" value={z} min={1} max={118} step={1} onChange={(v) => { setZ(v); setCharge(0); }} />
        <h3 style={{ marginTop: 6 }} data-testid="atom-name">
          {el.name} ({el.symbol}) · Z = {z}
        </h3>
        <Bohr z={z} />
        <p className="small muted" style={{ marginBottom: 0 }}>
          Modelo de capas conceptual (Bohr): útil para contar electrones por nivel. El modelo actual describe orbitales como regiones de probabilidad, no como órbitas.
        </p>
      </div>
      <div className="card">
        <Facts
          items={[
            ['Configuración', <span key="c" data-testid="atom-config"><Tex tex={configString(gs, true)} /></span>],
            ['Abreviada', <Tex key="n" tex={nobleGasNotation(z, true)} />],
            ['Por niveles', shells(z).join(', ')],
            ['Valencia', `${valenceElectrons(z)} e⁻ en el nivel ${Math.max(...gs.map((s) => s.n))}`],
            ['Ubicación', `Período ${el.period}${el.group ? `, grupo ${el.group}` : ', bloque f'} · ${CATEGORY_ES[el.category]}`],
            ['Masa atómica', `${el.mass}${el.estimated ? ' (número másico del isótopo más estable)' : ' u'}`]
          ]}
        />
        {exc && (
          <div className="callout small" style={{ marginBottom: 0 }}>
            <strong>Excepción a la regla de Madelung.</strong> Predicción del diagrama: <Tex tex={configString(mad, true)} />. Configuración real (espectroscópica): <Tex tex={configString(gs, true)} />.
          </div>
        )}
      </div>
      <div className="card">
        <strong>Diagrama de orbitales (Hund y Pauli)</strong>
        {gs.map((s, i) => (
          <div className="orb-row" key={i}>
            <span className="lbl">
              {s.n}
              {L_LETTER[s.l]}
            </span>
            {orbitalBoxes(s).map((b, j) => (
              <span className="orb" key={j}>
                {b.join('')}
              </span>
            ))}
          </div>
        ))}
        <p className="small" style={{ marginTop: 8, marginBottom: 0 }} data-testid="quantum">
          Electrón diferencial (según Madelung) en <b>{qn.sub}</b>: <Tex tex={`n = ${qn.n},\\ l = ${qn.l},\\ m_l = ${qn.ml},\\ m_s = ${qn.ms.replace('−', '-')}`} />
        </p>
      </div>
      <div className="card">
        <strong>Iones</strong>
        <Slider label="carga" value={charge} min={-3} max={Math.min(4, z)} step={1} onChange={setCharge} format={(v) => (v > 0 ? `+${v}` : String(v))} />
        <p className="small" style={{ margin: 0 }}>
          {charge === 0 ? (
            'Átomo neutro: electrones = protones.'
          ) : (
            <>
              <Tex tex={`\\mathrm{${el.symbol}}^{${Math.abs(charge) === 1 ? '' : Math.abs(charge)}${charge > 0 ? '+' : '-'}}`} />: {z} protones y {electrons} electrones ({charge > 0 ? 'perdió' : 'ganó'} {Math.abs(charge)}). Configuración: {ionConfig && <Tex tex={ionConfig} />}
              {charge > 0 && el.category === 'transicion' ? ' (en los metales de transición se pierden primero los electrones ns).' : ''}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
