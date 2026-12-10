import type { ReactElement } from 'react';
import { useMemo, useRef, useState } from 'react';
import { Tex } from '../components/Rich';
import { Segmented, Slider } from '../components/UI';
import { Plot, Curve, Dot, VLine, HLine, Facts, Keypad, insertAt, type T } from './common';
import { FAMILIES, analyze, numericParity, type FamilyId } from '../lib/families';
import { tryCompile, findRoots, intervalsWhere, type Fn } from '../lib/expr';
import { fmt, fmtTex, intervalTex } from '../lib/format';
import type { LabProps } from './registry';

const FAMILY_IDS = Object.keys(FAMILIES) as FamilyId[];

function StepGraph({ f, t, a, h }: { f: Fn; t: T; a: number; h: number }) {
  // Escalones de la parte entera con puntos cerrados (izquierda) y abiertos (derecha)
  const out: ReactElement[] = [];
  const start = Math.floor(t.view.xmin - h) - 1;
  const end = Math.ceil(t.view.xmax - h) + 1;
  for (let n = start; n <= end; n++) {
    const x1 = n + h;
    const x2 = n + 1 + h;
    const y = f(x1);
    out.push(
      <g key={n}>
        <line className="curve c1" x1={t.sx(x1)} x2={t.sx(x2)} y1={t.sy(y)} y2={t.sy(y)} />
        <circle className="c1" cx={t.sx(x1)} cy={t.sy(y)} r={4} style={{ strokeWidth: 0 }} />
        {a !== 0 && <circle className="c1" cx={t.sx(x2)} cy={t.sy(y)} r={4} style={{ fill: 'var(--bg-elev)', strokeWidth: 2 }} />}
      </g>
    );
  }
  return <g>{out}</g>;
}

function CustomMode() {
  const [src, setSrc] = useState('(x^2 - 4)/(x - 1)');
  const ref = useRef<HTMLInputElement>(null);
  const { fn, error } = useMemo(() => tryCompile(src), [src]);
  const info = useMemo(() => {
    if (!fn) return null;
    const L = -20;
    const R = 20;
    const dom = intervalsWhere((x) => Number.isFinite(fn(x)), L, R);
    const roots = findRoots(fn, L, R, 4000);
    const y0 = fn(0);
    return { dom, roots, y0, parity: numericParity(fn) };
  }, [fn]);
  const [x0, setX0] = useState(2);
  const vx = fn ? fn(x0) : NaN;
  return (
    <div className="card">
      <label className="field">
        <span>f(x) =</span>
        <input ref={ref} className="input mono" value={src} onChange={(e) => setSrc(e.target.value)} data-testid="fn-input" autoCapitalize="off" spellCheck={false} />
      </label>
      <Keypad keys={['x', '^', '(', ')', '/', 'sqrt(', 'raiz(', '|', 'ln(', 'log(', 'ent(', 'sen(', 'pi', 'e']} onKey={(k) => insertAt(ref.current, src, k, setSrc)} />
      {error && <p className="err">{error}</p>}
      {fn && (
        <Plot initial={{ xmin: -8, xmax: 8, ymin: -6, ymax: 6 }} label={`Gráfica de f(x) = ${src}`}>
          {(t) => (
            <>
              <Curve f={fn} t={t} />
              {info?.roots.map((r) => <Dot key={r} t={t} x={r} y={0} cls="c2" />)}
              {Number.isFinite(vx) && <Dot t={t} x={x0} y={vx} cls="c4" r={6} />}
            </>
          )}
        </Plot>
      )}
      {fn && info && (
        <>
          <Slider label="x" value={x0} min={-8} max={8} step={0.1} onChange={setX0} />
          <p>{Number.isFinite(vx) ? <Tex tex={`f(${fmtTex(x0, 2)}) = ${fmtTex(vx, 4)}`} /> : <span className="err">x = {fmt(x0, 2)} no pertenece al dominio.</span>}</p>
          <Facts
            items={[
              ['Dominio*', <Tex key="d" tex={info.dom.map((d) => intervalTex(d.a <= -20 ? -Infinity : d.a, d.b >= 20 ? Infinity : d.b, d.closedA, d.closedB, (v) => fmtTex(v, 3))).join(' \\cup ') || '\\varnothing'} />],
              ['Ceros*', info.roots.length ? info.roots.map((r) => fmt(r, 4)).join(', ') : 'ninguno en [−20, 20]'],
              ['Corte eje y', Number.isFinite(info.y0) ? fmt(info.y0, 4) : 'no existe (0 ∉ Dom)'],
              ['Paridad*', info.parity]
            ]}
          />
          <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>
            * Análisis numérico en [−20, 20] (muestreo y bisección); para las familias del temario usa las pestañas, que dan resultados exactos.
          </p>
        </>
      )}
    </div>
  );
}

