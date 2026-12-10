import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot, HLine } from './common';
import { trig, solveEquation, solveInequality, generalSolutionLatex, radLatex, TRIG_LATEX, TRIG_ES, TWO_PI, type TrigName, type Ineq } from '../lib/trig';
import { fmt, fmtTex } from '../lib/format';
import type { LabProps } from './registry';

const NAMES: TrigName[] = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc'];
const NICE = [-2, -Math.sqrt(3), -1, -Math.sqrt(3) / 2, -Math.sqrt(2) / 2, -0.5, 0, 0.5, Math.sqrt(2) / 2, Math.sqrt(3) / 2, 1, Math.sqrt(3), 2];
const NICE_TEX = ['-2', '-\\sqrt{3}', '-1', '-\\tfrac{\\sqrt{3}}{2}', '-\\tfrac{\\sqrt{2}}{2}', '-\\tfrac{1}{2}', '0', '\\tfrac{1}{2}', '\\tfrac{\\sqrt{2}}{2}', '\\tfrac{\\sqrt{3}}{2}', '1', '\\sqrt{3}', '2'];

function Equations({ ineq }: { ineq: boolean }) {
  const [name, setName] = useState<TrigName>('sin');
  const [ki, setKi] = useState(7); // 1/2
  const [op, setOp] = useState<Ineq>('>');
  const k = NICE[ki];
  const kTex = NICE_TEX[ki];
  const sols = useMemo(() => solveEquation(name, k), [name, k]);
  const ivs = useMemo(() => (ineq ? solveInequality(name, op, k) : []), [ineq, name, op, k]);
  const opTex = { '>': '>', '≥': '\\ge', '<': '<', '≤': '\\le' }[op];
  const ivTex = ivs.length
    ? ivs.map((v) => (v.a === v.b ? `\\{${radLatex(v.a)}\\}` : `${v.closedA ? '[' : '('}${radLatex(v.a)},\\, ${radLatex(v.b)}${v.closedB ? ']' : ')'}`)).join(' \\cup ')
    : '\\varnothing';
  return (
    <div className="card">
      <div className="chips" style={{ marginBottom: 8 }}>
        {NAMES.map((n) => (
          <button key={n} className="chip" aria-pressed={n === name} onClick={() => setName(n)}>
            {TRIG_ES[n]}
          </button>
        ))}
      </div>
      {ineq && (
        <div className="chips" style={{ marginBottom: 8 }}>
          {(['>', '≥', '<', '≤'] as Ineq[]).map((o) => (
            <button key={o} className="chip" aria-pressed={o === op} onClick={() => setOp(o)}>
              {o}
            </button>
          ))}
        </div>
      )}
      <Slider label="k" value={ki} min={0} max={NICE.length - 1} step={1} onChange={setKi} format={(i) => fmt(NICE[i], 3)} />
      <p style={{ fontSize: 19 }} data-testid="trig-eq">
        <Tex tex={`${TRIG_LATEX[name]}\\, x ${ineq ? opTex : '='} ${kTex},\\quad x \\in [0, 2\\pi)`} />
      </p>
      <Plot initial={{ xmin: -0.3, xmax: TWO_PI + 0.3, ymin: -3, ymax: 3 }} piTicks label="Gráfica de la función y la recta y = k">
        {(t) => (
          <>
            {ineq &&
              ivs.map((v, i) => (
                <rect key={i} x={t.sx(v.a)} width={Math.max(3, t.sx(v.b) - t.sx(v.a))} y={0} height={t.H} className="c3" style={{ opacity: 0.14, strokeWidth: 0 }} />
              ))}
            <HLine t={t} y={k} cls="guide" />
            <Curve f={(x) => trig(name, x)} t={t} cls="c1" n={700} />
            {sols.map((s) => (
              <Dot key={s} t={t} x={s} y={k} cls="c2" r={6} />
            ))}
          </>
        )}
      </Plot>
      {ineq ? (
        <p data-testid="trig-ineq-sol">
          Solución en <Tex tex="[0, 2\pi)" />: <Tex tex={ivTex} />
        </p>
      ) : (
        <>
          <p data-testid="trig-eq-sol">
            Soluciones en <Tex tex="[0, 2\pi)" />: {sols.length ? sols.map((s, i) => <span key={s}>{i ? ', ' : ''}<Tex tex={`${radLatex(s)}\\ (${fmt((s * 180) / Math.PI, 2)}^\\circ)`} /></span>) : 'ninguna (k fuera del rango de la función)'}
          </p>
          <p>
            Solución general: <Tex tex={generalSolutionLatex(name, k)} />
          </p>
        </>
      )}
      <p className="small muted" style={{ marginBottom: 0 }}>
        {ineq ? 'La franja verde marca los x que cumplen la desigualdad; sus bordes son las soluciones de la ecuación y, si las hay, las asíntotas.' : 'Los puntos naranjas son los cortes de la gráfica con la recta y = k.'} Comprobación: {sols.map((s) => `${TRIG_ES[name]}(${fmt(s, 4)}) = ${fmt(trig(name, s), 4)}`).join('; ') || '—'}
      </p>
    </div>
  );
}

