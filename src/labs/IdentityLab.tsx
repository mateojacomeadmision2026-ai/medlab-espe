import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Plot, Curve } from './common';
import { IDENTITIES } from '../lib/trig';
import { tryCompile } from '../lib/expr';
import { fmt } from '../lib/format';
import type { LabProps } from './registry';

export default function IdentityLab(_: LabProps) {
  const [lhs, setLhs] = useState(IDENTITIES[0].lhs);
  const [rhs, setRhs] = useState(IDENTITIES[0].rhs);
  const L = useMemo(() => tryCompile(lhs), [lhs]);
  const R = useMemo(() => tryCompile(rhs), [rhs]);
  const check = useMemo(() => {
    if (!L.fn || !R.fn) return null;
    // 400 ángulos pseudoaleatorios en (−2π, 2π), omitiendo los puntos donde algún lado no está definido
    let tested = 0;
    let maxErr = 0;
    let counter: number | null = null;
    for (let i = 0; i < 400; i++) {
      const x = -2 * Math.PI + ((i * 0.6180339887) % 1) * 4 * Math.PI;
      const a = L.fn(x);
      const b = R.fn(x);
      if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a) > 1e6 || Math.abs(b) > 1e6) continue;
      tested++;
      const e = Math.abs(a - b) / Math.max(1, Math.abs(a));
      if (e > maxErr) maxErr = e;
      if (e > 1e-7 && counter === null) counter = x;
    }
    return { tested, maxErr, counter };
  }, [L.fn, R.fn]);
  return (
    <div>
      <div className="card">
        <label className="field">
          <span>Lado izquierdo</span>
          <input className="input mono" value={lhs} onChange={(e) => setLhs(e.target.value)} data-testid="id-lhs" autoCapitalize="off" spellCheck={false} />
        </label>
        <label className="field">
          <span>Lado derecho</span>
          <input className="input mono" value={rhs} onChange={(e) => setRhs(e.target.value)} data-testid="id-rhs" autoCapitalize="off" spellCheck={false} />
        </label>
        {(L.error || R.error) && <p className="err">{L.error || R.error}</p>}
        {check && (
          <div className={`feedback ${check.counter === null ? 'ok' : 'bad'}`} data-testid="id-result">
            {check.counter === null ? (
              <>
                <strong>Coinciden en los {check.tested} ángulos probados</strong> (error máximo {check.maxErr.toExponential(1)}). Es muy probable que sea una identidad; para demostrarla, transforma un lado en el otro con las identidades fundamentales.
              </>
            ) : (
              <>
                <strong>No es identidad.</strong> Contraejemplo: con x ≈ {fmt(check.counter, 4)} rad el lado izquierdo vale {fmt(L.fn!(check.counter), 5)} y el derecho {fmt(R.fn!(check.counter), 5)}.
              </>
            )}
          </div>
        )}
        {L.fn && R.fn && (
          <Plot initial={{ xmin: -0.3, xmax: 2 * Math.PI + 0.3, ymin: -3, ymax: 3 }} piTicks label="Gráficas de ambos lados">
            {(t) => (
              <>
                <Curve f={L.fn!} t={t} cls="c1" />
                <Curve f={R.fn!} t={t} cls="c2" dash="7 6" />
              </>
            )}
          </Plot>
        )}
        <p className="small muted">Azul: lado izquierdo. Naranja discontinua: lado derecho. Si son identidad, las curvas se superponen.</p>
      </div>
      <div className="card">
        <strong>Identidades fundamentales</strong>
        <div className="list" style={{ marginTop: 8, boxShadow: 'none' }}>
          {IDENTITIES.map((id) => (
            <button
              key={id.name}
              className="row"
              onClick={() => {
                setLhs(id.lhs);
                setRhs(id.rhs);
              }}
            >
              <span className="grow">
                <span className="title">{id.name}</span>
                <span className="sub">
                  <Tex tex={id.latex} />
                </span>
              </span>
            </button>
          ))}
          <button
            className="row"
            onClick={() => {
              setLhs('sin(2x)');
              setRhs('2 sin(x)');
            }}
          >
            <span className="grow">
              <span className="title">Falsa identidad (prueba)</span>
              <span className="sub">
                <Tex tex="\operatorname{sen}2x \overset{?}{=} 2\operatorname{sen}x" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
