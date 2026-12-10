import { useMemo, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot, Facts } from './common';
import { intervalsWhere, nthRoot, type Fn } from '../lib/expr';
import { fmt, fmtTex, intervalTex } from '../lib/format';
import type { LabProps } from './registry';

interface F {
  id: string;
  tex: string;
  f: Fn;
  domTex: string;
}

const FS: F[] = [
  { id: 'sqrt', tex: '\\sqrt{x}', f: (x) => (x < 0 ? NaN : Math.sqrt(x)), domTex: '[0, +\\infty)' },
  { id: 'lin', tex: 'x - 2', f: (x) => x - 2, domTex: '\\mathbb{R}' },
  { id: 'sq', tex: 'x^2', f: (x) => x * x, domTex: '\\mathbb{R}' },
  { id: 'inv', tex: '\\dfrac{1}{x}', f: (x) => (x === 0 ? NaN : 1 / x), domTex: '\\mathbb{R} - \\{0\\}' },
  { id: 'aff', tex: '2x + 1', f: (x) => 2 * x + 1, domTex: '\\mathbb{R}' },
  { id: 'abs', tex: '|x|', f: Math.abs, domTex: '\\mathbb{R}' },
  { id: 'ln', tex: '\\ln x', f: (x) => (x <= 0 ? NaN : Math.log(x)), domTex: '(0, +\\infty)' },
  { id: 'q', tex: '4 - x^2', f: (x) => 4 - x * x, domTex: '\\mathbb{R}' }
];

const sub = (outer: string, inner: string) => outer.replace(/x/g, `\\left(${inner}\\right)`);

interface Inv {
  id: string;
  name: string;
  f: Fn;
  finv: Fn;
  tex: string;
  invTex: string;
  restr: string;
  dom: [number, number];
  why: string;
}

const INVS: Inv[] = [
  { id: 'aff', name: 'Afín', f: (x) => 2 * x + 3, finv: (x) => (x - 3) / 2, tex: 'f(x) = 2x + 3', invTex: 'f^{-1}(x) = \\dfrac{x - 3}{2}', restr: 'Sin restricción: es biyectiva en ℝ.', dom: [-Infinity, Infinity], why: 'Despeje: y = 2x + 3 ⇒ x = (y − 3)/2.' },
  { id: 'sq', name: 'Cuadrática', f: (x) => (x < 0 ? NaN : x * x), finv: (x) => (x < 0 ? NaN : Math.sqrt(x)), tex: 'f(x) = x^2,\\; x \\ge 0', invTex: 'f^{-1}(x) = \\sqrt{x},\\; x \\ge 0', restr: 'x² no es inyectiva en ℝ (f(−2) = f(2)); se restringe a [0, +∞).', dom: [0, Infinity], why: 'Despeje: y = x² con x ≥ 0 ⇒ x = √y.' },
  { id: 'cube', name: 'Cúbica', f: (x) => x * x * x, finv: (x) => nthRoot(x, 3), tex: 'f(x) = x^3', invTex: 'f^{-1}(x) = \\sqrt[3]{x}', restr: 'Estrictamente creciente: inyectiva en ℝ.', dom: [-Infinity, Infinity], why: 'Despeje: y = x³ ⇒ x = ∛y.' },
  { id: 'exp', name: 'Exponencial', f: Math.exp, finv: (x) => (x <= 0 ? NaN : Math.log(x)), tex: 'f(x) = e^{x}', invTex: 'f^{-1}(x) = \\ln x,\\; x > 0', restr: 'Rango de eˣ: (0, +∞) = dominio de ln x.', dom: [-Infinity, Infinity], why: 'Despeje: y = eˣ ⇒ x = ln y.' },
  { id: 'hom', name: 'Homográfica', f: (x) => (x === 2 ? NaN : (x + 1) / (x - 2)), finv: (x) => (x === 1 ? NaN : (2 * x + 1) / (x - 1)), tex: 'f(x) = \\dfrac{x + 1}{x - 2}', invTex: 'f^{-1}(x) = \\dfrac{2x + 1}{x - 1}', restr: 'Dom f = ℝ − {2} y Rg f = ℝ − {1} = Dom f⁻¹.', dom: [-Infinity, Infinity], why: 'Despeje: y(x − 2) = x + 1 ⇒ x = (2y + 1)/(y − 1).' },
  { id: 'sin', name: 'Seno', f: (x) => (x < -Math.PI / 2 || x > Math.PI / 2 ? NaN : Math.sin(x)), finv: (x) => (Math.abs(x) > 1 ? NaN : Math.asin(x)), tex: 'f(x) = \\operatorname{sen} x,\\; x \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]', invTex: 'f^{-1}(x) = \\arcsen x,\\; x \\in [-1, 1]', restr: 'El seno es periódico; se restringe a [−π/2, π/2] donde es creciente.', dom: [-Math.PI / 2, Math.PI / 2], why: 'Rango principal del arcoseno: [−π/2, π/2].' }
];

