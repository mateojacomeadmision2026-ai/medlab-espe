import { useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import { ELEMENTS, BY_Z, CATEGORY_ES, type Category } from '../lib/elements';
import { nobleGasNotation, valenceElectrons } from '../lib/electron';
import { Facts } from './common';
import { go } from '../lib/router';
import type { LabProps } from './registry';

const CAT_COLOR: Record<Category, string> = {
  alcalino: '#ffb3a7',
  alcalinoterreo: '#ffd59e',
  transicion: '#f6c6d8',
  lantanido: '#ffc6f1',
  actinido: '#e6c7ff',
  postransicion: '#c7d7e8',
  metaloide: '#c8e6c3',
  nometal: '#aee8ff',
  halogeno: '#fff2a8',
  gasnoble: '#cfc7ff',
  desconocido: '#e3e3e8'
};

function enColor(en: number | null) {
  if (en === null) return '#e3e3e8';
  const t = Math.max(0, Math.min(1, (en - 0.7) / (4 - 0.7)));
  // de amarillo claro (baja) a rojo (alta)
  const r = 255;
  const g = Math.round(240 - 170 * t);
  const b = Math.round(180 - 150 * t);
  return `rgb(${r},${g},${b})`;
}

export default function PeriodicLab(_: LabProps) {
  const [sel, setSel] = useState(6);
  const [view, setView] = useState<'cat' | 'en'>('cat');
  const e = BY_Z[sel];
  return (
    <div>
      <Segmented label="Colorear por" value={view} onChange={setView} options={[{ value: 'cat', label: 'Familias' }, { value: 'en', label: 'Electronegatividad' }]} />
      <div className="card">
        <div className="pt-scroll">
          <div className="ptable" role="grid" aria-label="Tabla periódica">
            {ELEMENTS.map((x) => (
              <button
                key={x.z}
                className="pcell"
                style={{ gridRow: x.row, gridColumn: x.col, background: view === 'cat' ? CAT_COLOR[x.category] : enColor(x.en), marginTop: x.row >= 9 ? 8 : 0 }}
                aria-pressed={x.z === sel}
                aria-label={`${x.name}, Z ${x.z}`}
                onClick={() => setSel(x.z)}
                data-testid={`el-${x.symbol}`}
              >
                <small>{x.z}</small>
                <b>{x.symbol}</b>
              </button>
            ))}
          </div>
        </div>
        <p className="small muted" style={{ margin: '6px 0 0' }}>Desliza horizontalmente para ver toda la tabla. Fila inferior: lantánidos y actínidos (bloque f).</p>
        {view === 'cat' ? (
          <div className="legend">
            {(Object.keys(CAT_COLOR) as Category[]).map((c) => (
              <span key={c}>
                <i style={{ background: CAT_COLOR[c] }} />
                {CATEGORY_ES[c]}
              </span>
            ))}
          </div>
        ) : (
          <div className="legend">
            <span>
              <i style={{ background: enColor(0.8) }} />
              baja (≈ 0.8)
            </span>
            <span>
              <i style={{ background: enColor(2.2) }} />
              media (≈ 2.2)
            </span>
            <span>
              <i style={{ background: enColor(3.98) }} />
              alta (F: 3.98)
            </span>
            <span>
              <i style={{ background: enColor(null) }} />
              sin dato
            </span>
          </div>
        )}
      </div>
      <div className="card" data-testid="element-card">
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 74, height: 82, borderRadius: 14, background: CAT_COLOR[e.category], color: '#111', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
            <small>{e.z}</small>
            <b style={{ fontSize: 28 }}>{e.symbol}</b>
          </div>
          <div>
            <h3 style={{ margin: 0 }}>{e.name}</h3>
            <span className="muted small">{CATEGORY_ES[e.category]}</span>
          </div>
        </div>
        <Facts
          items={[
            ['Número atómico', e.z],
            ['Masa atómica', `${e.mass}${e.estimated ? ' (isótopo más estable)' : ' u'}`],
            ['Período / grupo', `${e.period} / ${e.group ?? 'bloque f'}`],
            ['Configuración', <Tex key="c" tex={nobleGasNotation(e.z, true)} />],
            ['Electrones de valencia', valenceElectrons(e.z)],
            ['Electronegatividad', e.en ?? 'sin valor establecido']
          ]}
        />
        <div className="btn-row" style={{ marginTop: 10 }}>
          <button className="btn secondary small" onClick={() => go('/lab/atomo')}>
            Ver su átomo
          </button>
        </div>
      </div>
    </div>
  );
}
