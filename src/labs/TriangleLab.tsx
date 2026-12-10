import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented } from '../components/UI';
import { solveRight, solveOblique, area, type Triangle } from '../lib/trig';
import { fmt } from '../lib/format';
import type { LabProps } from './registry';

type Key = 'a' | 'b' | 'c' | 'A' | 'B' | 'C';

function Drawing({ t, right }: { t: Triangle; right: boolean }) {
  // Vértices: A en el origen, B sobre el eje x (lado c), C calculado con el ángulo A.
  const rad = (d: number) => (d * Math.PI) / 180;
  const Ax = 0;
  const Ay = 0;
  const Bx = t.c;
  const By = 0;
  const Cx = t.b * Math.cos(rad(t.A));
  const Cy = t.b * Math.sin(rad(t.A));
  const xs = [Ax, Bx, Cx];
  const ys = [Ay, By, Cy];
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  const W = 340;
  const H = 220;
  const s = Math.min((W - 60) / (maxX - minX || 1), (H - 50) / (maxY || 1));
  const X = (x: number) => 30 + (x - minX) * s;
  const Y = (y: number) => H - 25 - y * s;
  const pts = `${X(Ax)},${Y(Ay)} ${X(Bx)},${Y(By)} ${X(Cx)},${Y(Cy)}`;
  const mid = (x1: number, y1: number, x2: number, y2: number) => [(X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2];
  const [ma, mb, mc] = [mid(Bx, By, Cx, Cy), mid(Ax, Ay, Cx, Cy), mid(Ax, Ay, Bx, By)];
  return (
    <svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Triángulo a escala">
      <polygon points={pts} className="c1" style={{ fillOpacity: 0.12, strokeWidth: 2.5 }} />
      <text x={X(Ax) - 14} y={Y(Ay) + 14} className="tick" style={{ fontWeight: 700, fill: 'var(--text)' }}>A</text>
      <text x={X(Bx) + 4} y={Y(By) + 14} className="tick" style={{ fontWeight: 700, fill: 'var(--text)' }}>B</text>
      <text x={X(Cx) - 4} y={Y(Cy) - 8} className="tick" style={{ fontWeight: 700, fill: 'var(--text)' }}>C</text>
      <text x={ma[0] + 8} y={ma[1]} className="tick" style={{ fill: '#e8590c', fontWeight: 600 }}>a = {fmt(t.a, 3)}</text>
      <text x={mb[0] - 8} y={mb[1] - 4} className="tick" textAnchor="end" style={{ fill: '#e8590c', fontWeight: 600 }}>b = {fmt(t.b, 3)}</text>
      <text x={mc[0]} y={mc[1] + 16} className="tick" textAnchor="middle" style={{ fill: '#e8590c', fontWeight: 600 }}>c = {fmt(t.c, 3)}</text>
      {right &&
        (() => {
          // marca de ángulo recto en C
          const ux = X(Ax) - X(Cx);
          const uy = Y(Ay) - Y(Cy);
          const vx = X(Bx) - X(Cx);
          const vy = Y(By) - Y(Cy);
          const nu = Math.hypot(ux, uy) || 1;
          const nv = Math.hypot(vx, vy) || 1;
          const k = 12;
          const p1 = [X(Cx) + (ux / nu) * k, Y(Cy) + (uy / nu) * k];
          const p3 = [X(Cx) + (vx / nv) * k, Y(Cy) + (vy / nv) * k];
          const p2 = [p1[0] + (vx / nv) * k, p1[1] + (vy / nv) * k];
          return <path d={`M${p1[0]},${p1[1]} L${p2[0]},${p2[1]} L${p3[0]},${p3[1]}`} fill="none" className="axis" />;
        })()}
    </svg>
  );
}

export default function TriangleLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'rect' | 'obl'>(preset === 'oblicuangulo' ? 'obl' : 'rect');
  const [vals, setVals] = useState<Record<Key, string>>({ a: '3', b: '4', c: '', A: '', B: '', C: '' });
  const [ob, setOb] = useState<Record<Key, string>>({ a: '6', b: '8', c: '', A: '30', B: '', C: '' });
  const cur = mode === 'rect' ? vals : ob;
  const set = mode === 'rect' ? setVals : setOb;
  const parsed = Object.fromEntries(Object.entries(cur).map(([k, v]) => [k, v.trim() === '' ? undefined : Number(v.replace(',', '.'))])) as Partial<Record<Key, number>>;
  const res = useMemo(() => (mode === 'rect' ? solveRight(parsed) : solveOblique(parsed)), [mode, JSON.stringify(parsed)]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys: Key[] = mode === 'rect' ? ['a', 'b', 'c', 'A', 'B'] : ['a', 'b', 'c', 'A', 'B', 'C'];
  const presets =
    mode === 'rect'
      ? [
          { label: 'Catetos 3 y 4', v: { a: '3', b: '4', c: '', A: '', B: '', C: '' } },
          { label: 'Hipotenusa 10, A = 30°', v: { a: '', b: '', c: '10', A: '30', B: '', C: '' } },
          { label: 'Cateto 5, hipotenusa 13', v: { a: '5', b: '', c: '13', A: '', B: '', C: '' } }
        ]
      : [
          { label: 'LLL 7-8-9', v: { a: '7', b: '8', c: '9', A: '', B: '', C: '' } },
          { label: 'LAL b=5 c=7 A=60°', v: { a: '', b: '5', c: '7', A: '60', B: '', C: '' } },
          { label: 'ALA A=40° B=60° c=10', v: { a: '', b: '', c: '10', A: '40', B: '60', C: '' } },
          { label: 'Ambiguo a=6 b=8 A=30°', v: { a: '6', b: '8', c: '', A: '30', B: '', C: '' } },
          { label: 'Sin solución a=2 b=8 A=30°', v: { a: '2', b: '8', c: '', A: '30', B: '', C: '' } }
        ];
  return (
    <div>
      <Segmented label="Tipo de triángulo" value={mode} onChange={setMode} options={[{ value: 'rect', label: 'Rectángulo (C = 90°)' }, { value: 'obl', label: 'Oblicuángulo' }]} />
      <div className="card">
        <p className="small muted" style={{ marginTop: 0 }}>
          Escribe {mode === 'rect' ? 'dos datos (al menos un lado)' : 'tres datos (al menos un lado)'}; deja vacíos los demás. Ángulos en grados. El lado a está frente al ángulo A.
        </p>
        <div className="grid-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {keys.map((k) => (
            <label key={k} className="field">
              <span>{k === k.toUpperCase() ? `Ángulo ${k} (°)` : `Lado ${k}`}</span>
              <input className="input" inputMode="decimal" value={cur[k]} onChange={(e) => set({ ...cur, [k]: e.target.value })} data-testid={`tri-${k}`} />
            </label>
          ))}
        </div>
        <div className="chips">
          {presets.map((p) => (
            <button key={p.label} className="chip" onClick={() => set(p.v)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      {res.error ? (
        <div className="card">
          <p className="err" style={{ margin: 0 }} data-testid="tri-error">{res.error}</p>
          {res.steps.map((s, i) => <p key={i}><Tex tex={s} /></p>)}
        </div>
      ) : (
        res.solutions.map((t, i) => (
          <div className="card" key={i} data-testid="tri-solution">
            {res.solutions.length > 1 && <span className="pill warn">Solución {i + 1} de {res.solutions.length}</span>}
            <Drawing t={t} right={mode === 'rect'} />
            <div className="table-scroll" style={{ marginTop: 8 }}>
              <table className="tt">
                <tbody>
                  <tr>
                    <th>a</th>
                    <th>b</th>
                    <th>c</th>
                    <th>A</th>
                    <th>B</th>
                    <th>C</th>
                  </tr>
                  <tr>
                    <td>{fmt(t.a, 4)}</td>
                    <td>{fmt(t.b, 4)}</td>
                    <td>{fmt(t.c, 4)}</td>
                    <td>{fmt(t.A, 2)}°</td>
                    <td>{fmt(t.B, 2)}°</td>
                    <td>{fmt(t.C, 2)}°</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="small" style={{ marginTop: 8 }}>
              Área = ½·b·c·sen A = {fmt(area(t), 4)} u² · Comprobación: A + B + C = {fmt(t.A + t.B + t.C, 6)}°; a/sen A = {fmt(t.a / Math.sin((t.A * Math.PI) / 180), 5)}, b/sen B = {fmt(t.b / Math.sin((t.B * Math.PI) / 180), 5)}, c/sen C = {fmt(t.c / Math.sin((t.C * Math.PI) / 180), 5)} ✓
            </p>
          </div>
        ))
      )}
      {!res.error && (
        <div className="card">
          <strong>Resolución: {res.method}</strong>
          <ol className="ex-steps" style={{ marginTop: 8 }}>
            {res.steps.map((s, i) => (
              <li key={i}>
                <Tex tex={s} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