function Composition() {
  const [fi, setFi] = useState('sqrt');
  const [gi, setGi] = useState('lin');
  const [x0, setX0] = useState(3);
  const f = FS.find((x) => x.id === fi)!;
  const g = FS.find((x) => x.id === gi)!;
  const fog: Fn = (x) => {
    const gx = g.f(x);
    return Number.isFinite(gx) ? f.f(gx) : NaN;
  };
  const gof: Fn = (x) => {
    const fx = f.f(x);
    return Number.isFinite(fx) ? g.f(fx) : NaN;
  };
  const dom = useMemo(() => intervalsWhere((x) => Number.isFinite(fog(x)), -30, 30), [fi, gi]); // eslint-disable-line react-hooks/exhaustive-deps
  const domTex = dom.map((d) => intervalTex(d.a <= -30 ? -Infinity : d.a, d.b >= 30 ? Infinity : d.b, d.closedA, d.closedB, (v) => fmtTex(v, 3))).join(' \\cup ') || '\\varnothing';
  const gx = g.f(x0);
  const fgx = fog(x0);
  return (
    <>
      <div className="card">
        <div className="grid-2">
          <label className="field">
            <span>f(x)</span>
            <select className="input" value={fi} onChange={(e) => setFi(e.target.value)} data-testid="comp-f">
              {FS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.tex.replace(/\\dfrac\{1\}\{x\}/, '1/x').replace(/\\sqrt\{x\}/, '√x').replace(/\\ln x/, 'ln x').replace(/\\/g, '')}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>g(x)</span>
            <select className="input" value={gi} onChange={(e) => setGi(e.target.value)} data-testid="comp-g">
              {FS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.tex.replace(/\\dfrac\{1\}\{x\}/, '1/x').replace(/\\sqrt\{x\}/, '√x').replace(/\\ln x/, 'ln x').replace(/\\/g, '')}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>
          <Tex tex={`(f\\circ g)(x) = f(g(x)) = ${sub(f.tex, g.tex)}`} />
        </p>
        <p>
          <Tex tex={`(g\\circ f)(x) = g(f(x)) = ${sub(g.tex, f.tex)}`} />
        </p>
        <Plot initial={{ xmin: -6, xmax: 6, ymin: -5, ymax: 5 }} label="Gráficas de f compuesta con g (azul) y g compuesta con f (naranja)">
          {(t) => (
            <>
              <Curve f={fog} t={t} cls="c1" />
              <Curve f={gof} t={t} cls="c2" dash="6 5" />
              {Number.isFinite(fgx) && <Dot t={t} x={x0} y={fgx} cls="c4" r={6} />}
            </>
          )}
        </Plot>
        <p className="small muted">Azul: f∘g. Naranja discontinua: g∘f. En general no coinciden.</p>
      </div>
      <div className="card">
        <Facts
          items={[
            ['Dom g', <Tex key="1" tex={g.domTex} />],
            ['Dom f', <Tex key="2" tex={f.domTex} />],
            ['Dom (f∘g)', <span key="3" data-testid="comp-dom"><Tex tex={domTex} /></span>]
          ]}
        />
        <p className="small" style={{ marginTop: 8 }}>
          Regla: <Tex tex="\text{Dom}(f\circ g) = \{x \in \text{Dom}\,g \mid g(x) \in \text{Dom}\,f\}" />
        </p>
        <Slider label="x" value={x0} min={-6} max={6} step={0.5} onChange={setX0} />
        <p style={{ margin: 0 }}>
          {!Number.isFinite(gx) ? (
            <span className="err">x = {fmt(x0)} no está en el dominio de g.</span>
          ) : !Number.isFinite(fgx) ? (
            <span className="err">
              g({fmt(x0)}) = {fmt(gx, 4)}, pero ese valor no está en el dominio de f: x = {fmt(x0)} ∉ Dom(f∘g).
            </span>
          ) : (
            <Tex tex={`g(${fmtTex(x0)}) = ${fmtTex(gx, 4)} \\Rightarrow f(${fmtTex(gx, 4)}) = ${fmtTex(fgx, 4)}`} />
          )}
        </p>
      </div>
    </>
  );
}

