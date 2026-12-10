import { useRef, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot, VLine } from './common';
import { trig, exactValue, quadrant, radLatex, TRIG_LATEX, TRIG_ES, type TrigName } from '../lib/trig';
import { fmtTex } from '../lib/format';
import type { LabProps } from './registry';

const ALL: TrigName[] = ['sin', 'cos', 'tan', 'csc', 'sec', 'cot'];
const CLS: Record<TrigName, string> = { sin: 'c1', cos: 'c2', tan: 'c3', csc: 'c1', sec: 'c2', cot: 'c3' };
const PROPS: Record<TrigName, { dom: string; rg: string; T: string; par: string }> = {
  sin: { dom: '\\mathbb{R}', rg: '[-1, 1]', T: '2\\pi', par: 'impar' },
  cos: { dom: '\\mathbb{R}', rg: '[-1, 1]', T: '2\\pi', par: 'par' },
  tan: { dom: '\\mathbb{R} - \\{\\tfrac{\\pi}{2} + k\\pi\\}', rg: '\\mathbb{R}', T: '\\pi', par: 'impar' },
  csc: { dom: '\\mathbb{R} - \\{k\\pi\\}', rg: '(-\\infty, -1] \\cup [1, +\\infty)', T: '2\\pi', par: 'impar' },
  sec: { dom: '\\mathbb{R} - \\{\\tfrac{\\pi}{2} + k\\pi\\}', rg: '(-\\infty, -1] \\cup [1, +\\infty)', T: '2\\pi', par: 'par' },
  cot: { dom: '\\mathbb{R} - \\{k\\pi\\}', rg: '\\mathbb{R}', T: '\\pi', par: 'impar' }
};

function Circle({ deg, setDeg }: { deg: number; setDeg: (d: number) => void }) {
  const S = 300;
  const R = 110;
  const cx = S / 2;
  const cy = S / 2;
  const th = (deg * Math.PI) / 180;
  const px = cx + R * Math.cos(th);
  const py = cy - R * Math.sin(th);
  const ref = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const fromEvent = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * S - cx;
    const y = cy - ((e.clientY - r.top) / r.height) * S;
    let d = (Math.atan2(y, x) * 180) / Math.PI;
    if (d < 0) d += 360;
    // se ajusta a múltiplos de 15° cerca de ángulos notables
    const snap = Math.round(d / 15) * 15;
    setDeg(Math.abs(snap - d) < 3 ? snap % 360 : Math.round(d));
  };
  const tanOk = Math.abs(Math.cos(th)) > 1e-9;
  const tanY = tanOk ? cy - R * Math.tan(th) : 0;
  return (
    <svg
      ref={ref}
      className="plot"
      viewBox={`0 0 ${S} ${S}`}
      role="img"
      aria-label={`Círculo unitario con ángulo de ${deg} grados`}
      style={{ maxWidth: 340, margin: '0 auto', touchAction: 'none' }}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        fromEvent(e);
      }}
      onPointerMove={(e) => dragging.current && fromEvent(e)}
      onPointerUp={() => (dragging.current = false)}
    >
      <line className="axis" x1={10} x2={S - 10} y1={cy} y2={cy} />
      <line className="axis" y1={10} y2={S - 10} x1={cx} x2={cx} />
      <circle cx={cx} cy={cy} r={R} fill="none" className="axis" style={{ strokeWidth: 1.6 }} />
      {/* recta tangente x = 1 */}
      <line className="guide" x1={cx + R} x2={cx + R} y1={10} y2={S - 10} />
      {tanOk && Math.abs(tanY - cy) < 140 && (
        <>
          <line className="c3" style={{ strokeWidth: 3 }} x1={cx + R} x2={cx + R} y1={cy} y2={tanY} />
          <line className="guide" x1={cx} y1={cy} x2={cx + R} y2={tanY} />
        </>
      )}
      <path d={`M${cx + 26},${cy} A26,26 0 ${deg > 180 ? 1 : 0},0 ${cx + 26 * Math.cos(th)},${cy - 26 * Math.sin(th)}`} fill="none" className="c4" style={{ strokeWidth: 2 }} />
      <line className="c2" style={{ strokeWidth: 3.5 }} x1={cx} x2={px} y1={cy} y2={cy} />
      <line className="c1" style={{ strokeWidth: 3.5 }} x1={px} x2={px} y1={cy} y2={py} />
      <line x1={cx} y1={cy} x2={px} y2={py} className="axis" style={{ stroke: 'var(--text)', strokeWidth: 2 }} />
      <circle cx={px} cy={py} r={11} className="c4" style={{ strokeWidth: 0, cursor: 'grab' }} />
      <text x={cx + R + 4} y={cy - 4} className="tick">1</text>
      <text x={14} y={22} className="tick">{quadrant(deg)}</text>
    </svg>
  );
}