export default function FunctionLab({ preset }: LabProps) {
  const initialFam = FAMILY_IDS.includes(preset as FamilyId) ? (preset as FamilyId) : 'cuadratica';
  const [mode, setMode] = useState<'familia' | 'libre'>(preset === 'custom' ? 'libre' : 'familia');
  const [fam, setFam] = useState<FamilyId>(initialFam);
  const [vals, setVals] = useState<Record<string, Record<string, number>>>(() => Object.fromEntries(FAMILY_IDS.map((id) => [id, Object.fromEntries(FAMILIES[id].params.map((p) => [p.key, p.def]))])));
  const p = vals[fam];
  const an = useMemo(() => analyze(fam, p), [fam, p]);
  const numParity = useMemo(() => numericParity(an.f), [an]);
  const [x0, setX0] = useState(1);
  const y0 = an.f(x0);

  return (
    <div>
      <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: 'familia', label: 'Familias del temario' }, { value: 'libre', label: 'Escribir f(x)' }]} />
      {mode === 'libre' ? (
        <CustomMode />
      ) : (
        <>
          <div className="chips scroll" style={{ marginBottom: 12 }}>
            {FAMILY_IDS.map((id) => (
              <button key={id} className="chip" aria-pressed={id === fam} onClick={() => setFam(id)} data-testid={`fam-${id}`}>
                {FAMILIES[id].name}
              </button>
            ))}
          </div>
          <div className="card">
            <p style={{ fontSize: 19, margin: '0 0 8px' }} data-testid="fn-latex">
              <Tex tex={an.latex} />
            </p>
            <Plot initial={{ xmin: -8, xmax: 8, ymin: -6, ymax: 6 }} label={`Gráfica de la familia ${FAMILIES[fam].name}`} key={fam}>
              {(t) => (
                <>
                  {an.vAsym.map((x) => <VLine key={`v${x}`} t={t} x={x} />)}
                  {an.hAsym.map((y) => <HLine key={`h${y}`} t={t} y={y} />)}
                  {an.steps ? <StepGraph f={an.f} t={t} a={p.a} h={p.h} /> : <Curve f={an.f} t={t} />}
                  {an.xInts.map((x) => <Dot key={`r${x}`} t={t} x={x} y={0} cls="c2" />)}
                  {an.yInt !== null && Number.isFinite(an.yInt) && !an.steps && <Dot t={t} x={0} y={an.yInt} cls="c3" />}
                  {an.points.map((q, i) => <Dot key={`p${i}`} t={t} x={q.x} y={q.y} cls="c4" open={q.label === 'Hueco'} r={5.5} />)}
                  {Number.isFinite(y0) && <Dot t={t} x={x0} y={y0} cls="c4" r={6} />}
                </>
              )}
            </Plot>
            {FAMILIES[fam].params.map((par) => (
              <Slider key={par.key} label={par.label} value={p[par.key]} min={par.min} max={par.max} step={par.step} onChange={(v) => setVals((s) => ({ ...s, [fam]: { ...s[fam], [par.key]: v } }))} />
            ))}
          </div>
          <div className="card">
            <Facts
              items={[
                ['Dominio', <Tex key="d" tex={an.domain} />],
                ['Rango', <Tex key="r" tex={an.range} />],
                ['Ceros (eje x)', an.steps ? 'Donde el escalón vale 0' : an.xInts.length ? an.xInts.map((x) => fmt(x, 4)).join(', ') : 'ninguno'],
                ['Corte eje y', an.yInt === null || !Number.isFinite(an.yInt) ? 'no existe (0 ∉ Dom)' : fmt(an.yInt, 4)],
                ['Asíntotas', [...an.vAsym.map((x) => `x = ${fmt(x, 3)}`), ...an.hAsym.map((y) => `y = ${fmt(y, 3)}`)].join(' · ') || 'ninguna'],
                ['Paridad', <span key="p" data-testid="parity">{an.parity}{numParity === an.parity ? ' ✓' : ` (comprobación numérica: ${numParity})`}</span>],
                ['Monotonía', an.monotony]
              ]}
            />
            {an.special && <p className="small" style={{ marginTop: 10, marginBottom: 0 }}>{an.special}</p>}
          </div>
          <div className="card">
            <strong>Evalúa un punto</strong>
            <Slider label="x" value={x0} min={-8} max={8} step={0.25} onChange={setX0} />
            <p style={{ margin: 0 }} data-testid="fn-eval">
              {Number.isFinite(y0) ? <Tex tex={`f(${fmtTex(x0)}) = ${fmtTex(y0, 4)}`} /> : <span className="err">x = {fmt(x0)} no pertenece al dominio: f no está definida.</span>}
            </p>
          </div>
          <p className="small muted">
            Transformaciones: <Tex tex="f(x - h)" /> desplaza a la derecha, <Tex tex="f(x) + k" /> sube, <Tex tex="a\,f(x)" /> estira y, si <Tex tex="a<0" />, refleja respecto del eje x.
          </p>
        </>
      )}
    </div>
  );
}