function Inverse() {
  const [id, setId] = useState('sq');
  const inv = INVS.find((x) => x.id === id)!;
  const [x0, setX0] = useState(1.5);
  const y = inv.f(x0);
  const back = Number.isFinite(y) ? inv.finv(y) : NaN;
  return (
    <div className="card">
      <div className="chips" style={{ marginBottom: 10 }}>
        {INVS.map((x) => (
          <button key={x.id} className="chip" aria-pressed={x.id === id} onClick={() => setId(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      <p>
        <Tex tex={inv.tex} /> → <Tex tex={inv.invTex} />
      </p>
      <Plot initial={{ xmin: -5, xmax: 5, ymin: -5, ymax: 5 }} label="Función (azul), inversa (verde) y recta y = x" key={id}>
        {(t) => (
          <>
            <line className="guide" x1={t.sx(-50)} y1={t.sy(-50)} x2={t.sx(50)} y2={t.sy(50)} />
            <Curve f={inv.f} t={t} cls="c1" />
            <Curve f={inv.finv} t={t} cls="c3" />
            {Number.isFinite(y) && (
              <>
                <Dot t={t} x={x0} y={y} cls="c1" r={6} />
                <Dot t={t} x={y} y={x0} cls="c3" r={6} />
                <line className="guide" x1={t.sx(x0)} y1={t.sy(y)} x2={t.sx(y)} y2={t.sy(x0)} />
              </>
            )}
          </>
        )}
      </Plot>
      <p className="small muted">Azul: f. Verde: f⁻¹. Discontinua: y = x (eje de simetría). El punto (a, b) de f se refleja en (b, a).</p>
      <Slider label="x" value={x0} min={-3} max={3} step={0.1} onChange={setX0} />
      <p data-testid="inv-check">{Number.isFinite(y) ? <Tex tex={`f(${fmtTex(x0, 2)}) = ${fmtTex(y, 4)},\\quad f^{-1}(${fmtTex(y, 4)}) = ${fmtTex(back, 4)}`} /> : <span className="err">x = {fmt(x0, 2)} está fuera del dominio (restringido) de f.</span>}</p>
      <p className="small">
        <b>Restricción:</b> {inv.restr}
        <br />
        <b>Cálculo:</b> {inv.why}
      </p>
    </div>
  );
}

export default function CompositionLab({ preset }: LabProps) {
  const [mode, setMode] = useState<'comp' | 'inversa'>(preset === 'inversa' ? 'inversa' : 'comp');
  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'comp', label: 'Composición' }, { value: 'inversa', label: 'Inversa' }]} />
      {mode === 'comp' ? <Composition /> : <Inverse />}
    </div>
  );
}