export default function UnitCircleLab({ preset }: LabProps) {
  const [deg, setDeg] = useState(30);
  const [unit, setUnit] = useState<'deg' | 'rad'>('deg');
  const [show, setShow] = useState<TrigName[]>(preset === 'graficas' ? ['tan'] : ['sin', 'cos']);
  const th = (deg * Math.PI) / 180;
  const angTex = unit === 'deg' ? `${deg}^\\circ` : radLatex(th);
  const toggle = (n: TrigName) => setShow((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  return (
    <div>
      <div className="card">
        <Circle deg={deg} setDeg={setDeg} />
        <Slider label="θ" value={deg} min={0} max={359} step={1} onChange={setDeg} format={(v) => `${v}°`} />
        <Segmented label="Unidad" value={unit} onChange={setUnit} options={[{ value: 'deg', label: 'Grados' }, { value: 'rad', label: 'Radianes' }]} />
        <p style={{ margin: 0 }} data-testid="circle-point">
          <Tex tex={`\\theta = ${angTex}`} /> · <Tex tex={`P = (\\cos\\theta, \\operatorname{sen}\\theta) = (${fmtTex(trig('cos', th), 4)},\\ ${fmtTex(trig('sin', th), 4)})`} />
        </p>
        <p className="small muted" style={{ margin: '6px 0 0' }}>Arrastra el punto morado. Azul: seno (altura). Naranja: coseno (abscisa). Verde: tangente (sobre la recta x = 1).</p>
      </div>
      <div className="card">
        <div className="table-scroll">
          <table className="tt" data-testid="trig-values">
            <thead>
              <tr>
                <th>Función</th>
                <th>Valor exacto</th>
                <th>Decimal</th>
              </tr>
            </thead>
            <tbody>
              {ALL.map((n) => {
                const v = trig(n, th);
                const ex = exactValue(n, deg);
                return (
                  <tr key={n}>
                    <td>
                      <Tex tex={`${TRIG_LATEX[n]}\\,${angTex}`} />
                    </td>
                    <td>{Number.isFinite(v) ? ex ? <Tex tex={ex} /> : '—' : 'no definida'}</td>
                    <td>{Number.isFinite(v) ? fmtTex(v, 4) : '∄'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ margin: '6px 0 0' }}>
          Identidad pitagórica: <Tex tex={`\\operatorname{sen}^2\\theta + \\cos^2\\theta = ${fmtTex(Math.sin(th) ** 2 + Math.cos(th) ** 2, 6)}`} />
        </p>
      </div>
      <div className="card">
        <strong>Gráficas sincronizadas</strong>
        <div className="chips" style={{ margin: '8px 0' }}>
          {ALL.map((n) => (
            <button key={n} className="chip" aria-pressed={show.includes(n)} onClick={() => toggle(n)}>
              {TRIG_ES[n]}
            </button>
          ))}
        </div>
        <Plot initial={{ xmin: -0.3, xmax: 2 * Math.PI + 0.3, ymin: -3, ymax: 3 }} piTicks label="Gráficas de las funciones trigonométricas seleccionadas">
          {(t) => (
            <>
              <VLine t={t} x={th} cls="guide" />
              {show.map((n) => (
                <Curve key={n} f={(x) => trig(n, x)} t={t} cls={CLS[n]} n={700} dash={['csc', 'sec', 'cot'].includes(n) ? '7 4' : undefined} />
              ))}
              {show.map((n) => {
                const v = trig(n, th);
                return Number.isFinite(v) ? <Dot key={`d${n}`} t={t} x={th} y={v} cls={CLS[n]} r={5} /> : null;
              })}
            </>
          )}
        </Plot>
        {show.map((n) => (
          <p key={n} className="small" style={{ margin: '6px 0 0' }}>
            <b>{TRIG_ES[n]}</b>: Dom <Tex tex={PROPS[n].dom} />, Rg <Tex tex={PROPS[n].rg} />, período <Tex tex={PROPS[n].T} />, {PROPS[n].par}.
          </p>
        ))}
      </div>
    </div>
  );
}