function Inverses() {
  const [fn, setFn] = useState<'asin' | 'acos' | 'atan'>('asin');
  const [x, setX] = useState(0.5);
  const info = {
    asin: { f: Math.asin, tex: '\\arcsen', dom: '[-1, 1]', rg: '[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]', base: (t: number) => (Math.abs(t) > Math.PI / 2 ? NaN : Math.sin(t)), lim: 1 },
    acos: { f: Math.acos, tex: '\\arccos', dom: '[-1, 1]', rg: '[0, \\pi]', base: (t: number) => (t < 0 || t > Math.PI ? NaN : Math.cos(t)), lim: 1 },
    atan: { f: Math.atan, tex: '\\arctan', dom: '\\mathbb{R}', rg: '(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})', base: (t: number) => (Math.abs(t) >= Math.PI / 2 ? NaN : Math.tan(t)), lim: 4 }
  }[fn];
  const xv = Math.max(-info.lim, Math.min(info.lim, x));
  const y = info.f(xv);
  return (
    <div className="card">
      <Segmented label="Función inversa" value={fn} onChange={setFn} options={[{ value: 'asin', label: 'arcsen' }, { value: 'acos', label: 'arccos' }, { value: 'atan', label: 'arctan' }]} />
      <Plot initial={{ xmin: -4, xmax: 4, ymin: -2, ymax: 3.6 }} label="Función inversa (verde) y la función restringida (azul)" key={fn}>
        {(t) => (
          <>
            <line className="guide" x1={t.sx(-10)} y1={t.sy(-10)} x2={t.sx(10)} y2={t.sy(10)} />
            <Curve f={info.base} t={t} cls="c1" dash="6 5" />
            <Curve f={(v) => info.f(v)} t={t} cls="c3" />
            <Dot t={t} x={xv} y={y} cls="c3" r={6} />
          </>
        )}
      </Plot>
      <Slider label="x" value={x} min={-info.lim} max={info.lim} step={0.05} onChange={setX} />
      <p style={{ fontSize: 18 }} data-testid="inv-trig">
        <Tex tex={`${info.tex}(${fmtTex(xv, 3)}) = ${radLatex(y).includes('.') ? fmtTex(y, 4) : radLatex(y)}\\ \\text{rad} = ${fmtTex((y * 180) / Math.PI, 2)}^\\circ`} />
      </p>
      <p className="small">
        Dominio <Tex tex={info.dom} />, rango principal <Tex tex={info.rg} />. Verde: la inversa; azul discontinua: la función original restringida; son simétricas respecto de y = x.
      </p>
    </div>
  );
}

export default function TrigEquationLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'eq' | 'ineq' | 'inv'>(preset === 'inversas' ? 'inv' : 'eq');
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'eq', label: 'Ecuaciones' }, { value: 'ineq', label: 'Inecuaciones' }, { value: 'inv', label: 'Inversas' }]} />
      {mode === 'inv' ? <Inverses /> : <Equations ineq={mode === 'ineq'} key={mode} />}
    </div>
  );
}
